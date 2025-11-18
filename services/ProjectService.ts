
import { Project, ProjectType } from '../types/index';
import { Database } from './Database';

const DEFAULT_UI_CODE = `{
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
      }
    ]
  }
}`;

const DEFAULT_PARTICLE_CODE = `{
  "format_version": "1.10.0",
  "particle_effect": {
    "description": {
      "identifier": "minecraft:basic_smoke_particle",
      "basic_render_parameters": {
        "material": "particles_alpha",
        "texture": "textures/particle/particles"
      }
    },
    "components": {
      "minecraft:emitter_rate_steady": {
        "spawn_rate": 20,
        "max_particles": 100
      },
      "minecraft:emitter_lifetime_looping": {
        "active_time": 10
      },
      "minecraft:emitter_shape_sphere": {
        "offset": [0, 0, 0],
        "radius": 1
      },
      "minecraft:particle_lifetime_expression": {
        "max_lifetime": 2
      },
      "minecraft:particle_appearance_billboard": {
        "size": [0.1, 0.1],
        "facing_camera_mode": "rotate_xyz"
      },
      "minecraft:particle_motion_dynamic": {
        "linear_acceleration": [0, 1.0, 0]
      }
    }
  }
}`;

export const ProjectService = {
  getAll: (type: ProjectType = 'ui'): Project[] => {
    // Handle legacy rows where type might be null/undefined by defaulting to 'ui' in logic if needed, 
    // but SQL WHERE handles it best.
    // We treat NULL type as 'ui' for backward compatibility
    if (type === 'ui') {
        return Database.query<Project>("SELECT * FROM projects WHERE type = 'ui' OR type IS NULL ORDER BY lastModified DESC");
    }
    return Database.query<Project>("SELECT * FROM projects WHERE type = ? ORDER BY lastModified DESC", [type]);
  },
  
  get: (id: string): Project | undefined => {
    const result = Database.query<Project>("SELECT * FROM projects WHERE id = ?", [id]);
    return result[0];
  },

  create: (name: string, type: ProjectType = 'ui'): Project => {
    const id = crypto.randomUUID();
    const newProject: Project = {
      id,
      name: name || 'Untitled Project',
      code: type === 'particle' ? DEFAULT_PARTICLE_CODE : DEFAULT_UI_CODE,
      lastModified: Date.now(),
      type
    };
    
    Database.run(
      "INSERT INTO projects VALUES (?, ?, ?, ?, ?)", 
      [newProject.id, newProject.name, newProject.code, newProject.lastModified, newProject.type]
    );
    
    return newProject;
  },

  update: (project: Project) => {
    Database.run(
        "UPDATE projects SET code = ?, lastModified = ? WHERE id = ?",
        [project.code, Date.now(), project.id]
    );
  },

  delete: (id: string) => {
    Database.run("DELETE FROM projects WHERE id = ?", [id]);
  }
};
