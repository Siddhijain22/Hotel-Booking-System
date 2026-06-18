import React, { useState, useEffect } from 'react';
import { 
  testConnection, 
  getClientIp, 
  login, 
  getAuthUser, 
  getResource 
} from '../utils/api';

export default function ApiDashboardModal({ isOpen, onClose }) {
  // Tabs: 'connection' | 'auth' | 'playground'
  const [activeTab, setActiveTab] = useState('connection');
  
  // Connection states
  const [loadingConn, setLoadingConn] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [ipResult, setIpResult] = useState(null);
  const [connError, setConnError] = useState(null);

  // Auth states
  const [username, setUsername] = useState('emilys'); // standard dummyjson credentials
  const [password, setPassword] = useState('emilyspass');
  const [authLoading, setAuthLoading] = useState(false);
  const [tokenInfo, setTokenInfo] = useState(null);
  const [authProfile, setAuthProfile] = useState(null);
  const [authError, setAuthError] = useState(null);

  // Playground states
  const [resource, setResource] = useState('users');
  const [limit, setLimit] = useState(2);
  const [skip, setSkip] = useState(0);
  const [delay, setDelay] = useState(500);
  const [selectFields, setSelectFields] = useState('');
  const [playLoading, setPlayLoading] = useState(false);
  const [playResponse, setPlayResponse] = useState(null);
  const [queryUrl, setQueryUrl] = useState('');
  const [responseTime, setResponseTime] = useState(null);
  const [playError, setPlayError] = useState(null);

  // Load connection data on open
  useEffect(() => {
    if (isOpen) {
      handleTestConnection();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    setLoadingConn(true);
    setConnError(null);
    try {
      const test = await testConnection();
      const ip = await getClientIp();
      setTestResult(test);
      setIpResult(ip);
    } catch (err) {
      setConnError(err.message || 'Failed to fetch status');
    } finally {
      setLoadingConn(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    setAuthProfile(null);
    try {
      const data = await login(username, password);
      setTokenInfo(data);
    } catch (err) {
      setAuthError(err.message || 'Login failed. Check credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleFetchAuthUser = async () => {
    if (!tokenInfo?.accessToken) return;
    setAuthLoading(true);
    setAuthError(null);
    try {
      const profile = await getAuthUser(tokenInfo.accessToken);
      setAuthProfile(profile);
    } catch (err) {
      setAuthError(err.message || 'Failed to fetch profile details.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRunPlayground = async () => {
    setPlayLoading(true);
    setPlayError(null);
    setPlayResponse(null);
    setResponseTime(null);
    
    const fields = selectFields.split(',').map(f => f.trim()).filter(Boolean);
    const start = performance.now();
    
    // Construct actual URL for preview
    let previewUrl = `https://dummyjson.com/${resource}?limit=${limit}&skip=${skip}`;
    if (fields.length > 0) previewUrl += `&select=${fields.join(',')}`;
    if (delay > 0) previewUrl += `&delay=${delay}`;
    setQueryUrl(previewUrl);

    try {
      const response = await getResource(resource, {
        limit,
        skip,
        select: fields,
        delay
      });
      const end = performance.now();
      setPlayResponse(response);
      setResponseTime(Math.round(end - start));
    } catch (err) {
      setPlayError(err.message || 'Error executing request.');
    } finally {
      setPlayLoading(false);
    }
  };

  const handleLogout = () => {
    setTokenInfo(null);
    setAuthProfile(null);
    setAuthError(null);
  };

  return (
    <>
      <div className="modal-overlay active" onClick={onClose} />
      <div className="modal api-modal glass-panel active" role="dialog" aria-modal="true">
        <button className="modal-close-btn" aria-label="Close API Dashboard" onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="api-modal-header">
          <h3>Aura Haven API Status & Playground</h3>
          <p>Explore dummyjson.com endpoints, token auth, paging options, and latency simulations.</p>
        </div>

        {/* Tab Controls */}
        <div className="api-tabs">
          <button 
            className={`api-tab-btn ${activeTab === 'connection' ? 'active' : ''}`}
            onClick={() => setActiveTab('connection')}
          >
            Connection & IP
          </button>
          <button 
            className={`api-tab-btn ${activeTab === 'auth' ? 'active' : ''}`}
            onClick={() => setActiveTab('auth')}
          >
            Authorized Resources
          </button>
          <button 
            className={`api-tab-btn ${activeTab === 'playground' ? 'active' : ''}`}
            onClick={() => setActiveTab('playground')}
          >
            Query Playground
          </button>
        </div>

        <div className="api-tab-content">
          {/* Connection and IP Tab */}
          {activeTab === 'connection' && (
            <div className="api-panel-section">
              <h4>System Connectivity</h4>
              {loadingConn ? (
                <div className="api-loading">Querying API nodes...</div>
              ) : connError ? (
                <div className="api-error-card">
                  <strong>Connection Failed:</strong> {connError}
                </div>
              ) : (
                <div className="api-details-grid">
                  <div className="api-card-info">
                    <span className="label">Test endpoint Status:</span>
                    <strong className={testResult?.status === 'ok' ? 'status-green' : 'status-yellow'}>
                      {testResult ? JSON.stringify(testResult) : 'No response'}
                    </strong>
                  </div>
                  <div className="api-card-info">
                    <span className="label">Your IP Address:</span>
                    <strong>{ipResult?.ip || 'Fetching...'}</strong>
                  </div>
                  <div className="api-card-info full-width">
                    <span className="label">Your User Agent:</span>
                    <span className="ua-text">{ipResult?.userAgent || 'Fetching...'}</span>
                  </div>
                </div>
              )}
              <button className="btn btn-secondary" onClick={handleTestConnection} disabled={loadingConn}>
                Refresh Health Check
              </button>
            </div>
          )}

          {/* Authorization Resources Tab */}
          {activeTab === 'auth' && (
            <div className="api-panel-section">
              <h4>Bearer Authentication Module</h4>
              <p className="note-text">
                Generate an access token to fetch data as an authorized user.
                Use the dummy credentials below to log in:
              </p>

              {!tokenInfo ? (
                <form className="auth-form" onSubmit={handleLogin}>
                  <div className="form-group">
                    <label>Username</label>
                    <input 
                      type="text" 
                      value={username} 
                      onChange={(e) => setUsername(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input 
                      type="password" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)} 
                      required 
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={authLoading}>
                    {authLoading ? 'Logging In...' : 'Generate Access Token'}
                  </button>
                  {authError && <div className="api-error-card">{authError}</div>}
                </form>
              ) : (
                <div className="auth-success-details">
                  <div className="api-success-card">
                    <strong>Logged in as:</strong> {tokenInfo.firstName} {tokenInfo.lastName} ({tokenInfo.email})
                  </div>
                  
                  <div className="token-display">
                    <span className="label">Bearer Access Token:</span>
                    <code className="token-code">{tokenInfo.accessToken.substring(0, 45)}...</code>
                  </div>

                  <div className="auth-actions">
                    <button className="btn btn-primary" onClick={handleFetchAuthUser} disabled={authLoading}>
                      {authLoading ? 'Fetching Profile...' : 'Test Authorized Route (/auth/me)'}
                    </button>
                    <button className="btn btn-secondary" onClick={handleLogout}>
                      Sign Out / Clear Token
                    </button>
                  </div>

                  {authError && <div className="api-error-card">{authError}</div>}

                  {authProfile && (
                    <div className="profile-response">
                      <h5>Authorized User Payload (Decoded response):</h5>
                      <pre className="json-display">
                        {JSON.stringify({
                          id: authProfile.id,
                          username: authProfile.username,
                          email: authProfile.email,
                          gender: authProfile.gender,
                          ip: authProfile.ip,
                          image: authProfile.image
                        }, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Query Playground Tab */}
          {activeTab === 'playground' && (
            <div className="api-panel-section">
              <h4>Resource Queries (Limit, Skip, Select & Delay)</h4>
              
              <div className="playground-form-grid">
                <div className="form-group">
                  <label>Resource Type</label>
                  <select value={resource} onChange={(e) => setResource(e.target.value)}>
                    <option value="users">users</option>
                    <option value="quotes">quotes</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Limit (Pagination size)</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="100" 
                    value={limit} 
                    onChange={(e) => setLimit(parseInt(e.target.value) || 0)} 
                  />
                </div>

                <div className="form-group">
                  <label>Skip (Offset)</label>
                  <input 
                    type="number" 
                    min="0" 
                    value={skip} 
                    onChange={(e) => setSkip(parseInt(e.target.value) || 0)} 
                  />
                </div>

                <div className="form-group">
                  <label>Simulated Delay (ms)</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="5000" 
                    step="100" 
                    value={delay} 
                    onChange={(e) => setDelay(parseInt(e.target.value) || 0)} 
                  />
                </div>

                <div className="form-group full-width">
                  <label>Select Fields (comma-separated, e.g. <code>firstName,lastName,email</code> or <code>quote,author</code>)</label>
                  <input 
                    type="text" 
                    placeholder="Leave empty for all fields" 
                    value={selectFields} 
                    onChange={(e) => setSelectFields(e.target.value)} 
                  />
                </div>
              </div>

              <button className="btn btn-primary" onClick={handleRunPlayground} disabled={playLoading}>
                {playLoading ? 'Executing Request...' : 'Send API Query'}
              </button>

              {queryUrl && (
                <div className="query-url-display">
                  <span className="label">Requested URL:</span>
                  <code>{queryUrl}</code>
                </div>
              )}

              {playError && <div className="api-error-card">{playError}</div>}

              {playResponse && (
                <div className="playground-results">
                  <div className="results-header">
                    <h5>JSON Response Payload:</h5>
                    {responseTime !== null && (
                      <span className="response-time-badge">
                        Response Time: {responseTime}ms
                      </span>
                    )}
                  </div>
                  <pre className="json-display">
                    {JSON.stringify(playResponse, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
