import React, { useState, useRef, useEffect } from 'react';
import './AudioPlayer.css';

/**
 * Audio Player Component
 * Custom audio player with waveform visualization
 */
const AudioPlayer = ({
    src = '',
    title = 'Untitled Track',
    artist = 'Unknown Artist',
    cover = '',
    onPlay,
    onPause,
    className = ''
}) => {
    const audioRef = useRef(null);
    const progressRef = useRef(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.8);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handleLoadedMetadata = () => {
            setDuration(audio.duration);
        };

        const handleTimeUpdate = () => {
            setCurrentTime(audio.currentTime);
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setCurrentTime(0);
        };

        audio.addEventListener('loadedmetadata', handleLoadedMetadata);
        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('ended', handleEnded);

        return () => {
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('ended', handleEnded);
        };
    }, []);

    const togglePlay = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            onPause?.();
        } else {
            audio.play();
            onPlay?.();
        }
        setIsPlaying(!isPlaying);
    };

    const handleProgressClick = (e) => {
        const audio = audioRef.current;
        const progress = progressRef.current;
        if (!audio || !progress) return;

        const rect = progress.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        audio.currentTime = pos * duration;
    };

    const handleVolumeChange = (e) => {
        const val = parseFloat(e.target.value);
        setVolume(val);
        if (audioRef.current) {
            audioRef.current.volume = val;
        }
        setIsMuted(val === 0);
    };

    const toggleMute = () => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.volume = volume || 0.8;
                setIsMuted(false);
            } else {
                audioRef.current.volume = 0;
                setIsMuted(true);
            }
        }
    };

    const formatTime = (time) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const progressPercent = duration ? (currentTime / duration) * 100 : 0;

    return (
        <div className={`audio-player ${isPlaying ? 'playing' : ''} ${className}`}>
            <audio ref={audioRef} src={src} preload="metadata" />

            {/* Cover Art */}
            <div className="player-cover">
                {cover ? (
                    <img src={cover} alt={title} />
                ) : (
                    <div className="cover-placeholder">
                        <span className="cover-icon">🎵</span>
                    </div>
                )}
                <div className={`cover-animation ${isPlaying ? 'playing' : ''}`}>
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                </div>
            </div>

            {/* Track Info */}
            <div className="player-info">
                <h4 className="track-title">{title}</h4>
                <p className="track-artist">{artist}</p>
            </div>

            {/* Controls */}
            <div className="player-controls">
                <button className="control-btn" onClick={togglePlay}>
                    {isPlaying ? '⏸' : '▶'}
                </button>
            </div>

            {/* Progress Bar */}
            <div className="player-progress">
                <span className="time current">{formatTime(currentTime)}</span>
                <div
                    ref={progressRef}
                    className="progress-bar"
                    onClick={handleProgressClick}
                >
                    <div
                        className="progress-fill"
                        style={{ width: `${progressPercent}%` }}
                    />
                    <div
                        className="progress-handle"
                        style={{ left: `${progressPercent}%` }}
                    />
                </div>
                <span className="time duration">{formatTime(duration)}</span>
            </div>

            {/* Volume */}
            <div className="player-volume">
                <button className="volume-btn" onClick={toggleMute}>
                    {isMuted ? '🔇' : volume > 0.5 ? '🔊' : '🔉'}
                </button>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="volume-slider"
                />
            </div>
        </div>
    );
};

export default AudioPlayer;
