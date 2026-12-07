export interface StackTech {
  value: string;
  label: string;
  desc: string;
  level: string;
}

export interface StackSubsection {
  section: string;
  items: StackTech[];
}

export type StackEntry = StackTech | StackSubsection;

export interface StackGroup {
  label: string;
  items: StackEntry[];
}
