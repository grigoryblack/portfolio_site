export interface DecryptedTextProps {
  text: string;
  speed?: number;
  characters?: string;
}

export interface Frame {
  shown: string[];
  revealed: boolean[];
  squeeze: number[];
}

export interface FontMetrics {
  font: string;
  spacing: number;
}

export type Group = string | { key: number; letters: number[] };
