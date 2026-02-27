import React, { useState } from 'react';
import TrackCard from './TrackCard';
import './Playlist.css';

/**
 * Playlist Component
 * Display and manage a collection of tracks
 */
const Playlist = ({
    name = 'My Playlist',
    tracks = [],
    currentTrackId = null,
    isPlaying = false,
    onPlay,
    onPause,
    onTrackSelect,
    editable = false,
    className = ''
}) => {
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'

    // Demo tracks
    const demoTracks = tracks.length > 0 ? tracks : [
        { id: 1, title: 'Midnight Dreams', artist: 'Producer', genre: 'Electronic', bpm: 128, key: 'Am', duration: 210, plays: 15420, likes: 892 },
        { id: 2, title: 'Summer Vibes', artist: 'Producer', genre: 'House', bpm: 124, key: 'Fm', duration: 185, plays: 8750, likes: 456 },
        { id: 3, title: 'Neon Lights', artist: 'Producer', genre: 'Synthwave', bpm: 110, key: 'Cm', duration: 240, plays: 22100, likes: 1230 },
        { id: 4, title: 'Deep Space', artist: 'Producer', genre: 'Ambient', bpm: 80, key: 'Dm', duration: 320, plays: 5640, likes: 345 },
    ];

    const totalDuration = demoTracks.reduce((acc, track) => acc + track.duration, 0);
    const totalPlays = demoTracks.reduce((acc, track) => acc + track.plays, 0);

    const formatDuration = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        if (hrs > 0) return `${hrs}h ${mins}m`;
        return `${mins} min`;
    };

    return (
        <div className={`playlist ${className}`}>
            {/* Header */}
            <div className="playlist-header">
                <div className="header-info">
                    <div className="playlist-cover">
                        <span>🎵</span>
                    </div>
                    <div className="playlist-details">
                        <span className="playlist-label">PLAYLIST</span>
                        <h2 className="playlist-name">{name}</h2>
                        <p className="playlist-meta">
                            {demoTracks.length} tracks • {formatDuration(totalDuration)} • {totalPlays.toLocaleString()} plays
                        </p>
                    </div>
                </div>

                <div className="header-actions">
                    <button className="play-all-btn">
                        ▶ Play All
                    </button>
                    <div className="view-toggle">
                        <button
                            className={viewMode === 'list' ? 'active' : ''}
                            onClick={() => setViewMode('list')}
                        >
                            ☰
                        </button>
                        <button
                            className={viewMode === 'grid' ? 'active' : ''}
                            onClick={() => setViewMode('grid')}
                        >
                            ⊞
                        </button>
                    </div>
                </div>
            </div>

            {/* Track List */}
            <div className={`track-list ${viewMode}`}>
                {demoTracks.map((track, index) => (
                    <div key={track.id} className="track-item">
                        <span className="track-number">{index + 1}</span>
                        <TrackCard
                            track={track}
                            isPlaying={isPlaying && currentTrackId === track.id}
                            onPlay={() => {
                                onTrackSelect?.(track);
                                onPlay?.(track);
                            }}
                            onPause={() => onPause?.(track)}
                            editable={editable}
                        />
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {demoTracks.length === 0 && (
                <div className="playlist-empty">
                    <span className="empty-icon">🎵</span>
                    <h3>No tracks yet</h3>
                    <p>Upload your first track to get started</p>
                </div>
            )}
        </div>
    );
};

export default Playlist;
