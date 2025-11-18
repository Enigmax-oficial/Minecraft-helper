import { Project } from './types';

const STORAGE_KEY = 'bedrock_dev_projects';

const DEFAULT_CODE = `{
  "namespace": "hud",
  "hud_screen": {
    "type": "panel",
    "controls": [
      {
        "health_bar": {
          "type": "image",
          "texture": "textures/ui/heart",
          "size": [ 16, 16 ],
          "offset": [ 50, 50 ],
          "anchor_from": "top_left",
          "anchor_to": "top_left",
          "layer": 1
        }
      },
      {
        "hotbar": {
          "type": "panel",
          "size": [ 182, 22 ],
          "anchor_from": "bottom_middle",
          "anchor_to": "bottom_middle",
          "offset": [ 0, -5 ],
          "layer": 2,
          "controls": [
            {
               "slot_1": {
                   "type": "image",
                   "size": [ 20, 20 ],
                   "color": [ 0.5, 0.5, 0.5 ],
                   "alpha": 0.8,
                   "layer": 3
               }
            }
          ]
        }
      }
    ]
  }
}`;

export const ProjectStorage = {
  getAll: (): Project[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load projects", e);
      return [];
    }
  },
  
  get: (id: string): Project | undefined => {
    const projects = ProjectStorage.getAll();
    return projects.find(p => p.id === id);
  },

  save: (project: Project) => {
    const projects = ProjectStorage.getAll();
    const index = projects.findIndex(p => p.id === project.id);
    if (index >= 0) {
      projects[index] = { ...project, lastModified: Date.now() };
    } else {
      projects.push({ ...project, lastModified: Date.now() });
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  },

  create: (name: string): Project => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: name || 'Untitled Project',
      code: DEFAULT_CODE,
      lastModified: Date.now()
    };
    ProjectStorage.save(newProject);
    return newProject;
  },

  delete: (id: string) => {
    const projects = ProjectStorage.getAll().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
};
