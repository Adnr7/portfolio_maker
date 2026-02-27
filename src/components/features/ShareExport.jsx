import { useState } from 'react';
import { generateShareLinks, generateEmbedCode, exportToJSON, exportToHTML } from '../../utils/export';
import toast from 'react-hot-toast';
import './ShareExport.css';

export default function ShareExport({ portfolio }) {
  const [showEmbed, setShowEmbed] = useState(false);
  const shareLinks = generateShareLinks(portfolio.id, portfolio.title);
  const embedCode = generateEmbedCode(portfolio.id);

  const copyToClipboard = (text, message = 'Copied to clipboard!') => {
    navigator.clipboard.writeText(text);
    toast.success(message);
  };

  const handleExportJSON = () => {
    exportToJSON(portfolio, portfolio.title);
    toast.success('Portfolio exported as JSON');
  };

  const handleExportHTML = () => {
    exportToHTML(portfolio);
    toast.success('Portfolio exported as HTML');
  };

  return (
    <div className="share-export-container">
      <section className="share-section">
        <h2>Share Your Portfolio</h2>
        <p className="section-subtitle">Share your work with the world</p>

        <div className="share-link-box">
          <input
            type="text"
            value={shareLinks.copy}
            readOnly
            className="share-link-input"
          />
          <button
            onClick={() => copyToClipboard(shareLinks.copy, 'Link copied!')}
            className="copy-button"
          >
            Copy Link
          </button>
        </div>

        <div className="social-share">
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="social-button twitter">
            🐦 Twitter
          </a>
          <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="social-button facebook">
            📘 Facebook
          </a>
          <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-button linkedin">
            💼 LinkedIn
          </a>
          <a href={shareLinks.email} className="social-button email">
            ✉️ Email
          </a>
        </div>
      </section>

      <section className="embed-section">
        <h2>Embed Code</h2>
        <p className="section-subtitle">Add your portfolio to any website</p>

        <button
          onClick={() => setShowEmbed(!showEmbed)}
          className="toggle-embed-button"
        >
          {showEmbed ? 'Hide' : 'Show'} Embed Code
        </button>

        {showEmbed && (
          <div className="embed-code-box">
            <pre>{embedCode}</pre>
            <button
              onClick={() => copyToClipboard(embedCode, 'Embed code copied!')}
              className="copy-button"
            >
              Copy Code
            </button>
          </div>
        )}
      </section>

      <section className="export-section">
        <h2>Export Portfolio</h2>
        <p className="section-subtitle">Download your portfolio data</p>

        <div className="export-buttons">
          <button onClick={handleExportJSON} className="export-button">
            📄 Export as JSON
          </button>
          <button onClick={handleExportHTML} className="export-button">
            🌐 Export as HTML
          </button>
        </div>
      </section>
    </div>
  );
}
