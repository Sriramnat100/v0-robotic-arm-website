// The same math as inverse_kinematics/two_joint_arm.py and draw_arm.py in the robot repo.
// Lengths in cm, angles in degrees. x and y are measured from the shoulder joint.

export const UPPER_ARM = 11.6
export const FOREARM = 13.5
export const GRIPPER = 16 // wrist to fingertips
export const DESK = -11.7

// Limits from the SO-101 model. The arm is treated as thin lines, so the real one reaches a little less.
const SHOULDER_MIN = -24
const SHOULDER_MAX = 176
const ELBOW_MIN = 9.3
const ELBOW_MAX = 203
const BEND_MIN = -92
const BEND_MAX = 97
// Solid parts of the base: left, bottom, right, top
export const BASE_PARTS = [
  [-10, DESK, 1.7, -4],
  [-1.8, -4, 2, 0],
] as const

const deg = (r: number) => (r * 180) / Math.PI
const rad = (d: number) => (d * Math.PI) / 180

/** The point `length` away from (x, y) in the direction `angle` (0 = right, 90 = up). */
export const along = (x: number, y: number, angle: number, length: number) =>
  [x + length * Math.cos(rad(angle)), y + length * Math.sin(rad(angle))] as const

const hitsBase = (x: number, y: number) =>
  BASE_PARTS.some(([left, bottom, right, top]) => left < x && x < right && bottom < y && y < top)

/** Law of cosines: the angle between side1 and side2. */
export function cornerAngle(side1: number, side2: number, across: number) {
  const cos = (side1 ** 2 + side2 ** 2 - across ** 2) / (2 * side1 * side2)
  return deg(Math.acos(Math.max(-1, Math.min(1, cos))))
}

// Joint 1
export const baseAngle = (forward: number, left: number) => deg(Math.atan2(left, forward))

export type Pose = {
  shoulder: number
  elbow: number // the inside angle; more than 180 means bent the other way
  otherWay: boolean
  problem: string | null
}

function solve(x: number, y: number, otherWay: boolean): Pose {
  const d = Math.max(Math.hypot(x, y), 1e-9)
  const b = cornerAngle(UPPER_ARM, d, FOREARM)
  const c = cornerAngle(UPPER_ARM, FOREARM, d)
  const a = deg(Math.atan2(y, x))
  const raw = otherWay ? a - b : a + b
  // Between -90 and 270, so "flat backward" is always about 180.
  const shoulder = ((((raw + 90) % 360) + 360) % 360) - 90
  const elbow = otherWay ? 360 - c : c

  let problem: string | null = null
  if (d > UPPER_ARM + FOREARM + 1e-9) problem = 'Too far away for the arm'
  else if (d < Math.abs(UPPER_ARM - FOREARM) - 1e-9) problem = 'Too close for the arm'
  else if (y < DESK) problem = 'That’s under the desk'
  else if (shoulder < SHOULDER_MIN) problem = 'The shoulder can’t tilt down that far'
  else if (shoulder > SHOULDER_MAX) problem = 'The shoulder can’t tilt back that far'
  else if (elbow < ELBOW_MIN || elbow > ELBOW_MAX) problem = 'The elbow can’t bend that way'
  else {
    const [ex, ey] = along(0, 0, shoulder, UPPER_ARM)
    for (let i = 0; i <= 40; i++) {
      if (hitsBase(ex + ((x - ex) * i) / 40, ey + ((y - ey) * i) / 40)) {
        problem = 'The arm would hit its own base'
        break
      }
    }
  }
  return { shoulder, elbow, otherWay, problem }
}

/** Joints 2 and 3. Tries the usual elbow bend first, then the other way. */
export function reach(x: number, y: number): Pose {
  const usual = solve(x, y, false)
  if (!usual.problem) return usual
  const other = solve(x, y, true)
  return other.problem ? usual : other
}

/** Joint 4. gripperAngle is how far below flat the gripper points: 90 = straight down. */
export function wristBend(x: number, y: number, pose: Pose, gripperAngle: number) {
  const slope = 180 - pose.shoulder - pose.elbow
  const bend = gripperAngle - slope
  let problem = pose.problem
  if (!problem && (bend < BEND_MIN || bend > BEND_MAX)) problem = 'The wrist can’t bend that far'
  if (!problem && along(x, y, -gripperAngle, GRIPPER)[1] < DESK) problem = 'The gripper would hit the desk'
  for (let i = 0; i <= 20 && !problem; i++) {
    const [px, py] = along(x, y, -gripperAngle, (GRIPPER * i) / 20)
    if (hitsBase(px, py)) problem = 'The gripper would hit the base'
  }
  return { slope, bend, problem }
}

/** Joint 5. The jaws look the same half a turn around, so take the shorter way: -90 to 90. */
export function wristTwist(needed: number, base: number) {
  const t = (((needed - base + 90) % 180) + 180) % 180 - 90
  return t === -90 ? 90 : t
}
