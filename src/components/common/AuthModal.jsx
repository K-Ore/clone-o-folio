import React, { useState } from 'react';
import { Lock, Eye, EyeOff, X, AlertCircle } from 'lucide-react';
import ShinyText from './ShinyText';
import '../styles/AuthModal.css';

const AuthModal = ({ onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const RESUME_PASSWORD = 'VipulResume2024'; 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 1000));

    if (password === RESUME_PASSWORD) {
      onSuccess();
    } else {
      setError('Invalid password. Please try again.');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal">
        <div className="auth-modal-header">
          <div className="auth-header-content">
            <Lock className="auth-icon" />
            <h3>
              <ShinyText text="Resume Authentication" speed={3} />
            </h3>
          </div>
          <button onClick={onClose} className="close-auth-btn">
            <X size={20} />
          </button>
        </div>

        <div className="auth-modal-body">
          <p className="auth-description">
              Please enter the access password to view my resume. If you're a recruiter or potential employer, contact me for credentials.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="password-input-container">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter access password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="password-input "
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="toggle-password-btn "
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <div className="error-message">
                <AlertCircle size={16} />
                <span>
                  <ShinyText text={error} speed={2} />
                </span>
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-btn "
              disabled={isLoading}
            >
              {isLoading ? (
                <ShinyText text="Authenticating..." speed={2} />
              ) : (
                <ShinyText text="Access Resume" speed={2} />
              )}
            </button>
          </form>

          <div className="auth-contact">
            <p>
              Don't have access?
            </p>
            <p>
              Contact me at:
              <strong>
                vipul.sahdev@email.com
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
