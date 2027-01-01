import { ArrowRight, CheckCircle2, Compass, FileCheck2, Layers, ShieldCheck, Sparkles } from 'lucide-react';

export default function HomeGuideView({ onStartWorkspace, onLoadPresetAndGo }) {
  return (
    <div>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <div className="eyebrow">
              <Sparkles size={14} />
              12 年國教國小素養導向 × 校內審題檢核架構
            </div>
            <h1 className="hero-title">
              先對齊國小教材與思考任務，
              <br />
              再讓 AI 寫出貼近孩子的素養評量。
            </h1>
            <p className="hero-lead">
              專為國小各領域教師設計的「雙階段 Prompt 工作台」。透過 8 種全領域通用設計模式、12
              項跨科情境靈感、12 種國小多元題型、認知防灌水紅線與「專業二次審題指令」，讓一份課本 PDF 變成貼近孩子閱讀程度、有脈絡、有鑑別度的定期評量。
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-primary" onClick={onStartWorkspace}>
                <span>進入 Prompt 工作台</span>
                <ArrowRight size={17} />
              </button>
              <button type="button" className="btn-secondary" onClick={() => onLoadPresetAndGo('social')}>
                <span>帶入「五年級社會」範例體驗</span>
              </button>
            </div>
          </div>

          <div className="guide-card">
            <div className="guide-card-header">
              <strong>雙階段國小命題協作流程</strong>
              <span className="mini-tag">防偷懶最佳實踐</span>
            </div>
            <div className="workflow-mini-list">
              <div className="workflow-mini-item">
                <div className="step-badge">1</div>
                <div>
                  <strong>工作台編譯完整設定</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    選定通用設計模式與 1～3 個情境靈感，填寫年級、國小領域、多元題型配比與無障礙版面規格。
                  </div>
                </div>
              </div>
              <div className="workflow-mini-item">
                <div className="step-badge">2</div>
                <div>
                  <strong>階段一：帶教材生成試卷初稿</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    複製「階段一 Prompt」貼入 AI 對話框，並一併上傳國小課本 PDF，產出試卷、解析與雙向細目表。
                  </div>
                </div>
              </div>
              <div className="workflow-mini-item">
                <div className="step-badge">3</div>
                <div>
                  <strong>階段二：貼上國小審題把關 Prompt</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    切至右側「階段二」分頁複製審題指令，專抓極端送分選項、照抄圖表、例題缺漏與灌水標籤。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <h2 className="section-heading">三步驟完成一份高品質國小素養評量</h2>
          <p className="section-sub">無需背誦複雜指令語法，所有設定都會自動儲存在您的瀏覽器中。</p>

          <div className="steps-3-grid">
            <div className="info-card">
              <Compass size={24} style={{ color: 'var(--accent)' }} />
              <h3>Step 1｜選模式與情境靈感</h3>
              <p>
                先決定整份試卷的敘事外殼（如「迷思偵探社」「企劃設計師」「因果追蹤師」），再複選 1～3
                項跨領域思考動作（如「圖表與數據解讀」「條件變化推論」）。
              </p>
            </div>
            <div className="info-card">
              <Layers size={24} style={{ color: 'var(--accent)' }} />
              <h3>Step 2｜填寫規格與防呆檢查</h3>
              <p>
                輸入國小教材範圍、作答時間、總分與 12 種跨科多元題型（亦可一鍵套用國小國英數自社及低年級組合包），系統即時試算配分配置，並開啟「防單選獨大」「例題示範」與「迷思誘答」規則。
              </p>
            </div>
            <div className="info-card">
              <FileCheck2 size={24} style={{ color: 'var(--accent)' }} />
              <h3>Step 3｜雙階段交付與審核</h3>
              <p>
                先貼入階段一 Prompt 連同課本 PDF 生成完整試卷；再用階段二「國小審題把關
                Prompt」做獨立體檢，解決單輪長輸出常見的選項偷懶、漏例題與排版斷字問題。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-heading">背後的評量理論與品質保證機制</h2>
          <p className="section-sub">融合十二年國教國小領域課綱精神、現場試題檢核指標與大型素養評量命題實證。</p>

          <div className="theory-grid">
            <div className="info-card">
              <CheckCircle2 size={20} style={{ color: 'var(--accent)' }} />
              <h3>教材有依據（UbD / CBCI）</h3>
              <p>先進行教材核心概念關係與迷思分析，目標對齊國小學習表現，嚴禁編造課綱代碼與未核實史實。</p>
            </div>
            <div className="info-card">
              <CheckCircle2 size={20} style={{ color: 'var(--accent)' }} />
              <h3>情境有作用（真素養）</h3>
              <p>明確規定「刪除情境後仍能靠背誦作答即須重寫」，並禁止圖表直接印出方位或結論字眼供照抄。</p>
            </div>
            <div className="info-card">
              <CheckCircle2 size={20} style={{ color: 'var(--accent)' }} />
              <h3>迷思級誘答與認知紅線</h3>
              <p>明訂禁用反諷極端選項，強制干擾項反映國小學生真實迷思；文本字面查找一律歸理解，不硬湊 0% 灌水。</p>
            </div>
            <div className="info-card">
              <ShieldCheck size={20} style={{ color: 'var(--accent)' }} />
              <h3>UDL 無障礙與年段適配</h3>
              <p>支援 14～16 號易讀字級、低中年級注音與人物私名號開關、黑白線條圖紋及否定詞雙底線提醒。</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
