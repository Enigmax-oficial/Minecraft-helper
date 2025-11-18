
import React, { useState, useEffect } from 'react';
import JsonUiEditor from './components/editor/JsonUiEditor';
import SnowstormEditor from './components/editor/SnowstormEditor';
import { Project } from './types/index';
import { ProjectService } from './services/ProjectService';

export const StandaloneEditor = ({ projectId }: { projectId: string }) => {
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const p = ProjectService.get(projectId);
        if (p) {
            setProject(p);
            document.title = `Editor - ${p.name}`;
        }
        setLoading(false);
    }, [projectId]);

    const handleSave = (code: string) => {
        if (project) {
            const updated = { ...project, code, lastModified: Date.now() };
            ProjectService.update(updated);
            setProject(updated);
        }
    };

    if (loading) return <div className="flex h-screen items-center justify-center bg-[#050505] text-emerald-500">Loading...</div>;
    if (!project) return <div className="flex h-screen items-center justify-center bg-[#050505] text-red-500">Project not found.</div>;

    // Render the appropriate editor based on project type
    if (project.type === 'particle') {
        return (
            <SnowstormEditor 
                projectId={project.id}
                initialCode={project.code}
                onSave={handleSave}
            />
        );
    }

    // Default to JSON UI Editor
    return (
        <JsonUiEditor 
            projectId={project.id}
            initialCode={project.code}
            onSave={handleSave}
        />
    );
};
