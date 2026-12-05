import * as THREE from 'three';
import type { BoneName } from '../types';

/** Shared contract, used by every standard character, never a character-specific bone map. */
export const STANDARD_BONE_MAP: Record<BoneName, string> = {
  hips: 'pelvis', chest: 'spine_03', neck: 'neck_01', head: 'Head',
  leftUpperArm: 'upperarm_l', leftLowerArm: 'lowerarm_l', leftHand: 'hand_l',
  rightUpperArm: 'upperarm_r', rightLowerArm: 'lowerarm_r', rightHand: 'hand_r',
  leftUpperLeg: 'thigh_l', leftLowerLeg: 'calf_l', leftFoot: 'foot_l',
  rightUpperLeg: 'thigh_r', rightLowerLeg: 'calf_r', rightFoot: 'foot_r',
};
export interface AppendageGroundProfile { bones: string[]; maxDegrees: number }
export interface MovementProfile {
  /** Engineering limits, in degrees; accepted only after pose/clip validation. */
  limits: Partial<Record<BoneName, number>>;
  hinge: Partial<Record<BoneName, { axisWorld: [number, number, number]; min: number; max: number }>>;
  smoothing: { body: number; hands: number; feet: number };
  /** Keep released soles level and clamp an inferred ankle below its standing sole height. */
  floorSafeFeet?: boolean;
  footPlant: { height: number; speed: number; release: number };
  /** Input root displacement relative to the reference human, from measured leg span. */
  rootMotionScale?: number;
  /** Measured clip-to-bind blend for a failed upper-body seam, keyed by shared motion. */
  motionUpperBodyWeight?: Record<string, number>;
  /** Measured caps for live upper-body input combined with lower-body clips. */
  trackedUpperBodyLimits?: Partial<Record<BoneName, number>>;
  /** Measured clip-only adaptations; tracked joint limits remain independent. */
  rootClipMaxDegrees?: number;
  clipLimits?: Partial<Record<BoneName, number>>;
  motionRestBones?: Record<string, string[]>;
  groundAppendages?: AppendageGroundProfile[];
}
export interface CharacterDefinition {
  slug: string; height: number; facing: number;
  hiddenParts: { name: string; reason: string }[];
  materials: Record<string, { color?: string; metalness?: number; roughness?: number }>;
  handMode?: 'palm' | 'fingers';
  limitations?: string[];
  idleClip?: string;
  /** Subtle authored face targets driven by the shared idle expression clock. */
  idleExpressions?: { targets: string[]; period: number; phase: number; duration: number; strength: number }[];
  /** Native creature stance for fallback channels incompatible with human idle. */
  idleRestBones?: BoneName[];
  bodyMapping?: string;
  appendageRestRotations?: { bone: string; axisWorld: [number, number, number]; degrees: number }[];
  garmentFollowers?: { bone: string; driver: string; amount: number }[];
  secondaryMotion?: { bones: string[]; stiffness: number; damping: number; response: number; maxDegrees: number; windResponse?: number };
  movement: MovementProfile;
  evidence: string[];
}
export interface QuarantinedPart { node: THREE.Object3D; originalName: string; reason: string; reveal(show: boolean): void }
export function quarantineParts(model: THREE.Object3D, parts: CharacterDefinition['hiddenParts']): QuarantinedPart[] {
  return parts.map((p, i) => {
    const node = model.getObjectByName(p.name);
    if (!node) throw new Error(`Missing quarantined part ${p.name}`);
    node.name = `original_character_${i}_${p.name}`; node.visible = false;
    node.userData.quarantineReason = p.reason;
    return { node, originalName: p.name, reason: p.reason, reveal: (show) => { node.visible = show; } };
  });
}
export function repairCharacterMaterials(model: THREE.Object3D, fixes: CharacterDefinition['materials'] = {}): void {
  model.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    for (const m of (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) as THREE.MeshStandardMaterial[]) {
      if (!m.isMeshStandardMaterial) continue;
      const fix = fixes[m.name];
      m.metalness = fix?.metalness ?? 0;
      m.roughness = fix?.roughness ?? Math.max(m.roughness, 0.48);
      if (fix?.color) m.color.set(fix.color);
      if (m.map) { m.map.colorSpace = THREE.SRGBColorSpace; m.map.flipY = false; m.map.anisotropy = 8; }
      if (m.normalMap) m.normalMap.colorSpace = THREE.NoColorSpace;
      const physical = m as THREE.MeshPhysicalMaterial;
      if (physical.isMeshPhysicalMaterial) { physical.ior = 1.5; physical.specularIntensity = 0.25; }
      if (m.transparent && m.map) m.alphaTest = 0.12;
      m.needsUpdate = true;
    }
  });
}
/** Ground to weighted foot/toe vertices, even when a cape extends below the sole. */
export function groundAndScale(root: THREE.Object3D, holder: THREE.Object3D, model: THREE.Object3D, height: number): void {
  const weightedSole = (): number => {
    let sole = Infinity;
    const v = new THREE.Vector3();
    model.traverse((o) => {
      const mesh = o as THREE.SkinnedMesh;
      if (!mesh.isSkinnedMesh) return;
      const idx = mesh.geometry.getAttribute('skinIndex'), w = mesh.geometry.getAttribute('skinWeight');
      const pos = mesh.geometry.getAttribute('position');
      if (!idx || !w || !pos) return;
      const feet = new Set(mesh.skeleton.bones.flatMap((b, i) => {
        for (let node: THREE.Object3D | null = b; node; node = node.parent) if (/^(foot|ball)_[lr]$/.test(node.name)) return [i];
        return [];
      }));
      for (let i = 0; i < pos.count; i++) {
        let weight = 0;
        for (let j = 0; j < 4; j++) if (feet.has(idx.getComponent(i, j))) weight += w.getComponent(i, j);
        if (weight < 0.5) continue;
        v.fromBufferAttribute(pos, i); mesh.applyBoneTransform(i, v); mesh.localToWorld(v); sole = Math.min(sole, v.y);
      }
    });
    return sole;
  };
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model, true), beforeSole = weightedSole();
  const scale = height / Math.max(box.max.y - (Number.isFinite(beforeSole) ? beforeSole : box.min.y), 1e-6);
  holder.scale.multiplyScalar(scale); root.updateMatrixWorld(true);
  const sole = weightedSole(), scaled = new THREE.Box3().setFromObject(model, true), c = scaled.getCenter(new THREE.Vector3());
  holder.position.add(new THREE.Vector3(-c.x, Number.isFinite(sole) ? -sole : -scaled.min.y, -c.z));
  root.updateMatrixWorld(true);
}
