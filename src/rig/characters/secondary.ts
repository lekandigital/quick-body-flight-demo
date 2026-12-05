import * as THREE from 'three';
import type { CharacterDefinition } from './index';
/** Bounded, damped parent-motion lag. Keeps authored base rotations and lengths. */
export function createSecondaryMotion(model: THREE.Object3D, profile: CharacterDefinition['secondaryMotion'], garments: CharacterDefinition['garmentFollowers'] = [], wind: () => THREE.Vector3 = () => new THREE.Vector3(), inWater: () => boolean = () => false) {
  const find = (name: string) => model.getObjectByName(name) ?? model.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(name));
  const followers = garments.map(f => {
    const bone = find(f.bone), driver = find(f.driver);
    if (!bone || !driver) throw new Error(`Missing garment follower ${f.bone}`);
    return { ...f, bone, driver, bind: bone.quaternion.clone(), driverBind: driver.quaternion.clone() };
  });
  const states = (profile?.bones ?? []).map(name => {
    const node = find(name);
    if (!node?.parent) throw new Error(`Missing secondary bone ${name}`);
    return { node, previousParent: node.parent.getWorldQuaternion(new THREE.Quaternion()),
      offset: new THREE.Vector3(), velocity: new THREE.Vector3(), applied: new THREE.Quaternion(), output: node.quaternion.clone() };
  });
  return (dt: number) => {
    for (const f of followers) {
      const delta = f.driverBind.clone().invert().multiply(f.driver.quaternion);
      f.bone.quaternion.copy(f.bind).multiply(new THREE.Quaternion().slerp(delta, f.amount));
    }
    if (!profile) return;
    dt = Math.min(Math.max(dt, 0.001), 1 / 30);
    for (const s of states) {
      if (!followers.some(f => f.bone === s.node) && s.node.quaternion.equals(s.output)) s.node.quaternion.multiply(s.applied.clone().invert());
      const parent = s.node.parent!.getWorldQuaternion(new THREE.Quaternion());
      const delta = s.previousParent.clone().invert().multiply(parent).normalize();
      if (delta.w < 0) delta.set(-delta.x, -delta.y, -delta.z, -delta.w);
      const angle = 2 * Math.acos(THREE.MathUtils.clamp(delta.w, -1, 1));
      const axis = new THREE.Vector3(delta.x, delta.y, delta.z).normalize();
      s.velocity.addScaledVector(axis, -Math.min(angle, 0.25) * profile.response);
      // Transform world wind into the actual parent frame. Torque is perpendicular
      // to the authored segment, so parallel wind cannot arbitrarily twist it.
      const localWind = wind().clone().applyQuaternion(parent.clone().invert()).clampLength(0, 30);
      const segment = s.node.position.clone().normalize();
      const torque = new THREE.Vector3().crossVectors(segment, localWind).multiplyScalar(profile.windResponse ?? .6);
      s.velocity.addScaledVector(torque, dt);
      const water = inWater();
      s.velocity.addScaledVector(s.offset, -profile.stiffness * (water ? .65 : 1) * dt).multiplyScalar(Math.exp(-profile.damping * (water ? 1.8 : 1) * dt));
      s.offset.addScaledVector(s.velocity, dt).clampLength(0, THREE.MathUtils.degToRad(profile.maxDegrees));
      const length = s.offset.length();
      s.applied.setFromAxisAngle(length ? s.offset.clone().divideScalar(length) : new THREE.Vector3(1, 0, 0), length);
      s.node.quaternion.multiply(s.applied).normalize(); s.output.copy(s.node.quaternion); s.previousParent.copy(parent);
    }
  };
}
