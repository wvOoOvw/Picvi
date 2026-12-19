import React, { useState } from 'react';

import { QQ_NUMBER, QQ_GROUP_URL, QQ_IMAGE, QQ_NAME, BACKUP_QQ_GROUPS, REDIRECT_URL, ACCESS_PASSWORD } from './Config';

import './index.css';

import faviconImg from './image-favicon.png';

// ---------- 内联图标组件 ----------
function QQIcon({ size = 18, color = 'currentColor', strokeWidth = 1.8, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5c-2.76 0-5 2.24-5 5 0 .45.07.88.18 1.28C5.66 9.3 4.5 11.39 4.5 13.8c0 2.1.75 4.02 2 5.52-.24.56-.49 1.26-.72 2.02 1.45-.25 2.95-.8 4.26-1.6.63.19 1.31.3 1.96.3.65 0 1.33-.11 1.96-.3 1.31.8 2.81 1.35 4.26 1.6-.23-.76-.48-1.46-.72-2.02 1.25-1.5 2-3.42 2-5.52 0-2.41-1.16-4.5-2.68-5.02.11-.4.18-.83.18-1.28 0-2.76-2.24-5-5-5z" />
      <circle cx="9.5" cy="9" r="1.05" fill={color} stroke="none" />
      <circle cx="14.5" cy="9" r="1.05" fill={color} stroke="none" />
      <path d="M10.3 12.3 Q12 13.7 13.7 12.3" />
    </svg>
  );
}

function LockIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} {...props}>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function CopyIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function ChevronRightIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ArrowLeftIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function ExternalLinkIcon({ size = 18, color = 'currentColor', strokeWidth = 2, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
// ---------- 图标组件结束 ----------

function App() {
  const [activeTab, setActiveTab] = useState('qq');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showBackupList, setShowBackupList] = useState(false);
  const [copiedBackupIdx, setCopiedBackupIdx] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    if (password === ACCESS_PASSWORD) {
      setError('');
      window.location.href = REDIRECT_URL;
    } else {
      setError('密码错误，请重试');
    }
  };

  const copyQQ = () => {
    navigator.clipboard.writeText(QQ_NUMBER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const joinQQGroup = () => {
    window.open(QQ_GROUP_URL, '_blank');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setShowBackupList(false);
  };

  const copyBackupQQ = (number, idx) => {
    navigator.clipboard.writeText(number);
    setCopiedBackupIdx(idx);
    setTimeout(() => setCopiedBackupIdx(null), 2000);
  };

  const joinBackupQQGroup = (groupUrl) => {
    window.open(groupUrl, '_blank');
  };

  return (
    <div className="page">
      <div className="bg-decoration">
        <div className="circle c1"></div>
        <div className="circle c2"></div>
        <div className="circle c3"></div>
      </div>

      <div className="container">
        {/* 顶部品牌区域 */}
        <header className="hero">
          <div className="logo">
            <img src={faviconImg} alt="Picvi Logo" width="80" height="80" />
          </div>
          <h1>Picvi</h1>
          <p className="subtitle">欢迎访问 · 请选择进入方式</p>
        </header>

        {/* Tab 切换栏 */}
        <nav className="tab-bar">
          <button
            className={`tab-btn tab-qq ${activeTab === 'qq' ? 'active' : ''}`}
            onClick={() => switchTab('qq')}
          >
            <QQIcon size={18} />
            加入QQ群
          </button>
          <button
            className={`tab-btn tab-pwd ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => switchTab('password')}
          >
            <LockIcon size={18} />
            密码访问
          </button>
          <span className="tab-indicator" data-tab={activeTab}></span>
        </nav>

        {/* Tab 内容区 */}
        <main className="tab-content">
          {activeTab === 'qq' && (
            <div className="panel tab-panel qq-panel-style">
              {!showBackupList ? (
                <>
                  <div className="panel-header qq-panel">
                    <div className="avatar qq-avatar">
                      <QQIcon size={44} color="white" strokeWidth={1.5} />
                    </div>
                    <h2>{QQ_NAME}</h2>
                    <p className="panel-subtitle">扫码加入QQ群获取访问密码</p>
                  </div>

                  <div className="panel-body">
                    <div className="contact-img-wrap">
                      <img src={QQ_IMAGE} alt="QQ群二维码" className="contact-img" />
                      <p className="contact-img-caption">长按/截图保存，在QQ中扫一扫加入群聊</p>
                    </div>

                    <div className="qq-number-box">
                      <span className="label">QQ群号</span>
                      <span className="qq-number">{QQ_NUMBER}</span>
                    </div>

                    <div className="action-buttons">
                      <button className="btn btn-primary" onClick={joinQQGroup}>
                        <ExternalLinkIcon size={18} />
                        进入QQ群聊
                      </button>
                      <button className="btn btn-secondary" onClick={copyQQ}>
                        <CopyIcon size={18} />
                        {copied ? '已复制！' : '复制QQ群号'}
                      </button>
                    </div>

                    <button
                      className="backup-entry"
                      onClick={() => setShowBackupList(true)}
                    >
                      <span className="backup-entry-text">群满了？查看其他群</span>
                      <ChevronRightIcon size={18} />
                    </button>

                    <div className="tips">
                      <p>💡 加入群聊后请说明来意，管理员会尽快回复您</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="panel-header backup-panel">
                    <button
                      className="backup-back"
                      onClick={() => setShowBackupList(false)}
                    >
                      <ArrowLeftIcon size={18} />
                      返回主群
                    </button>
                    <div className="avatar qq-avatar">
                      <QQIcon size={44} color="white" strokeWidth={1.5} />
                    </div>
                    <h2>备用QQ群列表</h2>
                    <p className="panel-subtitle">主群满员时请尝试加入以下备用群</p>
                  </div>

                  <div className="panel-body">
                    <div className="backup-list">
                      {BACKUP_QQ_GROUPS.map((group, idx) => (
                        <div className="backup-item" key={idx}>
                          <div className="backup-item-main">
                            <div className="backup-item-avatar">
                              <QQIcon size={22} color="white" />
                            </div>
                            <div className="backup-item-info">
                              <h3 className="backup-item-name">{QQ_NAME}</h3>
                              <span className="backup-item-number">群号：{group.number}</span>
                            </div>
                          </div>
                          <div className="backup-item-actions">
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => joinBackupQQGroup(group.groupUrl)}
                            >
                              <ExternalLinkIcon size={14} />
                              加入
                            </button>
                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={() => copyBackupQQ(group.number, idx)}
                            >
                              <CopyIcon size={14} />
                              {copiedBackupIdx === idx ? '已复制' : '复制'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="tips">
                      <p>💡 所有群密码通用，加入任意一个即可获取访问密码</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'password' && (
            <div className="panel tab-panel">
              <div className="panel-header pwd-panel">
                <div className="avatar lock">
                  <LockIcon size={40} color="white" />
                </div>
                <h2>密码访问</h2>
                <p className="panel-subtitle">请输入访问密码</p>
              </div>

              <div className="panel-body">
                <form onSubmit={handleVerify} className="pwd-form">
                  <input
                    type="password"
                    className="pwd-input"
                    placeholder="请输入密码"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    autoFocus
                  />
                  {error && <p className="error-msg">{error}</p>}
                  <button type="submit" className="btn btn-primary btn-block">
                    验证并进入
                  </button>
                </form>

                <div className="tips">
                  <p>🔑 没有密码？切换到 QQ群 Tab 获取</p>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="footer">
          <p>&copy; 2026 Picvi · 请通过正规渠道获取访问方式</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
