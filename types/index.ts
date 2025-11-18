
export type View = 'home' | 'projects' | 'molang' | 'docs' | 'snowstorm';

export type ProjectType = 'ui' | 'particle';

export interface Project {
  id: string;
  name: string;
  code: string;
  lastModified: number;
  type?: ProjectType;
}
