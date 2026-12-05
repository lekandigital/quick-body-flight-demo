import * as THREE from 'three';
import type { Avatar, BoneName } from '../types';
import type { MovementProfile } from './index';

export function limitCharacterJoint(name: BoneName, q: THREE.Quaternion, rest: THREE.Quaternion,
  restWorld: THREE.Quaternion, profile?: MovementProfile): void {
  if (!profile) return;
  const delta = rest.clone().invert().multiply(q).normalize();
  const hinge = profile.hinge[name];
  if (hinge) {
    const axis = new THREE.Vector3(...hinge.axisWorld).applyQuaternion(restWorld.clone().invert()).normalize();
    const angle = 2 * Math.atan2(new THREE.Vector3(delta.x, delta.y, delta.z).dot(axis), delta.w);
    delta.setFromAxisAngle(axis, THREE.MathUtils.degToRad(THREE.MathUtils.clamp(
      THREE.MathUtils.radToDeg(THREE.MathUtils.euclideanModulo(angle + Math.PI, 2 * Math.PI) - Math.PI), hinge.min, hinge.max)));
    q.copy(rest).multiply(delta); return;
  }
  const max = THREE.MathUtils.degToRad(profile.limits[name] ?? 120);
  const angle = delta.angleTo(new THREE.Quaternion());
  if (angle > max) q.copy(rest).slerp(rest.clone().multiply(delta), max / angle);
}

