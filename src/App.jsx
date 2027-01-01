import { useEffect, useState } from 'react';
import Header from './components/Header';
import HomeGuideView from './components/HomeGuideView';
import WorkspaceView from './components/WorkspaceView';
import Footer from './components/Footer';
import { EXAMPLE_PRESETS, INITIAL_EMPTY_STATE, normalizeQuestionTypes } from './data/promptTemplates';

const STORAGE_STATE_KEY = 'idea_bank_studio_state_v2';
const STORAGE_THEME_KEY = 'idea_bank_studio_theme_v1';
const STORAGE_PALETTE_KEY = 'idea_bank_studio_palette_v1';

function getViewFromHash() {
  const h = window.location.hash.replace('#', '').toLowerCase();
  if (h === 'workspace') return 'workspace';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState(getViewFromHash);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [palette, setPalette] = useState(() => {
    const saved = localStorage.getItem(STORAGE_PALETTE_KEY);
    return ['teal', 'amber', 'forest'].includes(saved) ? saved : 'teal';
  });

  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...INITIAL_EMPTY_STATE,
          ...parsed,
          questionTypes: normalizeQuestionTypes(parsed.questionTypes ?? INITIAL_EMPTY_STATE.questionTypes),
          enhancers: { ...INITIAL_EMPTY_STATE.enhancers, ...(parsed.enhancers || {}) },
        };
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_EMPTY_STATE;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    localStorage.setItem(STORAGE_PALETTE_KEY, palette);
  }, [palette]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    const onHash = () => setActiveView(getViewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (view) => {
    setActiveView(view);
    window.location.hash = view === 'workspace' ? '#workspace' : '#tutorial';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadPreset = (presetKey) => {
    const preset = EXAMPLE_PRESETS[presetKey];
    if (!preset) return;
    const { label, ...rest } = preset;
    setState({ ...INITIAL_EMPTY_STATE, ...rest });
  };

  const handleReset = () => {
    setState(INITIAL_EMPTY_STATE);
  };

  return (
    <div className="app-shell">
      <Header
        activeView={activeView}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        palette={palette}
        onChangePalette={setPalette}
      />

      <main style={{ flex: 1 }}>
        {activeView === 'home' ? (
          <HomeGuideView
            onStartWorkspace={() => navigate('workspace')}
            onLoadPresetAndGo={(key) => {
              handleLoadPreset(key);
              navigate('workspace');
            }}
          />
        ) : (
          <WorkspaceView
            state={state}
            setState={setState}
            onReset={handleReset}
            onLoadPreset={handleLoadPreset}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
