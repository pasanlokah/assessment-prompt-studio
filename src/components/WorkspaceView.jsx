import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Download,
  DraftingCompass,
  GitBranch,
  MapPin,
  MessagesSquare,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  CONTEXT_IDEAS,
  DESIGN_MODES,
  EXAMPLE_PRESETS,
  QUALITY_ENHANCERS,
  QUESTION_MIX_STRATEGIES,
  QUESTION_TYPES,
  QUESTION_TYPE_BUNDLES,
  normalizeQuestionTypes,
} from '../data/promptTemplates';
import {
  buildGenerationPrompt,
  buildReviewPrompt,
  computeFeasibleAllocation,
  validateState,
} from '../utils/promptBuilder';

const ICON_MAP = {
  Compass,
  MapPin,
  Clock,
  SearchCheck,
  DraftingCompass,
  GitBranch,
  MessagesSquare,
  ShieldAlert,
};

export default function WorkspaceView({ state, setState, onReset, onLoadPreset }) {
  const [modeFilter, setModeFilter] = useState('all');
  const [qtCategoryFilter, setQtCategoryFilter] = useState('all');
  const [openGroups, setOpenGroups] = useState({ g1: true, g2: true, g3: false });
  const [promptStage, setPromptStage] = useState('generate');
  const [copied, setCopied] = useState(false);

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateField = (key, value) => {
    setState((prev) => {
      if (key === 'layoutMode' && value === 'booklet') {
        return { ...prev, layoutMode: 'booklet', paperSize: 'A4', orientation: 'portrait' };
      }
      return { ...prev, [key]: value };
    });
  };

  const updateCognitive = (key, value) => {
    const num = value === '' ? '' : Math.max(0, Math.min(100, Number(value)));
    setState((prev) => ({
      ...prev,
      cognitive: { ...prev.cognitive, [key]: num },
    }));
  };

  const toggleIdea = (id) => {
    setState((prev) => {
      const exists = prev.selectedIdeas.includes(id);
      return {
        ...prev,
        selectedIdeas: exists
          ? prev.selectedIdeas.filter((x) => x !== id)
          : [...prev.selectedIdeas, id],
      };
    });
  };

  const toggleQuestionType = (qtName) => {
    setState((prev) => {
      const current = normalizeQuestionTypes(prev.questionTypes);
      const exists = current.includes(qtName);
      return {
        ...prev,
        questionTypes: exists ? current.filter((x) => x !== qtName) : [...current, qtName],
      };
    });
  };

  const applyQuestionBundle = (bundle) => {
    setState((prev) => ({
      ...prev,
      questionTypes: [...bundle.types],
      questionMixStrategy: bundle.mixStrategy,
      ...(bundle.enablePhonetic !== undefined
        ? {
            enhancers: {
              ...prev.enhancers,
              phoneticAndProperNoun: bundle.enablePhonetic,
            },
          }
        : {}),
    }));
  };

  const normalizedSelectedTypes = useMemo(
    () => normalizeQuestionTypes(state.questionTypes),
    [state.questionTypes]
  );

  const filteredQuestionTypes = useMemo(() => {
    if (qtCategoryFilter === 'all') return QUESTION_TYPES;
    return QUESTION_TYPES.filter((qt) => qt.category === qtCategoryFilter);
  }, [qtCategoryFilter]);

  const toggleEnhancer = (id) => {
    setState((prev) => ({
      ...prev,
      enhancers: { ...prev.enhancers, [id]: !prev.enhancers[id] },
    }));
  };

  const applySuggestedCognitive = () => {
    setState((prev) => ({
      ...prev,
      cognitive: { remember: 10, understand: 25, apply: 30, analyze: 25, evaluate: 10 },
    }));
  };

  const filteredModes = useMemo(() => {
    if (modeFilter === 'all') return DESIGN_MODES;
    return DESIGN_MODES.filter((m) => m.category === modeFilter);
  }, [modeFilter]);

  const validation = useMemo(() => validateState(state), [state]);
  const allocation = useMemo(
    () => computeFeasibleAllocation(state.totalScore, state.scoringRule),
    [state.totalScore, state.scoringRule]
  );

  const generated = useMemo(() => buildGenerationPrompt(state), [state]);
  const reviewPrompt = useMemo(() => buildReviewPrompt(state), [state]);

  const activePromptText = validation.valid
    ? promptStage === 'generate'
      ? generated.prompt
      : reviewPrompt
    : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activePromptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
      const el = document.getElementById('prompt-output-box');
      if (el) {
        el.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    }
  };

  const handleDownloadTxt = () => {
    const stageLabel = promptStage === 'generate' ? '階段一_試題生成Prompt' : '階段二_國小審題Prompt';
    const fileTitle = `${state.grade || '評量'}_${state.subject || '領域'}_${stageLabel}.txt`;
    const blob = new Blob([activePromptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileTitle;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <section className="workspace-banner">
        <div className="container">
          <div className="eyebrow">
            <Sparkles size={14} />
            ELEMENTARY TEACHER&apos;S PROMPT STUDIO
          </div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(1.55rem, 2.5vw, 2.1rem)', marginBottom: 8 }}>
            國小素養試題 Prompt 工作台
          </h1>
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            專為國小各領域教師打造：選擇設計模式與思考任務，填寫教材規格後，即可產生「試題生成」與「國小專業審題」雙階段指令。
          </p>
          <div className="workspace-steps-bar">
            <span className="ws-step-pill">
              <strong>1 · 選模式與靈感</strong> 決定故事架構與思考動作
            </span>
            <span className="ws-step-pill">
              <strong>2 · 填寫評量設定</strong> 教材、題型、配分與防呆規則
            </span>
            <span className="ws-step-pill">
              <strong>3 · 雙階段帶入 AI</strong> 先生成初稿，再貼審題指令體檢
            </span>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 48 }}>
        {/* 區塊一：試題設計模式 */}
        <section className="ws-section" aria-labelledby="mode-heading">
          <div className="ws-section-head">
            <div>
              <h2 id="mode-heading" className="ws-section-title">
                1. 先選試題設計模式 <span className="mini-tag">單選 · 決定整體故事架構</span>
              </h2>
            </div>
            <div className="filter-pills" role="group" aria-label="篩選設計模式">
              <button
                type="button"
                className={`filter-pill ${modeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setModeFilter('all')}
              >
                全部（{DESIGN_MODES.length}）
              </button>
              <button
                type="button"
                className={`filter-pill ${modeFilter === 'universal' ? 'active' : ''}`}
                onClick={() => setModeFilter('universal')}
              >
                全科通用新架構（5）
              </button>
              <button
                type="button"
                className={`filter-pill ${modeFilter === 'classic' ? 'active' : ''}`}
                onClick={() => setModeFilter('classic')}
              >
                經典模式（3）
              </button>
            </div>
          </div>

          <div className="modes-grid">
            {filteredModes.map((mode) => {
              const IconComp = ICON_MAP[mode.icon] || Compass;
              const isSelected = state.designMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  className={`choice-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => updateField('designMode', mode.id)}
                >
                  <div className="choice-card-top">
                    <span className="choice-card-title">
                      <IconComp size={16} style={{ color: 'var(--accent)' }} />
                      {mode.name}
                    </span>
                    <span className="mini-tag">{mode.badge}</span>
                  </div>
                  <div className="choice-card-desc">{mode.summary}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 區塊二：先找情境靈感 */}
        <section className="ws-section" aria-labelledby="idea-heading">
          <div className="ws-section-head">
            <h2 id="idea-heading" className="ws-section-title">
              2. 先找情境靈感 <span className="mini-tag">可複選 · 建議選 1～3 項，跨領域通用</span>
            </h2>
            <span style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              已選 {state.selectedIdeas.length} 項
            </span>
          </div>

          {state.selectedIdeas.length > 3 && (
            <div className="alert-box warn" style={{ marginBottom: 12 }}>
              提醒：您目前已勾選 {state.selectedIdeas.length} 項情境靈感。實務上建議聚焦{' '}
              <strong>1～3 項</strong>，能讓 AI 產出的題組結構更集中、閱讀負擔更穩定。
            </div>
          )}

          <div className="ideas-grid">
            {CONTEXT_IDEAS.map((idea) => {
              const isSelected = state.selectedIdeas.includes(idea.id);
              return (
                <button
                  key={idea.id}
                  type="button"
                  className={`choice-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => toggleIdea(idea.id)}
                >
                  <div className="choice-card-top">
                    <span className="choice-card-title">{idea.name}</span>
                    <span className="mini-tag">{idea.tag}</span>
                  </div>
                  <div className="choice-card-desc">{idea.summary}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 主工作區：左填表 + 右預覽 */}
        <div className="studio-grid">
          {/* 左欄：設定表單 */}
          <div className="panel-card">
            <div className="panel-header">
              <div>
                <h2 className="panel-title">設定這份評量</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  設定會自動暫存於本機瀏覽器
                </div>
              </div>

              <div className="toolbar-row">
                <select
                  aria-label="載入教學範例預設"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) {
                      onLoadPreset(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  style={{
                    padding: '6px 10px',
                    borderRadius: 8,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    fontSize: '0.82rem',
                  }}
                >
                  <option value="" disabled>
                    載入完整範例…
                  </option>
                  {Object.entries(EXAMPLE_PRESETS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn-secondary btn-sm" onClick={onReset}>
                  <RotateCcw size={14} />
                  清空設定
                </button>
              </div>
            </div>

            {/* 群組 1：教材與學生 */}
            <div className="accordion-group">
              <button type="button" className="accordion-trigger" onClick={() => toggleGroup('g1')}>
                <span>
                  群組 1：教材與學生 <span className="sub">學校、年級與評量範圍</span>
                </span>
                {openGroups.g1 ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
              {openGroups.g1 && (
                <div className="accordion-body">
                  <div className="form-grid-3">
                    <div className="field">
                      <label htmlFor="schoolName">學校名稱</label>
                      <input
                        id="schoolName"
                        type="text"
                        placeholder="例如：宜蘭縣凱旋國小"
                        value={state.schoolName}
                        onChange={(e) => updateField('schoolName', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="academicYear">學年度</label>
                      <input
                        id="academicYear"
                        type="text"
                        placeholder="例如：115學年度"
                        value={state.academicYear}
                        onChange={(e) => updateField('academicYear', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="examName">評量名稱</label>
                      <input
                        id="examName"
                        type="text"
                        placeholder="例如：第一學期期末評量"
                        value={state.examName}
                        onChange={(e) => updateField('examName', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field">
                      <label htmlFor="grade">
                        年級 <span className="req">*</span>
                      </label>
                      <input
                        id="grade"
                        type="text"
                        list="grade-list"
                        placeholder="例如：五年級"
                        value={state.grade}
                        onChange={(e) => updateField('grade', e.target.value)}
                      />
                      <datalist id="grade-list">
                        <option value="一年級" />
                        <option value="二年級" />
                        <option value="三年級" />
                        <option value="四年級" />
                        <option value="五年級" />
                        <option value="六年級" />
                      </datalist>
                    </div>
                    <div className="field">
                      <label htmlFor="subject">
                        國小領域／科目 <span className="req">*</span>
                      </label>
                      <input
                        id="subject"
                        type="text"
                        list="subject-list"
                        placeholder="例如：社會領域"
                        value={state.subject}
                        onChange={(e) => updateField('subject', e.target.value)}
                      />
                      <datalist id="subject-list">
                        <option value="國語文" />
                        <option value="英語文" />
                        <option value="數學" />
                        <option value="社會領域" />
                        <option value="自然科學" />
                        <option value="生活課程" />
                        <option value="本土語文" />
                        <option value="綜合活動" />
                        <option value="健康與體育" />
                      </datalist>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field">
                      <label htmlFor="publisher">
                        教材版本 <span className="req">*</span>
                      </label>
                      <input
                        id="publisher"
                        type="text"
                        placeholder="例如：翰林版 / 南一版 / 康軒版"
                        value={state.publisher}
                        onChange={(e) => updateField('publisher', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="scope">
                        單元／評量範圍 <span className="req">*</span>
                      </label>
                      <input
                        id="scope"
                        type="text"
                        placeholder="例如：第三、四單元"
                        value={state.scope}
                        onChange={(e) => updateField('scope', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="taughtContent">學生已學內容（補充說明）</label>
                    <textarea
                      id="taughtContent"
                      rows={2}
                      placeholder="依上傳教材為準，或補充已教頁碼、地方文化脈絡與教學重點"
                      value={state.taughtContent}
                      onChange={(e) => updateField('taughtContent', e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 群組 2：命題與情境 */}
            <div className="accordion-group">
              <button type="button" className="accordion-trigger" onClick={() => toggleGroup('g2')}>
                <span>
                  群組 2：命題、題型與防呆規則 <span className="sub">配分、多元題型與校內檢核把關</span>
                </span>
                {openGroups.g2 ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
              {openGroups.g2 && (
                <div className="accordion-body">
                  <div className="form-grid-3">
                    <div className="field">
                      <label htmlFor="durationMinutes">
                        作答時間（分鐘） <span className="req">*</span>
                      </label>
                      <input
                        id="durationMinutes"
                        type="number"
                        min={10}
                        max={180}
                        value={state.durationMinutes}
                        onChange={(e) => updateField('durationMinutes', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="totalScore">
                        總分 <span className="req">*</span>
                      </label>
                      <input
                        id="totalScore"
                        type="number"
                        min={10}
                        max={200}
                        value={state.totalScore}
                        onChange={(e) => updateField('totalScore', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="stationCount">
                        題組／站數 <span className="req">*</span>
                      </label>
                      <input
                        id="stationCount"
                        type="number"
                        min={1}
                        max={12}
                        value={state.stationCount}
                        onChange={(e) => updateField('stationCount', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field">
                      <label htmlFor="scoringRule">每題配分</label>
                      <select
                        id="scoringRule"
                        value={state.scoringRule}
                        onChange={(e) => updateField('scoringRule', e.target.value)}
                      >
                        <option value="2or3">每題 2 分或 3 分</option>
                        <option value="2only">每題 2 分</option>
                        <option value="3only">每題 3 分</option>
                        <option value="custom">自訂配分規則</option>
                      </select>
                    </div>

                    {state.scoringRule === 'custom' && (
                      <div className="field">
                        <label htmlFor="customScoringRule">
                          自訂配分規則 <span className="req">*</span>
                        </label>
                        <input
                          id="customScoringRule"
                          type="text"
                          placeholder="例如：選擇題每題2分，簡答題每題5分"
                          value={state.customScoringRule}
                          onChange={(e) => updateField('customScoringRule', e.target.value)}
                        />
                      </div>
                    )}
                  </div>

                  {allocation && (
                    <div className={`alert-box ${allocation.valid ? 'success' : 'danger'}`}>
                      <strong>可行配分參考：</strong>
                      {allocation.message}
                    </div>
                  )}

                  <div className="field">
                    <div className="qt-header-row">
                      <label>
                        題型配置（共 {QUESTION_TYPES.length} 種 · 已選 {normalizedSelectedTypes.length} 項）
                        <span className="req">*</span>
                      </label>
                      <div className="filter-pills" role="group" aria-label="篩選題型分類">
                        {[
                          ['all', `全部 (${QUESTION_TYPES.length})`],
                          ['客觀辨析', '客觀辨析'],
                          ['對應填空', '對應填空'],
                          ['圖表實作', '圖表實作'],
                          ['推理表達', '推理表達'],
                        ].map(([catKey, catLabel]) => (
                          <button
                            key={catKey}
                            type="button"
                            className={`filter-pill ${qtCategoryFilter === catKey ? 'active' : ''}`}
                            onClick={() => setQtCategoryFilter(catKey)}
                          >
                            {catLabel}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bundle-bar">
                      <span className="bundle-label">一鍵領域組合包：</span>
                      <div className="bundle-pills">
                        {QUESTION_TYPE_BUNDLES.map((bundle) => {
                          const isSameSet =
                            bundle.types.length === normalizedSelectedTypes.length &&
                            bundle.types.every((t) => normalizedSelectedTypes.includes(t));
                          return (
                            <button
                              key={bundle.id}
                              type="button"
                              title={bundle.desc}
                              className={`bundle-pill ${isSameSet ? 'active' : ''}`}
                              onClick={() => applyQuestionBundle(bundle)}
                            >
                              {bundle.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="qt-grid">
                      {filteredQuestionTypes.map((qt) => {
                        const checked = normalizedSelectedTypes.includes(qt.name);
                        return (
                          <label key={qt.id} className={`qt-card ${checked ? 'checked' : ''}`}>
                            <div className="qt-card-top">
                              <span className="qt-card-name">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleQuestionType(qt.name)}
                                  style={{ accentColor: 'var(--accent)' }}
                                />
                                <span>{qt.name}</span>
                              </span>
                              <span className="mini-tag">{qt.category}</span>
                            </div>
                            <div className="qt-card-desc">{qt.desc}</div>
                          </label>
                        );
                      })}
                    </div>

                    {normalizedSelectedTypes.length === 1 && (
                      <div className="alert-box warn" style={{ marginTop: 6 }}>
                        提示：目前僅選取 1 種題型（{normalizedSelectedTypes[0]}）。若為國小定期評量，校內審題通常建議搭配 <strong>2～4 種以上多元題型</strong>（如配合、填圖或簡答思辨）。
                      </div>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="questionMixStrategy">題型配比保護（防止單選題佔比過高）</label>
                    <select
                      id="questionMixStrategy"
                      value={state.questionMixStrategy || 'balanced'}
                      onChange={(e) => updateField('questionMixStrategy', e.target.value)}
                    >
                      {QUESTION_MIX_STRATEGIES.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="overallContext">整體情境與共同任務（補充說明）</label>
                    <textarea
                      id="overallContext"
                      rows={2}
                      placeholder="例如：讓學生依資料完成一項共同任務。若已選上方情境靈感，此欄可補充特定場景或保留空白。"
                      value={state.overallContext}
                      onChange={(e) => updateField('overallContext', e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="studentNeeds">其他需求／學生特性</label>
                    <textarea
                      id="studentNeeds"
                      rows={2}
                      placeholder="例如：閱讀能力較弱請精簡短文並加段落編號；史前文化使用黑白手繪地層圖。"
                      value={state.studentNeeds}
                      onChange={(e) => updateField('studentNeeds', e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label>國小素養與校內試題檢核加強模組（建議保持勾選）</label>
                    <div className="enhancer-list">
                      {QUALITY_ENHANCERS.map((enh) => (
                        <label key={enh.id} className="enhancer-item">
                          <input
                            type="checkbox"
                            checked={Boolean(state.enhancers[enh.id])}
                            onChange={() => toggleEnhancer(enh.id)}
                            style={{ accentColor: 'var(--accent)' }}
                          />
                          <div>
                            <div className="enhancer-title">{enh.label}</div>
                            <div className="enhancer-desc">{enh.desc}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 群組 3：認知層次與版面 */}
            <div className="accordion-group">
              <button type="button" className="accordion-trigger" onClick={() => toggleGroup('g3')}>
                <span>
                  群組 3：認知層次與版面規格 <span className="sub">Bloom 占比、紙張與字級</span>
                </span>
                {openGroups.g3 ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
              {openGroups.g3 && (
                <div className="accordion-body">
                  <div className="panel-header" style={{ marginBottom: 4 }}>
                    <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                      認知層次分數占比（合計須 100%）
                    </label>
                    <button type="button" className="btn-secondary btn-sm" onClick={applySuggestedCognitive}>
                      套用建議比例（10/25/30/25/10）
                    </button>
                  </div>

                  <div className="cog-grid">
                    {[
                      ['remember', '記憶 %'],
                      ['understand', '理解 %'],
                      ['apply', '應用 %'],
                      ['analyze', '分析 %'],
                      ['evaluate', '評鑑 %'],
                    ].map(([k, label]) => (
                      <div key={k} className="field">
                        <label htmlFor={`cog-${k}`}>{label}</label>
                        <input
                          id={`cog-${k}`}
                          type="number"
                          min={0}
                          max={100}
                          value={state.cognitive[k]}
                          onChange={(e) => updateCognitive(k, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>

                  <div className={`alert-box ${validation.cogSum === 100 ? 'success' : 'danger'}`}>
                    {validation.cogSum === 100
                      ? '目前合計 100% · 配置完成'
                      : `目前合計 ${validation.cogSum}% · 請調整為 100%`}
                  </div>

                  <label className="enhancer-item">
                    <input
                      type="checkbox"
                      checked={state.allowCognitiveFlex}
                      onChange={(e) => updateField('allowCognitiveFlex', e.target.checked)}
                      style={{ accentColor: 'var(--accent)' }}
                    />
                    <div>
                      <div className="enhancer-title">允許實際配分 ±5% 彈性（防認知灌水）</div>
                      <div className="enhancer-desc">
                        避免 AI 為了湊 0% 誤差而把「短文找答案」硬標成應用／分析／評鑑
                      </div>
                    </div>
                  </label>

                  <div className="form-grid-3">
                    <div className="field">
                      <label htmlFor="layoutMode">版面模式</label>
                      <select
                        id="layoutMode"
                        value={state.layoutMode}
                        onChange={(e) => updateField('layoutMode', e.target.value)}
                      >
                        <option value="single">一般單頁</option>
                        <option value="booklet">書頁式（A4）</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="paperSize">紙張尺寸</label>
                      <select
                        id="paperSize"
                        value={state.layoutMode === 'booklet' ? 'A4' : state.paperSize}
                        disabled={state.layoutMode === 'booklet'}
                        onChange={(e) => updateField('paperSize', e.target.value)}
                      >
                        <option value="A3">A3</option>
                        <option value="A4">A4</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="orientation">方向</label>
                      <select
                        id="orientation"
                        value={state.layoutMode === 'booklet' ? 'portrait' : state.orientation}
                        disabled={state.layoutMode === 'booklet'}
                        onChange={(e) => updateField('orientation', e.target.value)}
                      >
                        <option value="portrait">直式</option>
                        <option value="landscape">橫式</option>
                      </select>
                    </div>
                  </div>

                  {state.layoutMode === 'booklet' && (
                    <div className="alert-box warn">
                      已套用 A4 直式書頁式；Prompt 將要求鏡像頁邊界、預留左側裝訂空間與正確頁尾。
                    </div>
                  )}

                  <div className="form-grid-3">
                    <div className="field">
                      <label htmlFor="bodyFontSize">內文字級</label>
                      <select
                        id="bodyFontSize"
                        value={state.bodyFontSize}
                        onChange={(e) => updateField('bodyFontSize', e.target.value)}
                      >
                        <option value="12">12 號字</option>
                        <option value="14">14 號字</option>
                        <option value="16">16 號字</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="titleFontSize">標題字級</label>
                      <select
                        id="titleFontSize"
                        value={state.titleFontSize}
                        onChange={(e) => updateField('titleFontSize', e.target.value)}
                      >
                        <option value="16">16 號字</option>
                        <option value="18">18 號字</option>
                        <option value="20">20 號字</option>
                        <option value="22">22 號字</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="printColor">印製方式</label>
                      <select
                        id="printColor"
                        value={state.printColor}
                        onChange={(e) => updateField('printColor', e.target.value)}
                      >
                        <option value="bw">黑白印刷</option>
                        <option value="color">彩色印刷</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field">
                      <label htmlFor="fontFamily">字體</label>
                      <input
                        id="fontFamily"
                        type="text"
                        value={state.fontFamily}
                        onChange={(e) => updateField('fontFamily', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="headerFields">卷首欄位</label>
                      <input
                        id="headerFields"
                        type="text"
                        value={state.headerFields}
                        onChange={(e) => updateField('headerFields', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!validation.valid && (
              <div className="alert-box danger" role="alert">
                <strong>尚未完成必要設定（請修正以下項目後再複製）：</strong>
                <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>
                  {validation.errors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 右欄：雙階段 Prompt 輸出區 */}
          <div className="panel-card sticky-output">
            <div className="panel-header">
              <div>
                <h2 className="panel-title">你的完整命題指令</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  支援階段一生成初稿 → 階段二國小專業二次審題
                </div>
              </div>
              <div className="toolbar-row">
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  disabled={!validation.valid}
                  onClick={handleDownloadTxt}
                >
                  <Download size={14} />
                  下載 TXT
                </button>
                <button
                  type="button"
                  className="btn-primary btn-sm"
                  disabled={!validation.valid}
                  onClick={handleCopy}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? '已複製！' : '複製指令'}
                </button>
              </div>
            </div>

            <div className="stage-tabs" role="tablist" aria-label="雙階段 Prompt 切換">
              <button
                type="button"
                role="tab"
                aria-selected={promptStage === 'generate'}
                className={`stage-tab ${promptStage === 'generate' ? 'active' : ''}`}
                onClick={() => setPromptStage('generate')}
              >
                <div className="stage-tab-title">階段一｜生成試卷 Prompt</div>
                <div className="stage-tab-sub">貼上 AI 並附上課本 PDF，產出全卷</div>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={promptStage === 'review'}
                className={`stage-tab ${promptStage === 'review' ? 'active' : ''}`}
                onClick={() => setPromptStage('review')}
              >
                <div className="stage-tab-title">階段二｜國小審題把關 Prompt</div>
                <div className="stage-tab-sub">專抓極端誘答、圖表照抄與校內檢核細節</div>
              </button>
            </div>

            <div className="stats-bar">
              <span className="stat-chip">{activePromptText.length.toLocaleString()} 字元</span>
              {promptStage === 'generate' && validation.valid && (
                <>
                  <span className="stat-chip">生效規範約 {generated.ruleCount} 項</span>
                  <span className="stat-chip">
                    {state.allowCognitiveFlex ? '認知配比 ±5% 彈性' : '認知嚴格對齊'}
                  </span>
                </>
              )}
              <span
                className="stat-chip"
                style={{
                  color: validation.valid ? 'var(--success)' : 'var(--warn)',
                  borderColor: validation.valid ? 'var(--success-border)' : 'var(--warn-border)',
                }}
              >
                {validation.valid ? '設定完整可直接使用' : '已清空／等待填寫必填欄位'}
              </span>
            </div>

            {!validation.valid ? (
              <div className="alert-box warn" style={{ marginBottom: 12 }}>
                <AlertTriangle size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                目前指令區已清空。請先於左側選擇「試題設計模式」「情境靈感」與補齊 {validation.errors.length} 項必填設定（或點擊「載入完整範例」），完成後將即時產生完整 Prompt。
              </div>
            ) : null}

            <textarea
              id="prompt-output-box"
              className="prompt-textarea"
              readOnly
              value={activePromptText}
              placeholder="目前尚未產生指令。請先於左側完成必填設定，或點擊「載入完整範例」立即體驗。"
              aria-label="產生的完整 Prompt 內容"
            />

            <div
              style={{
                marginTop: 12,
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
              }}
            >
              <strong>下一步提示：</strong>
              {promptStage === 'generate'
                ? '複製上方指令並貼進 AI 對話框，記得「同時上傳課本 PDF（及參考格式）」。初稿出來後，建議切換到「階段二｜國小審題把關 Prompt」再跑一次檢查！'
                : '將第一輪 AI 生成的試卷全文貼在下方，一起送出給 AI，即可完成去極端選項、防圖表照抄、多元題型檢核與認知標籤校對。'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
