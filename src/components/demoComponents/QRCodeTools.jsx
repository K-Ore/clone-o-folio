import React, { useState, useRef } from 'react';
import { QrCode, Scan, ExternalLink, Clipboard } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import ShinyText from '../common/ShinyText';
import '../demoComponents/QRCodeTools.css';

const QRCodeTools = () => {
  const [input, setInput] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = () => {
    if (!input.trim()) {
      setError('Please enter a URL or text');
      setShowQR(false);
      return;
    }
    setShowQR(true);
    setError(null);
  };

  return (
    <div className="qr-project-container">
      <div className="glass-card qr-project-card">
        <div className="project-content">
          <div className="project-header">
            <h3 className="project-title">
              <ShinyText text="QR Code Generator" speed={3} />
            </h3>
          </div>
          
          <p className="project-description">
            <ShinyText text="Convert any URL or text into a QR code that can be scanned by any QR reader app. Simple, fast, and secure." speed={2} />
          </p>
          
          <div className="project-technologies">
            <span className="tech-tag"><ShinyText text="React" speed={1.5} /></span>
            <span className="tech-tag"><ShinyText text="qrcode.react" speed={1.5} /></span>
            <span className="tech-tag"><ShinyText text="JavaScript" speed={1.5} /></span>
            <span className="tech-tag"><ShinyText text="CSS" speed={1.5} /></span>
          </div>

          <div className="qr-tools-inputs">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Enter URL or text to generate QR"
              className="qr-input cursor-target"
              onKeyPress={e => e.key === 'Enter' && handleGenerate()}
            />
            <button className="qr-btn cursor-target" onClick={handleGenerate}>
              <QrCode size={18} />
              <span><ShinyText text="Generate QR" speed={2} /></span>
            </button>
          </div>

          {error && (
            <div className="qr-error">
              <ShinyText text={error} speed={2} />
            </div>
          )}

          {showQR && (
            <div className="qr-output glass-card qr-card">
              <QRCodeSVG 
                value={input} 
                size={200} 
                bgColor="white"
                fgColor="black"
                level="M"
              />
              <p className="project-description">
                <ShinyText text="Scan this QR with any device or QR reader app!" speed={1.5} />
              </p>
              <div className="qr-actions">
                {/^https?:\/\//.test(input) && (
                  <a href={input} target="_blank" rel="noopener noreferrer" className="qr-link project-link cursor-target">
                    <ExternalLink size={16} />
                    <span><ShinyText text="Visit Link" speed={2} /></span>
                  </a>
                )}
                <button 
                  className="qr-btn qr-copy-btn "
                  onClick={() => navigator.clipboard.writeText(input)}
                >
                  <Clipboard size={16} />
                  <span><ShinyText text="Copy Text" speed={1.5} /></span>
                </button>
              </div>
            </div>
          )}

          <div className="demo-note glass-card">
            <p>
              <ShinyText text="💡 Tip: Use any QR scanner app on your phone to read generated codes. Popular apps include your camera app, Google Lens, or dedicated QR scanner apps." speed={1.8} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeTools;