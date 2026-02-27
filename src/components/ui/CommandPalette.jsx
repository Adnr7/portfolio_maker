import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './CommandPalette.css';

const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    const commands = [
        { id: 'dashboard', label: 'Go to Dashboard', icon: '🏠', action: () => navigate('/dashboard'), category: 'Navigation' },
        { id: 'builder', label: 'Open Portfolio Builder', icon: '🎨', action: () => navigate('/dashboard/builder'), category: 'Navigation' },
        { id: 'gallery', label: 'Open Gallery', icon: '🖼️', action: () => navigate('/dashboard/gallery'), category: 'Navigation' },
        { id: 'settings', label: 'Open Settings', icon: '⚙️', action: () => navigate('/dashboard/settings'), category: 'Navigation' },
        { id: 'templates', label: 'Browse Templates', icon: '📑', action: () => navigate('/templates'), category: 'Navigation' },
        { id: 'profile', label: 'View Profile', icon: '👤', action: () => navigate('/profile'), category: 'Navigation' },
        { id: 'new-portfolio', label: 'Create New Portfolio', icon: '✨', action: () => navigate('/dashboard'), category: 'Actions' },
        { id: 'upload', label: 'Upload Photos', icon: '📤', action: () => navigate('/dashboard/gallery'), category: 'Actions' },
        { id: 'ai-generate', label: 'AI Generate Portfolio', icon: '🤖', action: () => navigate('/ai-generator'), category: 'Actions' },
        { id: 'export', label: 'Export Portfolio', icon: '📥', action: () => alert('Export feature coming soon!'), category: 'Actions' },
        { id: 'preview', label: 'Preview Portfolio', icon: '👁️', action: () => alert('Select a portfolio first'), category: 'Actions' },
        { id: 'dark-mode', label: 'Toggle Dark Mode', icon: '🌙', action: () => document.body.classList.toggle('light-theme'), category: 'Settings' },
        { id: 'help', label: 'Help & Documentation', icon: '❓', action: () => window.open('https://github.com', '_blank'), category: 'Support' },
    ];

    const filteredCommands = commands.filter(cmd =>
        cmd.label.toLowerCase().includes(query.toLowerCase()) ||
        cmd.category.toLowerCase().includes(query.toLowerCase())
    );

    // Group commands by category
    const groupedCommands = filteredCommands.reduce((acc, cmd) => {
        if (!acc[cmd.category]) acc[cmd.category] = [];
        acc[cmd.category].push(cmd);
        return acc;
    }, {});

    // Keyboard shortcut to open
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Focus input when opened
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
            setQuery('');
            setSelectedIndex(0);
        }
    }, [isOpen]);

    // Keyboard navigation
    const handleKeyDown = (e) => {
        const flatCommands = Object.values(groupedCommands).flat();

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => Math.min(prev + 1, flatCommands.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (flatCommands[selectedIndex]) {
                executeCommand(flatCommands[selectedIndex]);
            }
        }
    };

    const executeCommand = (command) => {
        command.action();
        setIsOpen(false);
        setQuery('');
    };

    if (!isOpen) return null;

    return (
        <div className="command-palette-overlay" onClick={() => setIsOpen(false)}>
            <div className="command-palette" onClick={e => e.stopPropagation()}>
                <div className="command-input-wrapper">
                    <span className="command-icon">⌘</span>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Type a command or search..."
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setSelectedIndex(0);
                        }}
                        onKeyDown={handleKeyDown}
                    />
                    <kbd className="shortcut-key">ESC</kbd>
                </div>

                <div className="command-list">
                    {Object.entries(groupedCommands).map(([category, cmds]) => {
                        let globalIndex = 0;
                        Object.values(groupedCommands).forEach((group, i) => {
                            if (Object.keys(groupedCommands)[i] === category) return;
                            globalIndex += group.length;
                        });

                        return (
                            <div key={category} className="command-group">
                                <div className="command-group-label">{category}</div>
                                {cmds.map((cmd, i) => {
                                    const currentGlobalIndex = Object.values(groupedCommands)
                                        .slice(0, Object.keys(groupedCommands).indexOf(category))
                                        .reduce((sum, g) => sum + g.length, 0) + i;

                                    return (
                                        <button
                                            key={cmd.id}
                                            className={`command-item ${selectedIndex === currentGlobalIndex ? 'selected' : ''}`}
                                            onClick={() => executeCommand(cmd)}
                                            onMouseEnter={() => setSelectedIndex(currentGlobalIndex)}
                                        >
                                            <span className="command-item-icon">{cmd.icon}</span>
                                            <span className="command-item-label">{cmd.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        );
                    })}

                    {filteredCommands.length === 0 && (
                        <div className="command-empty">
                            <span>No commands found</span>
                        </div>
                    )}
                </div>

                <div className="command-footer">
                    <span><kbd>↑↓</kbd> Navigate</span>
                    <span><kbd>↵</kbd> Select</span>
                    <span><kbd>ESC</kbd> Close</span>
                </div>
            </div>
        </div>
    );
};

export default CommandPalette;
