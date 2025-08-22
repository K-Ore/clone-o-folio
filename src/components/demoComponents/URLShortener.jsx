// URLShortener.jsx
import React, { useState } from 'react';
import { Link2, Copy, ExternalLink, Scissors, BarChart3, Calendar } from 'lucide-react';
import ShinyText from '../common/ShinyText';
import '../demoComponents/URLShortener.css';

const URLShortener = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrls, setShortenedUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

const BITLY_ACCESS_TOKEN = import.meta.env.VITE_BITLY_TOKEN;
  const BITLY_API_URL = 'https://api-ssl.bitly.com/v4';

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const shortenWithBitly = async (longUrl) => {
    try {
      const response = await fetch(`${BITLY_API_URL}/shorten`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${BITLY_ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          long_url: longUrl,
          domain: 'bit.ly'
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to shorten URL');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(`Bitly API Error: ${error.message}`);
    }
  };

  const getBitlyStats = async (bitlink) => {
    try {
      const response = await fetch(`${BITLY_API_URL}/bitlinks/${bitlink}/clicks`, {
        headers: {
          'Authorization': `Bearer ${BITLY_ACCESS_TOKEN}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        return data.link_clicks || 0;
      }
    } catch (error) {
      console.error('Stats error:', error);
    }
    return 0;
  };

  const handleShorten = async () => {
    if (!originalUrl.trim()) {
      setError('Please enter a URL to shorten');
      return;
    }

    if (!isValidUrl(originalUrl)) {
      setError('Please enter a valid URL (include http:// or https://)');
      return;
    }

    if (!BITLY_ACCESS_TOKEN) {
      setError('Bitly API token not configured');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const bitlyResponse = await shortenWithBitly(originalUrl);
      
      const newShortUrl = {
        id: Date.now(),
        original: originalUrl,
        shortened: bitlyResponse.link,
        bitlink: bitlyResponse.id,
        clicks: 0,
        created: new Date().toLocaleDateString(),
        createdTime: bitlyResponse.created_at
      };

      const clicks = await getBitlyStats(bitlyResponse.id);
      newShortUrl.clicks = clicks;

      setShortenedUrls(prev => [newShortUrl, ...prev]);
      setOriginalUrl('');
    } catch (err) {
      setError(err.message || 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const refreshStats = async (urlData) => {
    if (urlData.bitlink) {
      const clicks = await getBitlyStats(urlData.bitlink);
      setShortenedUrls(prev => 
        prev.map(url => 
          url.id === urlData.id ? { ...url, clicks } : url
        )
      );
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const deleteUrl = (id) => {
    setShortenedUrls(prev => prev.filter(url => url.id !== id));
  };

  return (
    <div className="url-project-container">
      <div className="glass-card url-project-card">
        <div className="project-content">
          <div className="project-header">
            <h3 className="project-title">
              <ShinyText text="URL Shortener (Bitly Powered)" speed={3} />
            </h3>
          </div>
          
          <p className="project-description">
            <ShinyText text="Transform long URLs into short, shareable links using Bitly's professional service. Track real clicks and manage your URLs with ease." speed={2} />
          </p>
          
          <div className="project-technologies">
            <span className="tech-tag"><ShinyText text="React" speed={1.5} /></span>
            <span className="tech-tag"><ShinyText text="Bitly API" speed={1.5} /></span>
            <span className="tech-tag"><ShinyText text="JavaScript" speed={1.5} /></span>
            <span className="tech-tag"><ShinyText text="CSS" speed={1.5} /></span>
          </div>

          <div className="url-input-section">
            <input
              type="url"
              value={originalUrl}
              onChange={e => setOriginalUrl(e.target.value)}
              placeholder="Enter URL to shorten (e.g., https://example.com)"
              className="url-input "
              onKeyPress={e => e.key === 'Enter' && handleShorten()}
            />
            <button 
              onClick={handleShorten} 
              disabled={loading} 
              className="url-shorten-btn "
            >
              <Scissors size={18} />
              <span>
                <ShinyText text={loading ? 'Shortening...' : 'Shorten URL'} speed={2} />
              </span>
            </button>
          </div>

          {error && (
            <div className="url-error">
              <ShinyText text={error} speed={2} />
            </div>
          )}

          {/* URL Results */}
          {shortenedUrls.length > 0 && (
            <div className="url-results">
              <h4 className="results-title">
                <ShinyText text="Your Shortened URLs" speed={2} />
              </h4>
              
              {shortenedUrls.map((urlData) => (
                <div key={urlData.id} className="url-result-card glass-card">
                  <div className="url-result-content">
                    <div className="url-result-header">
                      <div className="url-info">
                        <div className="url-shortened">
                          <Link2 size={16} />
                          <span className="short-url">
                            <ShinyText text={urlData.shortened} speed={1.5} />
                          </span>
                        </div>
                        <div className="url-original">
                          <span className="original-label">Original:</span>
                          <span className="original-url" title={urlData.original}>
                            {urlData.original.length > 50 
                              ? `${urlData.original.substring(0, 50)}...` 
                              : urlData.original
                            }
                          </span>
                        </div>
                      </div>
                      
                      <div className="url-stats">
                        <div className="stat-item">
                          <BarChart3 size={14} />
                          <span><ShinyText text={`${urlData.clicks} clicks`} speed={1.5} /></span>
                          <button 
                            className="refresh-btn "
                            onClick={() => refreshStats(urlData)}
                            title="Refresh stats"
                          >
                            🔄
                          </button>
                        </div>
                        <div className="stat-item">
                          <Calendar size={14} />
                          <span><ShinyText text={urlData.created} speed={1.5} /></span>
                        </div>
                      </div>
                    </div>

                    <div className="url-actions">
                      <button 
                        className="url-action-btn copy-btn"
                        onClick={() => copyToClipboard(urlData.shortened)}
                      >
                        <Copy size={16} />
                        <span><ShinyText text="Copy" speed={1.5} /></span>
                      </button>
                      
                      <a 
                        href={urlData.original} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="url-action-btn visit-btn "
                      >
                        <ExternalLink size={16} />
                        <span><ShinyText text="Visit" speed={1.5} /></span>
                      </a>
                      
                      <button 
                        className="url-action-btn delete-btn "
                        onClick={() => deleteUrl(urlData.id)}
                      >
                        <span><ShinyText text="Delete" speed={1.5} /></span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="demo-note glass-card">
            <p>
              <ShinyText text="🔗 Powered by Bitly API - Real URL shortening with professional analytics and reliable redirects." speed={1.8} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default URLShortener;
