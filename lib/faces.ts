import type { Mood } from "./types";

/** How Bu Darya's face is drawn. */
export interface Face {
  /** How far each eyelid is closed, 0 to 1 [left, right] */
  l?: [number, number];
  /** Pupil offset [x, y]; the right pupil mirrors x */
  pu?: [number, number];
  /** Eyebrow lift [left, right] */
  br: [number, number];
  /** Mouth path */
  mo: string;
  /** Tongue: 0 none, 1 in the mouth, 2 sticking out */
  to: 0 | 1 | 2;
  /** Buck tooth */
  th?: boolean;
  /** Happy closed eyes (^ ^) */
  arc?: boolean;
  /** Worried, tilted eyebrows */
  tilt?: boolean;
  /** Zzz */
  z?: boolean;
}

export const FACES: Record<Mood, Face> = {
  happy: { l: [0, 0], pu: [0, 0], br: [0, 0], mo: "M470 305Q520 360 570 305Q520 325 470 305Z", to: 1, th: true },
  shock: { l: [0, 0], pu: [0, -4], br: [-12, -12], mo: "M505 318a15 20 0 1 0 30 0a15 20 0 1 0-30 0Z", to: 0 },
  silly: { l: [0.5, 0], pu: [8, -7], br: [4, -10], mo: "M470 310Q495 330 520 312Q545 296 570 315Q545 330 520 322Q495 340 470 310Z", to: 2 },
  sleepy: { l: [0.62, 0.62], pu: [0, 6], br: [4, 4], mo: "M506 316Q520 328 534 316Q520 320 506 316Z", to: 0, z: true },
  giggle: { arc: true, br: [-6, -6], mo: "M462 300Q520 372 578 300Q520 322 462 300Z", to: 1, th: true },
  worried: { l: [0.2, 0.2], pu: [-4, 2], br: [6, 6], tilt: true, mo: "M484 322Q502 308 520 322Q538 336 556 320Q538 330 520 328Q502 318 484 322Z", to: 0 },
};

export const TONGUE = ["", "M500 332Q520 350 540 332Q520 326 500 332Z", "M548 312Q582 330 566 350Q548 352 538 322Z"];

/** The faces the "Make a funny face" button cycles through. */
export const SILLY_FACES: Face[] = [
  FACES.silly,
  FACES.shock,
  FACES.giggle,
  { l: [0, 0.7], pu: [-9, 9], br: [-12, 6], mo: "M480 312Q520 300 560 312Q520 352 480 312Z", to: 2, th: true },
  { l: [0.4, 0.4], pu: [9, -9], br: [8, -12], mo: "M490 300Q500 340 520 318Q540 340 550 300Q520 328 490 300Z", to: 1, th: true },
];
