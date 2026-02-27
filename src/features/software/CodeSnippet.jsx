import React, { useState } from 'react';
import './CodeSnippet.css';

/**
 * Code Snippet Component
 * Display formatted code with syntax highlighting simulation
 */
const CodeSnippet = ({
    code = '',
    language = 'javascript',
    title = '',
    showLineNumbers = true,
    maxHeight = 400,
    className = ''
}) => {
    const [isCopied, setIsCopied] = useState(false);

    const lines = code.split('\n');

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    // Basic syntax highlighting (simplified)
    const highlightLine = (line) => {
        // Keywords
        const keywords = /\b(const|let|var|function|return|if|else|for|while|class|import|export|from|default|async|await|try|catch|throw|new|this)\b/g;
        // Strings
        const strings = /(['"`])(?:(?!\1)[^\\]|\\.)*?\1/g;
        // Comments
        const comments = /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm;
        // Numbers
        const numbers = /\b(\d+\.?\d*)\b/g;
        // Functions
        const functions = /\b([a-zA-Z_]\w*)\s*(?=\()/g;

        let highlighted = line
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        highlighted = highlighted
            .replace(comments, '<span class="token comment">$1</span>')
            .replace(strings, '<span class="token string">$&</span>')
            .replace(keywords, '<span class="token keyword">$1</span>')
            .replace(numbers, '<span class="token number">$1</span>')
            .replace(functions, '<span class="token function">$1</span>');

        return highlighted;
    };

    const languageIcons = {
        javascript: '🟨',
        typescript: '🔷',
        python: '🐍',
        java: '☕',
        rust: '🦀',
        go: '🔵',
        cpp: '⚙️',
        html: '🌐',
        css: '🎨',
        sql: '🗃️',
        shell: '💻',
        default: '📄'
    };

    return (
        <div className={`code-snippet ${className}`}>
            {/* Header */}
            <div className="snippet-header">
                <div className="header-left">
                    <span className="language-icon">
                        {languageIcons[language] || languageIcons.default}
                    </span>
                    <span className="language-name">{language}</span>
                    {title && <span className="snippet-title">{title}</span>}
                </div>
                <button
                    className={`copy-btn ${isCopied ? 'copied' : ''}`}
                    onClick={handleCopy}
                >
                    {isCopied ? '✓ Copied!' : '📋 Copy'}
                </button>
            </div>

            {/* Code */}
            <div className="snippet-code" style={{ maxHeight }}>
                <pre>
                    <code>
                        {lines.map((line, index) => (
                            <div key={index} className="code-line">
                                {showLineNumbers && (
                                    <span className="line-number">{index + 1}</span>
                                )}
                                <span
                                    className="line-content"
                                    dangerouslySetInnerHTML={{ __html: highlightLine(line) || '&nbsp;' }}
                                />
                            </div>
                        ))}
                    </code>
                </pre>
            </div>
        </div>
    );
};

export default CodeSnippet;
