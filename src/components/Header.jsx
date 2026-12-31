import { BookOpen, Layers, Moon, Sun, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/promptTemplates';

const PALETTES = [
  { id: 'teal', label: '山海青黛' },
  { id: 'amber', label: '溫潤紙墨' },
  { id: 'forest', label: '森林松綠' },
];

export default function Header({ activeView, onNavigate, theme, onToggleTheme, palette, onChangePalette }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button type="button" className="brand-btn" onClick={() => onNavigate('home')}>
          <div className="brand-mark" aria-hidden="true">
            <Sparkles size={20} />
          </div>
          <div>
            <div className="brand-title">{SITE_CONFIG.brandTitle}</div>
            <div className="brand-subtitle">{SITE_CONFIG.brandSubtitle}</div>
          </div>
        </button>

        <div className="header-controls">
          <nav className="nav-tabs" aria-label="主要導覽">
            <button
              type="button"
              className={`nav-tab ${activeView === 'home' ? 'active' : ''}`}
              onClick={() => onNavigate('home')}
            >
              <BookOpen size={15} />
              操作引導與理論
            </button>
            <button
              type="button"
              className={`nav-tab ${activeView === 'workspace' ? 'active' : ''}`}
              onClick={() => onNavigate('workspace')}
            >
              <Layers size={15} />
              Prompt 工作台
            </button>
          </nav>

          <div className="theme-controls">
            <div className="palette-dots" role="group" aria-label="色系主題切換">
              {PALETTES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-p={p.id}
                  title={`色系：${p.label}`}
                  aria-label={`切換至${p.label}色系`}
                  className={`palette-dot ${palette === p.id ? 'active' : ''}`}
                  onClick={() => onChangePalette(p.id)}
                />
              ))}
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? '切換至深色模式' : '切換至淺色模式'}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              <span>{theme === 'light' ? '深色' : '淺色'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
