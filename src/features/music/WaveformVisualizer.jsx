import React, { useRef, useEffect, useState } from 'react';
import './WaveformVisualizer.css';

/**
 * Waveform Visualizer Component
 * Display audio waveform visualization
 */
const WaveformVisualizer = ({
    audioUrl = '',
    isPlaying = false,
    progress = 0,
    color = '#8b5cf6',
    height = 100,
    barWidth = 3,
    barGap = 2,
    className = ''
}) => {
    const canvasRef = useRef(null);
    const [waveformData, setWaveformData] = useState([]);

    // Generate mock waveform data (in real app, would analyze audio)
    useEffect(() => {
        const generateWaveform = () => {
            const bars = 80;
            const data = [];
            for (let i = 0; i < bars; i++) {
                // Create a realistic-looking waveform pattern
                const base = Math.random() * 0.5 + 0.3;
                const wave = Math.sin(i * 0.2) * 0.2;
                const noise = (Math.random() - 0.5) * 0.2;
                data.push(Math.min(1, Math.max(0.1, base + wave + noise)));
            }
            setWaveformData(data);
        };
        generateWaveform();
    }, [audioUrl]);

    // Draw waveform
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || waveformData.length === 0) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        const totalBarWidth = barWidth + barGap;
        const progressX = (progress / 100) * width;

        waveformData.forEach((amplitude, index) => {
            const x = index * totalBarWidth + barGap;
            const barHeight = amplitude * (height - 10);

            // Determine if this bar is played
            const isPlayed = x < progressX;

            // Draw bar (mirrored from center)
            ctx.fillStyle = isPlayed ? color : `${color}40`;

            // Top half
            ctx.fillRect(
                x,
                centerY - barHeight / 2,
                barWidth,
                barHeight / 2
            );

            // Bottom half
            ctx.fillRect(
                x,
                centerY,
                barWidth,
                barHeight / 2
            );

            // Add glow effect for playing section
            if (isPlayed && isPlaying) {
                ctx.shadowColor = color;
                ctx.shadowBlur = 10;
            } else {
                ctx.shadowBlur = 0;
            }
        });

        // Draw playhead
        if (progress > 0) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(progressX - 1, 0, 2, height);
        }
    }, [waveformData, progress, color, height, barWidth, barGap, isPlaying]);

    return (
        <div className={`waveform-visualizer ${className}`}>
            <canvas
                ref={canvasRef}
                width={waveformData.length * (barWidth + barGap)}
                height={height}
                className="waveform-canvas"
            />

            {/* Time markers */}
            <div className="waveform-times">
                <span>0:00</span>
                <span>1:30</span>
                <span>3:00</span>
            </div>
        </div>
    );
};

export default WaveformVisualizer;
