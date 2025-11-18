export type View = 'home' | 'projects' | 'molang';

export interface Project {
  id: string;
  name: string;
  code: string;
  lastModified: number;
}
