import React, { useState } from 'react';
import './TechStackSelector.css';

/**
 * Tech Stack Selector Component
 * Select and display technology skills with proficiency levels
 */
const TechStackSelector = ({
    selectedTech = [],
    onSelect,
    editable = true,
    className = ''
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);

    // Available technologies grouped by category
    const techCategories = {
        'Frontend': [
            { name: 'React', icon: '⚛️', color: '#61dafb' },
            { name: 'Vue', icon: '💚', color: '#42b883' },
            { name: 'Angular', icon: '🔺', color: '#dd1b16' },
            { name: 'Svelte', icon: '🔥', color: '#ff3e00' },
            { name: 'Next.js', icon: '▲', color: '#000000' },
            { name: 'TypeScript', icon: '🔷', color: '#3178c6' },
            { name: 'JavaScript', icon: '🟨', color: '#f7df1e' },
            { name: 'HTML', icon: '🌐', color: '#e34f26' },
            { name: 'CSS', icon: '🎨', color: '#1572b6' },
            { name: 'Tailwind', icon: '💨', color: '#06b6d4' },
        ],
        'Backend': [
            { name: 'Node.js', icon: '🟢', color: '#339933' },
            { name: 'Python', icon: '🐍', color: '#3776ab' },
            { name: 'Java', icon: '☕', color: '#007396' },
            { name: 'Go', icon: '🔵', color: '#00add8' },
            { name: 'Rust', icon: '🦀', color: '#000000' },
            { name: 'C#', icon: '🟣', color: '#239120' },
            { name: 'PHP', icon: '🐘', color: '#777bb4' },
            { name: 'Ruby', icon: '💎', color: '#cc342d' },
            { name: 'Express', icon: '🚂', color: '#000000' },
            { name: 'Django', icon: '🎸', color: '#092e20' },
        ],
        'Database': [
            { name: 'PostgreSQL', icon: '🐘', color: '#4169e1' },
            { name: 'MongoDB', icon: '🍃', color: '#47a248' },
            { name: 'MySQL', icon: '🐬', color: '#4479a1' },
            { name: 'Redis', icon: '🔴', color: '#dc382d' },
            { name: 'SQLite', icon: '📊', color: '#003b57' },
            { name: 'Firebase', icon: '🔥', color: '#ffca28' },
            { name: 'Supabase', icon: '⚡', color: '#3ecf8e' },
        ],
        'DevOps': [
            { name: 'Docker', icon: '🐳', color: '#2496ed' },
            { name: 'Kubernetes', icon: '☸️', color: '#326ce5' },
            { name: 'AWS', icon: '☁️', color: '#ff9900' },
            { name: 'GCP', icon: '🌈', color: '#4285f4' },
            { name: 'Azure', icon: '🔷', color: '#0078d4' },
            { name: 'Vercel', icon: '▲', color: '#000000' },
            { name: 'GitHub Actions', icon: '🔄', color: '#2088ff' },
        ],
        'Tools': [
            { name: 'Git', icon: '📂', color: '#f05032' },
            { name: 'GraphQL', icon: '◆', color: '#e10098' },
            { name: 'REST API', icon: '🔌', color: '#6c757d' },
            { name: 'Jest', icon: '🃏', color: '#c21325' },
            { name: 'Webpack', icon: '📦', color: '#8dd6f9' },
            { name: 'Figma', icon: '🎨', color: '#f24e1e' },
        ],
    };

    const allTech = Object.values(techCategories).flat();

    const filteredTech = allTech.filter(tech =>
        tech.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selectedTech.some(s => s.name === tech.name)
    );

    const handleSelect = (tech) => {
        if (onSelect) {
            onSelect([...selectedTech, { ...tech, proficiency: 'intermediate' }]);
        }
        setSearchTerm('');
        setShowDropdown(false);
    };

    const handleRemove = (techName) => {
        if (onSelect) {
            onSelect(selectedTech.filter(t => t.name !== techName));
        }
    };

    const handleProficiencyChange = (techName, proficiency) => {
        if (onSelect) {
            onSelect(selectedTech.map(t =>
                t.name === techName ? { ...t, proficiency } : t
            ));
        }
    };

    const proficiencyLevels = ['beginner', 'intermediate', 'advanced', 'expert'];

    return (
        <div className={`tech-stack-selector ${className}`}>
            {/* Selected Technologies */}
            <div className="selected-tech">
                {selectedTech.map((tech) => (
                    <div
                        key={tech.name}
                        className="tech-tag"
                        style={{ '--tech-color': tech.color }}
                    >
                        <span className="tech-icon">{tech.icon}</span>
                        <span className="tech-name">{tech.name}</span>

                        {editable && (
                            <>
                                <select
                                    className="proficiency-select"
                                    value={tech.proficiency}
                                    onChange={(e) => handleProficiencyChange(tech.name, e.target.value)}
                                >
                                    {proficiencyLevels.map(level => (
                                        <option key={level} value={level}>{level}</option>
                                    ))}
                                </select>
                                <button
                                    className="remove-btn"
                                    onClick={() => handleRemove(tech.name)}
                                >
                                    ✕
                                </button>
                            </>
                        )}
                    </div>
                ))}
            </div>

            {/* Search/Add */}
            {editable && (
                <div className="tech-search">
                    <input
                        type="text"
                        placeholder="Search technologies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => setShowDropdown(true)}
                        onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                    />

                    {showDropdown && filteredTech.length > 0 && (
                        <div className="tech-dropdown">
                            {Object.entries(techCategories).map(([category, techs]) => {
                                const filteredCategoryTech = techs.filter(tech =>
                                    tech.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                                    !selectedTech.some(s => s.name === tech.name)
                                );

                                if (filteredCategoryTech.length === 0) return null;

                                return (
                                    <div key={category} className="dropdown-category">
                                        <div className="category-label">{category}</div>
                                        <div className="category-items">
                                            {filteredCategoryTech.map(tech => (
                                                <button
                                                    key={tech.name}
                                                    className="dropdown-item"
                                                    onClick={() => handleSelect(tech)}
                                                >
                                                    <span className="item-icon">{tech.icon}</span>
                                                    <span className="item-name">{tech.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default TechStackSelector;
