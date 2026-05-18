export interface Node {
  id: string;
  icon: string;
  title: string;
  desc: string;
  code: string;
  unlocked: boolean;
}

export interface Level {
  label: string;
  color: string;
  light: string;
  dark: string;
  nodes: Node[];
}