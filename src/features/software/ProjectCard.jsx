import React, { useState } from 'react';
import './ProjectCard.css';

/**
 * Project Card Component
 * Showcase software projects with tech stack and links
 */
const ProjectCard = ({
    project = {},
    onEdit,
    onDelete,
    editable = false,
    className = ''
}) => {
    const [isHovered, setIsHovered] = useState(false);

    const {
        title = 'Project Name',
        description = 'A brief description of the project',
        image = '',
        techStack = ['React', 'Node.js', 'MongoDB'],
        githubUrl = '',
        liveUrl = '',
        stars = 0,
        forks = 0,
        status = 'completed' // 'completed', 'in-progress', 'archived'
    } = project;

    const statusColors = {
        completed: '#10b981',
        'in-progress': '#f59e0b',
        archived: '#6b7280'
    };

    return (
        <div
            className={`project-card ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Project Image/Preview */}
            <div className="project-image">
                {image ? (
                    <img src={image} alt={title} />
                ) : (
                    <div className="project-placeholder">
                        <span className="placeholder-icon">💻</span>
                        <span className="placeholder-text">Project Preview</span>
                    </div>
                )}

                {/* Overlay with links */}
                <div className={`project-overlay ${isHovered ? 'visible' : ''}`}>
                    {githubUrl && (
                        <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="overlay-link">
                            <span>📂</span> GitHub
                        </a>
                    )}
                    {liveUrl && (
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="overlay-link primary">
                            <span>🚀</span> Live Demo
                        </a>
                    )}
                </div>

                {/* Status Badge */}
                <span
                    className="project-status"
                    style={{ background: statusColors[status] }}
                >
                    {status.replace('-', ' ')}
                </span>
            </div>

            {/* Project Info */}
            <div className="project-info">
                <h3 className="project-title">{title}</h3>
                <p className="project-description">{description}</p>

                {/* Tech Stack */}
                <div className="tech-stack">
                    {techStack.map((tech, index) => (
                        <span key={index} className="tech-badge">
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Stats */}
                <div className="project-stats">
                    {stars > 0 && (
                        <span className="stat">
                            <span className="stat-icon">⭐</span>
                            {stars}
                        </span>
                    )}
                    {forks > 0 && (
                        <span className="stat">
                            <span className="stat-icon">🔱</span>
                            {forks}
                        </span>
                    )}
                </div>
            </div>

            {/* Edit/Delete for editable mode */}
            {editable && (
                <div className="project-actions">
                    <button className="action-btn edit" onClick={() => onEdit?.(project)}>
                        ✏️
                    </button>
                    <button className="action-btn delete" onClick={() => onDelete?.(project)}>
                        🗑️
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProjectCard;