/** Two-bone leg IK uses each avatar's measured joint lengths, with a forward knee pole. */
export class FootPlants {
  private state = new Map<string, { prev: THREE.Vector3; lock?: THREE.Vector3; soleOffset: number; restFootWorld: THREE.Quaternion; input?: { floor: number; y: number; last: number; time: number; contact: boolean } }>();
  hipOffset = 0;
  private stature: number;
  private observedStature = 0;
  constructor(private avatar: Avatar, private profile: MovementProfile) {
    const box = new THREE.Box3().setFromObject(avatar.object); this.stature = box.max.y - box.min.y;
    for (const side of ['left', 'right'] as const) {
      const foot = avatar.bones[`${side}Foot`];
      if (foot) { const p = foot.getWorldPosition(new THREE.Vector3()); this.state.set(side, { prev: p, soleOffset: p.y, restFootWorld: foot.getWorldQuaternion(new THREE.Quaternion()) }); }
    }
  }
  /** Input contact comes from visible stationary ankles, independent of FK foot height.
   * This distinction lets crouches lower the hips while the person's feet remain grounded. */
  observe(side: 'left' | 'right', y: number | null, frameMs: number, normalizedStature: number): void {
    const st = this.state.get(side);
    if (!st) return;
    if (y === null) { if (st.input) st.input.contact = false; return; }
    // Calibrate image scale from standing observations; a crouch must not magnify ankle noise.
    this.observedStature = Math.max(this.observedStature, normalizedStature);
    const scale = this.stature / Math.max(this.observedStature, 0.1);
    if (!st.input) st.input = { floor: y, y, last: y, time: frameMs, contact: true };
    const input = st.input, dt = Math.max(0.001, (frameMs - input.time) / 1000);
    input.y += (y - input.y) * (1 - Math.exp(-dt / 0.15));
    input.floor = Math.max(input.floor, input.y);
    const speed = Math.abs(input.y - input.last) * scale / dt;
    const p = this.profile.footPlant;
    // Existing contacts tolerate projection jitter up to the measured release band.
    const height = input.contact ? p.release : p.height;
    const maxSpeed = input.contact ? p.release / 0.15 : p.speed;
    input.contact = (input.floor - input.y) * scale < height && speed < maxSpeed;
    input.last = input.y; input.time = frameMs;
  }
  update(dt: number, tracked: (name: BoneName) => boolean): void {
    if (dt <= 0) return;
    const p = this.profile.footPlant;
    // Grounded input feet determine hip height before two-bone IK.
    const offsets: number[] = [];
    for (const side of ['left', 'right'] as const) {
      const st = this.state.get(side), foot = this.avatar.bones[`${side}Foot`];
      if (!st || !foot || !st.input?.contact || !tracked(`${side}LowerLeg`)) continue;
      offsets.push(foot.getWorldPosition(new THREE.Vector3()).y - st.soleOffset);
    }
    const oldHip = this.hipOffset;
    if (offsets.length) this.hipOffset -= offsets.reduce((a, b) => a + b, 0) / offsets.length * (1 - Math.exp(-12 * dt));
    else this.hipOffset *= Math.exp(-dt / 0.7);
    this.hipOffset = THREE.MathUtils.clamp(this.hipOffset, -this.stature * 0.4, this.stature * 0.1);
    this.avatar.object.position.y += this.hipOffset - oldHip;
    this.avatar.object.updateWorldMatrix(true, true);
    for (const side of ['left', 'right'] as const) {
      const st = this.state.get(side), upper = this.avatar.bones[`${side}UpperLeg`], lower = this.avatar.bones[`${side}LowerLeg`], foot = this.avatar.bones[`${side}Foot`];
      if (!st || !upper || !lower || !foot) continue;
      const ankle = foot.getWorldPosition(new THREE.Vector3());
      const speed = ankle.distanceTo(st.prev) / dt; st.prev.copy(ankle);
      if (!tracked(`${side}LowerLeg`)) {
        st.lock = undefined;
        if (this.profile.floorSafeFeet) foot.quaternion.copy(foot.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(st.restFootWorld));
        continue;
      }
      if (st.input) {
        if (!st.input.contact) st.lock = undefined;
        else if (!st.lock) st.lock = ankle.clone().setY(st.soleOffset);
      }
      if (!st.input && st.lock && (ankle.distanceTo(st.lock) > p.release || ankle.y - st.soleOffset > p.height * 2)) st.lock = undefined;
      if (!st.input && !st.lock && Math.abs(ankle.y - st.soleOffset) < p.height && speed < p.speed) st.lock = ankle.clone().setY(st.soleOffset);
      const floorTarget = !st.lock && this.profile.floorSafeFeet && ankle.y < st.soleOffset ? ankle.clone().setY(st.soleOffset) : undefined;
      if (!st.lock && !floorTarget) {
        if (this.profile.floorSafeFeet) foot.quaternion.copy(foot.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(st.restFootWorld));
        continue;
      }
      const hip = upper.getWorldPosition(new THREE.Vector3()), knee = lower.getWorldPosition(new THREE.Vector3());
      const a = hip.distanceTo(knee), b = knee.distanceTo(ankle), target = st.lock?.clone() ?? floorTarget!;
      let d = hip.distanceTo(target);
      // Hip follows a locked leg instead of stretching the skeleton to reach it.
      if (d > a + b) { this.avatar.object.position.y -= Math.min(d - a - b, p.height); this.avatar.object.updateWorldMatrix(true, true); upper.getWorldPosition(hip); }
      const flex = this.profile.hinge[`${side}LowerLeg`]?.max ?? 145;
      const minD = Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * Math.cos(THREE.MathUtils.degToRad(flex))));
      const horizontalSq = (hip.x - target.x) ** 2 + (hip.z - target.z) ** 2;
      const minHipY = target.y + Math.sqrt(Math.max(0, minD * minD - horizontalSq));
      if (hip.y < minHipY) {
        const lift = minHipY - hip.y; this.hipOffset += lift; this.avatar.object.position.y += lift;
        this.avatar.object.updateWorldMatrix(true, true); upper.getWorldPosition(hip);
      }
      const dir = target.clone().sub(hip).normalize(); d = THREE.MathUtils.clamp(hip.distanceTo(target), minD + 1e-5, a + b - 1e-5);
      const along = (a * a + d * d - b * b) / (2 * d);
      const pole = new THREE.Vector3(0, 0, 1).applyQuaternion(this.avatar.object.quaternion);
      pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      const desiredKnee = hip.clone().addScaledVector(dir, along).addScaledVector(pole, Math.sqrt(Math.max(0, a * a - along * along)));
      this.aim(upper, knee.clone().sub(hip), desiredKnee.clone().sub(hip));
      this.avatar.object.updateWorldMatrix(true, true);
      lower.getWorldPosition(knee); foot.getWorldPosition(ankle);
      this.aim(lower, ankle.sub(knee), target.sub(knee));
      // A planted sole retains its standing orientation instead of tipping with noisy ankle tracking.
      this.avatar.object.updateWorldMatrix(true, true);
      foot.quaternion.copy(foot.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(st.restFootWorld));
    }
  }
  private aim(bone: THREE.Object3D, current: THREE.Vector3, target: THREE.Vector3): void {
    if (current.lengthSq() < 1e-10 || target.lengthSq() < 1e-10) return;
    const q = new THREE.Quaternion().setFromUnitVectors(current.normalize(), target.normalize())
      .multiply(bone.getWorldQuaternion(new THREE.Quaternion()));
    bone.quaternion.copy(bone.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q));
  }
}
