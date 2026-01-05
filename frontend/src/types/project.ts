export interface Project {
  id: string;
  name: string;
  icon: React.ReactNode;
  members: string[]; // URLs de avatar
  budget?: string;
  completion: number; // 0–100
}
