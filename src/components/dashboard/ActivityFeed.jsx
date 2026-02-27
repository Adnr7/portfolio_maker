import React from 'react';
import './ActivityFeed.css';

const ActivityFeed = ({ activities = [] }) => {
    // Demo activities if none provided
    const defaultActivities = [
        {
            id: 1,
            type: 'create',
            title: 'Portfolio created',
            description: 'You created "My Photography Portfolio"',
            time: new Date(Date.now() - 3600000).toISOString(),
            icon: '🎨'
        },
        {
            id: 2,
            type: 'edit',
            title: 'Section added',
            description: 'Added "Gallery" section to your portfolio',
            time: new Date(Date.now() - 7200000).toISOString(),
            icon: '📷'
        },
        {
            id: 3,
            type: 'upload',
            title: 'Photos uploaded',
            description: 'Added 6 new photos to your gallery',
            time: new Date(Date.now() - 86400000).toISOString(),
            icon: '📤'
        },
        {
            id: 4,
            type: 'publish',
            title: 'Portfolio published',
            description: 'Your portfolio is now live!',
            time: new Date(Date.now() - 172800000).toISOString(),
            icon: '🚀'
        }
    ];

    const items = activities.length > 0 ? activities : defaultActivities;

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;

        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} min ago`;
        if (hours < 24) return `${hours} hours ago`;
        if (days < 7) return `${days} days ago`;

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    };

    const getTypeColor = (type) => {
        const colors = {
            create: 'var(--color-accent-primary)',
            edit: 'var(--color-software)',
            upload: 'var(--color-music)',
            publish: 'var(--color-success)',
            delete: 'var(--color-error)'
        };
        return colors[type] || 'var(--color-text-tertiary)';
    };

    return (
        <div className="activity-feed">
            <div className="activity-feed__header">
                <h3>Recent Activity</h3>
                <button className="view-all-btn">View All</button>
            </div>

            <div className="activity-feed__list">
                {items.map((activity, index) => (
                    <div
                        key={activity.id}
                        className="activity-item"
                        style={{
                            animationDelay: `${index * 100}ms`,
                            '--accent-color': getTypeColor(activity.type)
                        }}
                    >
                        <div className="activity-item__icon">
                            {activity.icon}
                        </div>
                        <div className="activity-item__content">
                            <span className="activity-item__title">{activity.title}</span>
                            <p className="activity-item__description">{activity.description}</p>
                        </div>
                        <span className="activity-item__time">{formatTime(activity.time)}</span>
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="activity-feed__empty">
                    <span className="empty-icon">📝</span>
                    <p>No recent activity</p>
                </div>
            )}
        </div>
    );
};

export default ActivityFeed;
