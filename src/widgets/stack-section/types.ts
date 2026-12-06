export interface StackTech {
  value: string;
  label: string;
  desc: string;
  level: string;
}

export interface StackGroup {
  label: string;
  items: StackTech[];
}
