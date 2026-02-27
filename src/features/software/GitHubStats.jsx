import React from 'react';
import './GitHubStats.css';

/**
 * GitHub Stats Display Component
 * Show GitHub profile stats and contribution graph
 */
const GitHubStats = ({
    username = 'github-user',
    stats = {},
    className = ''
}) => {
    const {
        repositories = 42,
        stars = 128,
        forks = 35,
        followers = 89,
        following = 56,
        contributions = 847,
        streak = 15
    } = stats;

    // Generate a mock contribution graph
    const generateContributionGraph = () => {
        const weeks = 52;
        const days = 7;
        const data = [];

        for (let w = 0; w < weeks; w++) {
            const week = [];
            for (let d = 0; d < days; d++) {
                // Random contribution level (0-4)
                const level = Math.floor(Math.random() * 5);
                week.push(level);
            }
            data.push(week);
        }
        return data;
    };

    const contributionData = generateContributionGraph();

    const getLevelColor = (level) => {
        const colors = [
            'var(--color-bg-tertiary)',
            '#0e4429',
            '#006d32',
            '#26a641',
            '#39d353'
        ];
        return colors[level] || colors[0];
    };

    return (
        <div className={`github-stats ${className}`}>
            {/* Profile Header */}
            <div className="stats-header">
                <div className="profile-info">
                    <div className="profile-avatar">
                        👤
                    </div>
                    <div className="profile-details">
                        <h3 className="profile-username">@{username}</h3>
                        <p className="profile-bio">Full-stack developer passionate about open source</p>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <span className="stat-value">{repositories}</span>
                    <span className="stat-label">Repos</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{stars}</span>
                    <span className="stat-label">Stars</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{forks}</span>
                    <span className="stat-label">Forks</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{followers}</span>
                    <span className="stat-label">Followers</span>
                </div>
            </div>

            {/* Contribution Graph */}
            <div className="contribution-section">
                <div className="contribution-header">
                    <h4>{contributions} contributions in the last year</h4>
                    <span className="streak-badge">🔥 {streak} day streak</span>
                </div>

                <div className="contribution-graph">
                    <div className="graph-labels">
                        <span>Mon</span>
                        <span>Wed</span>
                        <span>Fri</span>
                    </div>
                    <div className="graph-grid">
                        {contributionData.map((week, weekIndex) => (
                            <div key={weekIndex} className="graph-week">
                                {week.map((level, dayIndex) => (
                                    <div
                                        key={dayIndex}
                                        className="graph-day"
                                        style={{ background: getLevelColor(level) }}
                                        title={`${level} contributions`}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="contribution-legend">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map(level => (
                        <div
                            key={level}
                            className="legend-item"
                            style={{ background: getLevelColor(level) }}
                        />
                    ))}
                    <span>More</span>
                </div>
            </div>

            {/* Connect Button */}
            <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
            >
                <span>📂</span> View on GitHub
            </a>
        </div>
    );
};

export default GitHubStats;
