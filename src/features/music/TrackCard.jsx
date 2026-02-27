import React, { useState } from 'react';
import './TrackCard.css';

/**
 * Track Card Component
 * Display music tracks with metadata and actions
 */
const TrackCard = ({
    track = {},
    isPlaying = false,
    onPlay,
    onPause,
    onEdit,
    onDelete,
    editable = false,
    className = ''
}) => {
    const [isHovered, setIsHovered] = useState(false);

    const {
        id,
        title = 'Untitled Track',
        artist = 'Unknown Artist',
        cover = '',
        genre = 'Electronic',
        bpm = 120,
        key = 'Am',
        duration = 180,
        plays = 0,
        likes = 0,
        released = new Date().toISOString()
    } = track;

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    return (
        <div
            className={`track-card ${isPlaying ? 'playing' : ''} ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Cover Art */}
            <div className="track-cover">
                {cover ? (
                    <img src={cover} alt={title} />
                ) : (
                    <div className="cover-placeholder">
                        <span>🎵</span>
                    </div>
                )}

                {/* Play Button Overlay */}
                <button
                    className={`play-overlay ${isHovered || isPlaying ? 'visible' : ''}`}
                    onClick={() => isPlaying ? onPause?.(track) : onPlay?.(track)}
                >
                    {isPlaying ? '⏸' : '▶'}
                </button>

                {/* Visualizer when playing */}
                {isPlaying && (
                    <div className="track-visualizer">
                        <div className="viz-bar"></div>
                        <div className="viz-bar"></div>
                        <div className="viz-bar"></div>
                        <div className="viz-bar"></div>
                        <div className="viz-bar"></div>
                    </div>
                )}
            </div>

            {/* Track Info */}
            <div className="track-info">
                <h4 className="track-title">{title}</h4>
                <p className="track-artist">{artist}</p>

                {/* Metadata Tags */}
                <div className="track-meta">
                    <span className="meta-tag genre">{genre}</span>
                    <span className="meta-tag">{bpm} BPM</span>
                    <span className="meta-tag">{key}</span>
                    <span className="meta-tag">{formatDuration(duration)}</span>
                </div>

                {/* Stats */}
                <div className="track-stats">
                    <span className="stat">
                        <span className="stat-icon">▶</span>
                        {formatNumber(plays)}
                    </span>
                    <span className="stat">
                        <span className="stat-icon">❤️</span>
                        {formatNumber(likes)}
                    </span>
                </div>
            </div>

            {/* Actions */}
            {editable && (
                <div className="track-actions">
                    <button className="action-btn" onClick={() => onEdit?.(track)}>✏️</button>
                    <button className="action-btn delete" onClick={() => onDelete?.(track)}>🗑️</button>
                </div>
            )}
        </div>
    );
};

export default TrackCard;
