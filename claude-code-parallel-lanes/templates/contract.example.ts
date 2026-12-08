// contract.ts — the only file that defines how lanes talk to each other.
// Only the integration lane edits this file. Everyone else: append a request to docs/requests.md.

import type * as THREE from "three";

/** Shared context the integration lane builds once and hands to every lane. */
export interface Ctx {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** Seconds on the clock the player actually hears/sees. Never use frame time for judging. */
  now(): number;
  bus: EventBus;
}

export interface EventBus {
  on<K extends keyof Events>(type: K, fn: (e: Events[K]) => void): () => void;
  emit<K extends keyof Events>(type: K, e: Events[K]): void;
}

/** Every cross-lane event is listed here, nowhere else. */
export interface Events {
  "player:interact": { spotId: string };
  "errand:done": { errandId: string; reward: number };
}

// ---- One factory per lane. Each must exist as a working stub within 15 minutes. ----

export interface World {
  root: THREE.Object3D;
  update(dt: number): void;
}
export type CreateWorld = (ctx: Ctx) => Promise<World>;

export interface Hud {
  show(screen: "title" | "pause" | "result"): void;
  hide(): void;
}
export type CreateHud = (ctx: Ctx) => Hud;
