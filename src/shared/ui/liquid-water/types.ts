/** общие типы водной физики liquid-компонентов */

export type Body = { x: number; v: number };
export type Sat = { x: number; y: number; vx: number; vy: number; r: number; k: number };
export type Rip = { x: number; y: number; age: number; amp: number };
