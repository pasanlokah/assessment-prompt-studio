export const SITE_CONFIG = {
  brandTitle: '素養評量 Prompt Studio',
  brandSubtitle: '給現場教師的跨領域命題與審題工作台',
  footerOrg: '十二年國教素養評量工作坊 · 跨領域命題提案庫（支援靜態部署）',
};

export const DESIGN_MODES = [
  {
    id: 'scenario-quest',
    name: '情境闖關',
    badge: '經典架構',
    category: 'classic',
    icon: 'Compass',
    summary: '用共同任務串聯關卡，逐步讀資料、解問題。',
    promptRule:
      '以一項共同任務串聯各關，讓學生逐步判讀資料、比較線索、解決問題；前後關卡具有脈絡，但各題仍能獨立作答，不因前題答錯而連帶失分。',
  },
  {
    id: 'hometown-squad',
    name: '家鄉調查小隊',
    badge: '經典架構',
    category: 'classic',
    icon: 'MapPin',
    summary: '從生活與地方出發，調查、比較並做出判斷。',
    promptRule:
      '以小隊調查生活或家鄉議題為架構，依教材選擇合適的觀察、訪談或資料比較任務。地方人物、數據與紀錄須有來源；虛構內容標示模擬，不把所有單元硬套成地方史。',
  },
  {
    id: 'time-explorer',
    name: '時空冒險家',
    badge: '經典架構',
    category: 'classic',
    icon: 'Clock',
    summary: '穿梭不同時間情境，比較變化、找出關係。',
    promptRule:
      '以穿梭不同時間情境為架構，依教材比較先後、延續、改變或條件差異。分清真實史實、虛構穿越故事及未來模擬；不可編造事實或要求未教內容，不適合跨時比較的內容改以合理的時間任務銜接。',
  },
  {
    id: 'myth-detective',
    name: '迷思偵探社',
    badge: '全科通用',
    category: 'universal',
    icon: 'SearchCheck',
    summary: '比對錯誤說法與真實資料，找出破綻並說明依據。',
    promptRule:
      '以『查核錯誤說法與迷思』為架構，每站設計一則符合本次教材範圍的常見誤解、錯誤筆記或片面宣稱，搭配可供查證的資料（數據、圖示、對話或文本），讓學生運用課本概念找出不合理之處並判斷正確解釋。錯誤說法須貼近學生真實迷思，不可設計一眼即知的荒謬錯句；若部分單元不適合以迷思呈現，改為『核對兩份資料的差異與正確性』，前後站有脈絡但各題獨立作答。',
  },
  {
    id: 'project-designer',
    name: '企劃設計師',
    badge: '全科通用',
    category: 'universal',
    icon: 'DraftingCompass',
    summary: '在有限資源與規則條件下，運用所學做出配置與選擇。',
    promptRule:
      '以『完成一項貼近學生生活的設計、規劃或挑選任務』為架構，依本次教材與年級設定真實合理的需求目標，各站逐步提供規則、資源或環境條件限制，讓學生運用所學進行判斷、計算、分類或選擇最適方案。必須僅依所選題型評量，不因設計情境而強迫加入未選取的簡答或實作題；虛構企劃數據須標示模擬資料，並確保各題可獨立作答。',
  },
  {
    id: 'causal-tracker',
    name: '因果追蹤師',
    badge: '全科通用',
    category: 'universal',
    icon: 'GitBranch',
    summary: '順著現象或事物的脈絡，一步步追出起因、變化與影響。',
    promptRule:
      '以『追蹤單一現象、事物或問題的發展脈絡』為架構，從教材核心概念出發，設計一條貫穿各站的關聯線（如來源→運作過程→產生影響，或條件改變→結果變化），引導學生從各站資料中找出因果關係與關聯性。須嚴格依據本次上傳教材的科學、數理、語文或人文原理推論，不可編造未教內容，並維持各題獨立作答、不連帶失分。',
  },
  {
    id: 'dual-perspective',
    name: '雙視角對話站',
    badge: '全科通用',
    category: 'universal',
    icon: 'MessagesSquare',
    summary: '讀懂不同立場或兩種做法的理由，進行比較與判斷。',
    promptRule:
      '以『並陳兩種不同觀點、方法或條件結果』為架構，每站設計兩方合理但有差異的陳述、策略或觀察紀錄，引導學生先釐清雙方各自的依據，再運用教材知識比較異同、判斷適用情境或提出合理回應。雙方陳述皆須具備合理性，避免將其中一方寫成明顯反派或極端錯誤；若教材屬事實型知識而不適合立場對話，改以『比較兩種不同方法／條件下的表現差異』。',
  },
  {
    id: 'crisis-commander',
    name: '危機應變官',
    badge: '全科通用',
    category: 'universal',
    icon: 'ShieldAlert',
    summary: '面對情境中的突發變化，依新線索與所學調整應對決定。',
    promptRule:
      '以『條件變動下的問題判斷與應變』為架構，設定一個合理的生活或學習突發狀況，各站依序加入新的限制條件或異常線索，讓學生運用教材原理判斷原因、評估風險或調整做法。突發狀況與數據須符合現實邏輯與年級理解程度，並標示為情境設定；確保所有問題皆能根據當站提供的資料與課本知識獨立作答。',
  },
];

export const CONTEXT_IDEAS = [
  {
    id: 'life-problem',
    name: '生活問題解決',
    tag: '實踐應用',
    summary: '發現問題、運用所學，找出可行做法',
    promptText:
      '生活問題解決：以一個與單元概念有關的日常問題串聯題組，讓學生逐步辨認問題、判讀資料、運用所學，判斷可行的解決做法。',
  },
  {
    id: 'clue-investigation',
    name: '線索調查任務',
    tag: '證據推理',
    summary: '蒐集線索、交叉比對，形成合理解釋',
    promptText:
      '線索調查任務：以蒐集並交叉比對多筆資料線索為核心，引導學生排除無關資訊，根據證據形成最合理的解釋。',
  },
  {
    id: 'compare-choice',
    name: '比較與選擇',
    tag: '決策評估',
    summary: '依條件比較選項，做出有依據的決定',
    promptText:
      '比較與選擇：設計多組待選方案與明確評選條件，讓學生對照條件限制比較優缺點，做出有資料依據的選擇。',
  },
  {
    id: 'role-dialogue',
    name: '角色觀點對話',
    tag: '同理溝通',
    summary: '理解不同需求，判斷合適的回應',
    promptText:
      '角色觀點對話：透過不同年齡、身分或處境角色的對話，引導學生理解各方需求與立場差異，判斷最恰當的回應方式。',
  },
  {
    id: 'plan-action',
    name: '規劃與行動',
    tag: '系統執行',
    summary: '掌握目標與限制，安排步驟與資源',
    promptText:
      '規劃與行動：設定目標、時間與資源限制，請學生檢核步驟先後、資源配置是否合理，並修正規劃中的疏漏。',
  },
  {
    id: 'organize-share',
    name: '成果整理與分享',
    tag: '表達統整',
    summary: '整理資料、檢查說法，完成分享任務',
    promptText:
      '成果整理與分享：以整理筆記、展板或發表摘要為任務，讓學生檢查歸納是否完整正確，選出最貼近資料的呈現方式。',
  },
  {
    id: 'chart-decoding',
    name: '圖表與數據解讀',
    tag: '會考核心',
    summary: '從表格、地圖或統計圖中找出趨勢、差異或異常線索',
    promptText:
      '圖表與數據解讀：以讀懂表格、統計圖、地圖或示意圖中的線索串聯題組，讓學生從圖表裡比較大小、找出趨勢或對應條件後作答。圖表須真正承載解題線索，不可只當裝飾，也不可將題幹結論文字直接印在圖表上讓學生照抄。',
  },
  {
    id: 'what-if-inference',
    name: '條件變化推論',
    tag: '課綱 1c-Ⅲ-2',
    summary: '假設某個條件改變時，推測接下來可能發生的連鎖結果',
    promptText:
      '條件變化推論：在教材既有現象或規則的基礎上，設定一項『條件改變』（例如環境、數量、對象或規則調整），讓學生推測接下來最可能發生的結果或影響。推論必須有課本原理與題組線索支持，不可讓學生憑空猜測。',
  },
  {
    id: 'fact-check',
    name: '事實與說法查證',
    tag: '媒體識讀',
    summary: '區分客觀事實與個人意見，檢查說法是否有足夠證據',
    promptText:
      '事實與說法查證：提供一則包含『客觀資料』與『個人看法／廣告宣稱／常見誤解』的短文或對話，讓學生分辨哪一項是可直接驗證的事實、哪一項屬於推論或立場，並運用教材與資料判斷說法是否成立。',
  },
  {
    id: 'classify-induce',
    name: '分類與規則歸納',
    tag: '規律歸納',
    summary: '找出多個例子的共同特徵，或依規則判斷新案例的歸屬',
    promptText:
      '分類與規則歸納：提供多組案例、現象或特徵資料，引導學生歸納共同規律，或依據課本定義／準則將新案例進行正確分類與配對；所有分類準則必須明確無歧義，避免同一案例同時符合兩個類別。',
  },
  {
    id: 'sequence-causality',
    name: '先後與因果串聯',
    tag: '系統思考',
    summary: '理清事件或現象的發生順序，找出彼此的前因後果',
    promptText:
      '先後與因果串聯：圍繞一組相關的步驟、歷程或演變事件，引導學生依據教材線索判別時間／步驟先後，或釐清原因與結果之間的關聯，避免將同時發生但無因果關係的現象誤認為因果。',
  },
  {
    id: 'rule-boundary',
    name: '規範與界線判斷',
    tag: '價值思辨',
    summary: '依據規則、安全原則或權利義務，判斷案例是否合理',
    promptText:
      '規範與界線判斷：結合生活、學習或專業情境中的規則、安全標準、公平原則或權利義務，讓學生判斷特定行為或案例是否合理、違反哪項原則或該如何修正；須提供足夠情境事實，不將個人偏好包裝成唯一標準答案。',
  },
];

export const QUALITY_ENHANCERS = [
  {
    id: 'noExtremeDistractors',
    label: '嚴禁極端荒謬干擾項（強制迷思級誘答）',
    desc: '禁止出現「全部禁止、永遠不可能、把垃圾丟海裡、十倍暴利、改建重工業」等一看即知的反諷選項',
    defaultOn: true,
  },
  {
    id: 'antiChartLeak',
    label: '圖表防文字照抄機制',
    desc: '要求表格或地圖隱藏方位結論詞（改以甲乙丙丁或實測特徵呈現），杜絕不看概念直接字面消消樂',
    defaultOn: true,
  },
  {
    id: 'includeNumericChart',
    label: '納入「數值／統計圖表」跨科判讀',
    desc: '全卷至少設計 1 題長條圖、折線圖或數值比較表，訓練學生結合數理判讀與學科概念',
    defaultOn: true,
  },
  {
    id: 'includeWhatIf',
    label: '納入「假設條件改變」動態推論',
    desc: '設計假設某條件改變後推測連鎖結果的試題（對應社會 1c-Ⅲ-2 或自然變因控制）',
    defaultOn: true,
  },
  {
    id: 'matchingExampleAndPool',
    label: '配合／選詞題附「例題示範（不計分）」＋多餘誘答',
    desc: '依校內審題檢核規範，要求配合題、連連看與克漏字提供 1 題示範作答範例，並註明多餘選項不重複使用',
    defaultOn: true,
  },
  {
    id: 'balancedOptionKeys',
    label: '正解選項／是非機率平均分配',
    desc: '要求單選選項代碼（如 (1)~(4) 或 A~D）與是非（○／✕）分布均勻，嚴禁連續 3 題出現相同正解代碼',
    defaultOn: true,
  },
  {
    id: 'negativeDoubleUnderline',
    label: '否定提問詞標註「雙底線」防呆',
    desc: '凡題幹出現「不正確、錯誤、沒有、不包含、不是」等否定詞，一律要求標註雙底線提醒學生讀題',
    defaultOn: true,
  },
  {
    id: 'phoneticAndProperNoun',
    label: '低中年級／無障礙規格：國字注音與人名私名號',
    desc: '適合國小 1–3 年級或學習扶助，要求標註完整注音／字嗨注音標楷規範、破音字核對，以及人物姓名加私名號',
    defaultOn: false,
  },
];

export const LEGACY_QUESTION_TYPE_MAP = {
  配合題: '配合題／連連看',
  簡答題: '簡答／思辨解釋題',
  實作題: '實作／任務設計題',
};

export const QUESTION_TYPES = [
  {
    id: 'true-false',
    name: '是非題',
    category: '客觀辨析',
    desc: '單一判斷核心（限 35 字內），澄清學生常見迷思，避免複合陷阱句。',
    promptRule:
      '【是非題規範】每題限 35 字以內且僅包含單一判斷核心；固定採「（　）1. 敘述…」格式；禁止「前半句對、後半句錯」的複合敘述、雙重否定與模稜兩可之詞，且 ○／✕ 答案分配須大致均衡。',
  },
  {
    id: 'single-choice',
    name: '單選題',
    category: '客觀辨析',
    desc: '含情境單題與閱讀題組，4 選 1 並採表面合理的迷思級誘答。',
    promptRule:
      '【單選題規範】固定 4 個選項且唯一最適解；若採題組式設計，須確保各小題彼此獨立、不因前題答錯而連帶失分。',
  },
  {
    id: 'multi-choice',
    name: '複選／多選題',
    category: '客觀辨析',
    desc: '代號複選（如選出所有正確項目），測驗多條件綜合判別，適合中高年級與國中。',
    promptRule:
      '【複選／多選題規範】題幹明確說明「選出幾個或所有符合條件的代號」與給分方式（全對才給分或每選項計分）；各選項彼此獨立、不重疊或互相暗示，正確答案至少包含 2 項。',
  },
  {
    id: 'checkbox-select',
    name: '勾選題',
    category: '客觀辨析',
    desc: '於方框 □ 中勾選符合情境條件的項目，常用於自然分類、行為檢核與語文判別。',
    promptRule:
      '【勾選題規範】提供明確的「□」勾選格與情境判斷準則；每題至少包含 2 個應勾選項目，並於題幹註明計分與漏選／多選扣分方式。',
  },
  {
    id: 'matching',
    name: '配合題／連連看',
    category: '對應填空',
    desc: '概念、史料、地圖代號或問答配對，強制同類別並設多餘選項＋例題示範。',
    promptRule:
      '【配合題／連連看規範】明示選項代號是否可重複使用，並至少多設 1～2 個合理干擾項；所有選項必須屬於「同一時代或同一類別」；高年級建議採填代號作答，中低年級可採連連看或填代號，每個計分項目均須標示配分。',
  },
  {
    id: 'cloze-fill',
    name: '選詞填充／克漏字',
    category: '對應填空',
    desc: '依語境或科學／社會概念線索填入正確字詞、英文文法或專有名詞（含字音字形）。',
    promptRule:
      '【選詞填充／克漏字規範】於短文、對話或條件句中設明確作答編號空格；若提供參考詞庫須設 1～2 個多餘詞並明確限制詞性／類別；不提供詞庫的國語字音字形、英語拼字或名詞填空，須確保答案唯一且符合已教範圍，無同義多解爭議。',
  },
  {
    id: 'ordering',
    name: '排序／時序重組題',
    category: '對應填空',
    desc: '依歷史演變、實驗步驟、因果脈絡或英文句子文法排出正確先後順序。',
    promptRule:
      '【排序／時序重組題規範】清楚標明排序依據（如「從早到晚」「從第一步到最後一步」或「依正確語序重組」），提供 3～5 個代號或語詞片段，並確認步驟或年代先後具有教材與邏輯上唯一的順序。',
  },
  {
    id: 'diagram-fill',
    name: '填圖／圖表填空題',
    category: '圖表實作',
    desc: '於地圖、地形／器官／實驗裝置圖或統計表空格中填入正確代號、方位或名詞。',
    promptRule:
      '【填圖／圖表填空題規範】必須搭配清楚編號（如甲乙丙丁或 ①②③）之示意圖、地圖或表格，要求學生比對特徵線索後填入代號或名稱；嚴禁圖表自身已印出提示結論詞。若無直接生圖能力，須完整提供可繪製／排版之圖表結構規格。',
  },
  {
    id: 'drawing-label',
    name: '繪圖／作圖標示題',
    category: '圖表實作',
    desc: '繪製角度、折線／長條圖、光線路徑、力平衡箭頭，或於地圖與年表上畫出路線標示。',
    promptRule:
      '【繪圖／作圖標示題規範】提供明確作圖底框、方格、座標軸或簡化輪廓圖，清楚列出學生必須畫出的元素（如數值高度、箭頭方向、路線起訖點、圖例說明），並在教師卷附上清晰評分檢核點（每項正確要素給幾分）。',
  },
  {
    id: 'calculation-proof',
    name: '計算與列式說明題',
    category: '推理表達',
    desc: '結合生活情境數據進行四則／比例運算，要求寫出完整算式、單位與解題推論。',
    promptRule:
      '【計算與列式說明題規範】數據必須符合年級運算進度與真實生活合理性，明確要求學生「寫出算式／計算過程、答案與單位」，並在教師解析表標明步驟分段給分標準（如列式正確得部分分、答錯單位酌扣等）。',
  },
  {
    id: 'short-reasoning',
    name: '簡答／思辨解釋題',
    category: '推理表達',
    desc: '閱讀文本或兩難情境後寫出立場與 1～2 個資料證據，或解釋實驗／生活現象原因。',
    promptRule:
      '【簡答／思辨解釋題規範】題幹須明確限定作答要件（如「先勾選支持做法，再寫出 1 個資料中的理由」或「限 20～50 字內寫出實驗原因」），預留適當書寫行距；雙方立場皆須具備合理性，且教師卷須列齊「可觀察採分要件、滿分／部分給分範例與可接受替代答案」。',
  },
  {
    id: 'performance-task',
    name: '實作／任務設計題',
    category: '推理表達',
    desc: '設計實驗修正方案、海報摘要、英語對話／Email 回覆或生活企劃書寫作任務。',
    promptRule:
      '【實作／任務設計題規範】設計紙筆可作答之微實作任務（如修正有漏洞的實驗設計、補寫英文信件回覆 2～3 句、整理雙文本摘要表），清楚列明完成任務的三項檢查基準與對應分項評分規準（Rubric）。',
  },
];

export function normalizeQuestionTypes(list) {
  if (!Array.isArray(list)) return ['單選題', '配合題／連連看'];
  const mapped = list.map((qt) => LEGACY_QUESTION_TYPE_MAP[qt] || qt);
  const validSet = new Set(QUESTION_TYPES.map((item) => item.name));
  return [...new Set(mapped)].filter((qt) => validSet.has(qt));
}

export const QUESTION_TYPE_BUNDLES = [
  {
    id: 'elem-social',
    label: '國小社會多元卷',
    desc: '是非＋單選＋配合＋填圖＋思辨簡答（符合校內多元題型檢核）',
    types: ['是非題', '單選題', '配合題／連連看', '填圖／圖表填空題', '簡答／思辨解釋題'],
    mixStrategy: 'balanced',
  },
  {
    id: 'elem-science',
    label: '國小自然探究卷',
    desc: '是非＋單選＋勾選＋填圖＋作圖標示＋變因解釋簡答',
    types: ['是非題', '單選題', '勾選題', '填圖／圖表填空題', '繪圖／作圖標示題', '簡答／思辨解釋題'],
    mixStrategy: 'balanced',
  },
  {
    id: 'elem-math',
    label: '國小數學素養卷',
    desc: '是非＋單選＋填充＋計算列式說明＋角度／統計圖作圖',
    types: ['是非題', '單選題', '選詞填充／克漏字', '計算與列式說明題', '繪圖／作圖標示題'],
    mixStrategy: 'balanced',
  },
  {
    id: 'chinese-mixed',
    label: '國語文閱讀混合卷',
    desc: '單選＋勾選＋配合＋選詞／改錯填充＋排序＋文本思辨簡答',
    types: ['單選題', '勾選題', '配合題／連連看', '選詞填充／克漏字', '排序／時序重組題', '簡答／思辨解釋題'],
    mixStrategy: 'balanced',
  },
  {
    id: 'english-comm',
    label: '英語溝通情境卷',
    desc: '是非（可配聽力）＋單選＋問答配合＋克漏字＋句子重組＋短訊任務',
    types: ['是非題', '單選題', '配合題／連連看', '選詞填充／克漏字', '排序／時序重組題', '實作／任務設計題'],
    mixStrategy: 'balanced',
  },
  {
    id: 'jhs-cap',
    label: '國中會考混合強化卷',
    desc: '長題組單選為主＋複選＋時序／計算或雙文本思辨非選（70–85% 客觀題）',
    types: ['單選題', '複選／多選題', '排序／時序重組題', '計算與列式說明題', '簡答／思辨解釋題'],
    mixStrategy: 'choice-heavy',
  },
];

export const QUESTION_MIX_STRATEGIES = [
  {
    id: 'balanced',
    label: '多元題型均衡分配（推薦 · 防單選題獨大）',
    promptRule:
      '【題型均衡分配原則】須將總分實際分配至所有已選取的題型中（建議每種已選題型至少占總分 10%～15% 或獨立成站／大題），當已選取 3 種以上題型時，單選題合計配分不得超過總分的 55%，嚴禁只出大量單選題而將其他已選題型草率縮水為 1～2 題。',
  },
  {
    id: 'choice-heavy',
    label: '選擇題組為主・輔以非選／進階題（國中段考／會考模擬）',
    promptRule:
      '【會考式混合配比原則】以情境單題與跨資料單選題組為主體（約占總分 70%～85%），並將剩餘 15%～30% 保留給已勾選的非選擇題、複選題、計算說理或簡答思辨題組。',
  },
  {
    id: 'flexible',
    label: '依本次教材特性彈性配比',
    promptRule:
      '【彈性配比原則】依本次上傳教材內容與學科特性彈性調配各已選題型之題數與占比，惟仍須確保每種已勾選題型皆有實質命題呈現。',
  },
];

export const EXAMPLE_PRESETS = {
  social: {
    label: '五年級社會（清代與臺灣地形範例）',
    designMode: 'hometown-squad',
    selectedIdeas: ['clue-investigation', 'chart-decoding', 'what-if-inference'],
    schoolName: '宜蘭縣金岳國小',
    academicYear: '115學年度',
    examName: '第一學期期末定期評量',
    grade: '五年級',
    subject: '社會領域',
    publisher: '翰林版',
    scope: '第三、四單元（清帝國治理、地形海岸與永續）',
    taughtContent: '以上傳教材為準；融入南澳在地生活觀察但嚴格不編造未核實地方史實。',
    durationMinutes: 40,
    totalScore: 100,
    stationCount: 6,
    scoringRule: '2or3',
    customScoringRule: '',
    questionTypes: ['是非題', '單選題', '配合題／連連看', '填圖／圖表填空題', '簡答／思辨解釋題'],
    questionMixStrategy: 'balanced',
    overallContext:
      '由五年級調查小隊籌備「土地與歷史的對話」校慶特展，透過古地圖界線、進出口數值比較表、地形剖面與山坡地兩難短文，完成 6 站策展任務。',
    studentNeeds:
      '閱讀短文控制在 160～200 字並加段落編號 ①②③；清代界線圖改為粗實線與粗虛線以利黑白印刷；保留 2 題兼顧生計與保育的簡答評鑑任務。',
    cognitive: { remember: 10, understand: 25, apply: 30, analyze: 25, evaluate: 10 },
    allowCognitiveFlex: true,
    layoutMode: 'single',
    paperSize: 'A3',
    orientation: 'portrait',
    bodyFontSize: '14',
    titleFontSize: '18',
    printColor: 'bw',
    fontFamily: '微軟正黑體或教育部標準楷書（易讀繁體中文字體）',
    headerFields: '班級、座號、姓名、分數級距、得分區',
    enhancers: {
      noExtremeDistractors: true,
      antiChartLeak: true,
      includeNumericChart: true,
      includeWhatIf: true,
      matchingExampleAndPool: true,
      balancedOptionKeys: true,
      negativeDoubleUnderline: true,
      phoneticAndProperNoun: false,
    },
  },
  science: {
    label: '五年級自然（水溶液與熱傳導範例）',
    designMode: 'myth-detective',
    selectedIdeas: ['fact-check', 'chart-decoding', 'what-if-inference'],
    schoolName: '宜蘭縣凱旋國小',
    academicYear: '115學年度',
    examName: '第一學期第二次定期評量',
    grade: '五年級',
    subject: '自然科學',
    publisher: '康軒版',
    scope: '第三、四單元（水溶液的性質、熱與我們的生活）',
    taughtContent: '以上傳教材實驗紀錄為準。',
    durationMinutes: 40,
    totalScore: 100,
    stationCount: 5,
    scoringRule: '2or3',
    customScoringRule: '',
    questionTypes: ['是非題', '單選題', '勾選題', '填圖／圖表填空題', '繪圖／作圖標示題', '簡答／思辨解釋題'],
    questionMixStrategy: 'balanced',
    overallContext:
      '小隊成立「生活實驗室迷思偵探社」，比對同學流傳的錯誤實驗筆記與真實溫度／酸鹼測試數據表，抓出控制變因錯誤並修正結論。',
    studentNeeds:
      '所有實驗數據表以黑白高對比符號呈現；單選題干擾項須扣緊學生常見科學迷思（如誤把顏色深淺當酸鹼依據）。',
    cognitive: { remember: 10, understand: 25, apply: 30, analyze: 25, evaluate: 10 },
    allowCognitiveFlex: true,
    layoutMode: 'single',
    paperSize: 'A4',
    orientation: 'portrait',
    bodyFontSize: '14',
    titleFontSize: '18',
    printColor: 'bw',
    fontFamily: '易讀的繁體中文字體',
    headerFields: '班級、座號、姓名、分數級距、得分區',
    enhancers: {
      noExtremeDistractors: true,
      antiChartLeak: true,
      includeNumericChart: true,
      includeWhatIf: true,
      matchingExampleAndPool: true,
      balancedOptionKeys: true,
      negativeDoubleUnderline: true,
      phoneticAndProperNoun: false,
    },
  },
  chinese: {
    label: '四年級國語（閱讀理解與語文應用範例）',
    designMode: 'dual-perspective',
    selectedIdeas: ['role-dialogue', 'fact-check', 'sequence-causality'],
    schoolName: '宜蘭縣凱旋國小',
    academicYear: '115學年度',
    examName: '第一學期期末定期評量',
    grade: '四年級',
    subject: '國語文',
    publisher: '南一版',
    scope: '第三、四單元（記敘文脈絡、說明文與書信應用）',
    taughtContent: '以上傳課本生字詞語與閱讀策略為準；可結合兩篇全新改寫短文測驗閱讀遷移。',
    durationMinutes: 40,
    totalScore: 100,
    stationCount: 5,
    scoringRule: '2or3',
    customScoringRule: '',
    questionTypes: ['單選題', '勾選題', '配合題／連連看', '選詞填充／克漏字', '排序／時序重組題', '簡答／思辨解釋題'],
    questionMixStrategy: 'balanced',
    overallContext:
      '班上正在編寫校刊專題，請學生協助比對兩位作者的書信與說明短文，梳理事件因果、區辨事實與觀點，並完成選詞應用與讀後表達。',
    studentNeeds: '閱讀短文控制字數並加段落標號；不考艱澀修辭術語背誦，著重文意推論與語境適宜性。',
    cognitive: { remember: 15, understand: 30, apply: 25, analyze: 20, evaluate: 10 },
    allowCognitiveFlex: true,
    layoutMode: 'booklet',
    paperSize: 'A4',
    orientation: 'portrait',
    bodyFontSize: '14',
    titleFontSize: '18',
    printColor: 'bw',
    fontFamily: '教育部標準楷書或微軟正黑體',
    headerFields: '班級、座號、姓名、分數級距、得分區',
    enhancers: {
      noExtremeDistractors: true,
      antiChartLeak: true,
      includeNumericChart: false,
      includeWhatIf: true,
      matchingExampleAndPool: true,
      balancedOptionKeys: true,
      negativeDoubleUnderline: true,
      phoneticAndProperNoun: false,
    },
  },
  math: {
    label: '五年級數學（生活運算與圖表素養範例）',
    designMode: 'project-designer',
    selectedIdeas: ['life-problem', 'compare-choice', 'chart-decoding'],
    schoolName: '宜蘭縣凱旋國小',
    academicYear: '115學年度',
    examName: '第一學期期末定期評量',
    grade: '五年級',
    subject: '數學',
    publisher: '康軒版',
    scope: '校慶園遊會預算、面積計算與折線圖應用',
    taughtContent: '以上傳課本單元進度為準；運算數據須符合五年級整數與小數／分數範圍。',
    durationMinutes: 40,
    totalScore: 100,
    stationCount: 5,
    scoringRule: 'custom',
    customScoringRule: '選擇／是非／填充每格 2 分，作圖題每題 4 分，計算與列式說明題每題 4～5 分',
    questionTypes: ['是非題', '單選題', '選詞填充／克漏字', '繪圖／作圖標示題', '計算與列式說明題'],
    questionMixStrategy: 'balanced',
    overallContext:
      '全班企劃「班級校慶園遊會攤位」，透過攤位面積規劃、成本折扣比較表、進帳折線圖作圖與結餘分配計算，解決真實生活問題。',
    studentNeeds: '數學應用題須清楚標示「算式、答案與單位」作答區；作圖題提供方格底圖或量角基準線。',
    cognitive: { remember: 10, understand: 20, apply: 35, analyze: 25, evaluate: 10 },
    allowCognitiveFlex: true,
    layoutMode: 'single',
    paperSize: 'A4',
    orientation: 'portrait',
    bodyFontSize: '14',
    titleFontSize: '18',
    printColor: 'bw',
    fontFamily: '易讀的繁體中文字體',
    headerFields: '班級、座號、姓名、分數級距、得分區',
    enhancers: {
      noExtremeDistractors: true,
      antiChartLeak: true,
      includeNumericChart: true,
      includeWhatIf: true,
      matchingExampleAndPool: true,
      balancedOptionKeys: true,
      negativeDoubleUnderline: true,
      phoneticAndProperNoun: false,
    },
  },
  english: {
    label: '六年級英語（生活溝通與閱讀任務範例）',
    designMode: 'scenario-quest',
    selectedIdeas: ['life-problem', 'role-dialogue', 'chart-decoding'],
    schoolName: '宜蘭縣凱旋國小',
    academicYear: '115學年度',
    examName: '第一學期期末定期評量',
    grade: '六年級',
    subject: '英語文',
    publisher: '何嘉仁／翰林版',
    scope: 'Unit 3–4（旅遊規劃、時刻表與生活對話）',
    taughtContent: '單字與句型嚴格限用上傳教材字彙表；閱讀短文使用六年級可理解之高頻詞彙。',
    durationMinutes: 40,
    totalScore: 100,
    stationCount: 5,
    scoringRule: '2or3',
    customScoringRule: '',
    questionTypes: ['是非題', '單選題', '配合題／連連看', '選詞填充／克漏字', '排序／時序重組題', '實作／任務設計題'],
    questionMixStrategy: 'balanced',
    overallContext:
      '接待來校參訪的國際學伴，從核對海報時刻表、機場問路對話配對、短文填空到重組句型與撰寫 2 句迎賓訊息，完成跨文化接待任務。',
    studentNeeds: '若需搭配課堂聽力測驗，請於「聽力站」同步附上教師口播稿（朗讀腳本）與辨識圖文提示；詞彙嚴控課內範圍。',
    cognitive: { remember: 15, understand: 30, apply: 30, analyze: 15, evaluate: 10 },
    allowCognitiveFlex: true,
    layoutMode: 'single',
    paperSize: 'A4',
    orientation: 'portrait',
    bodyFontSize: '14',
    titleFontSize: '18',
    printColor: 'bw',
    fontFamily: '易讀的英文與繁體中文字體（如 Arial + 正黑體）',
    headerFields: '班級、座號、姓名、分數級距、得分區',
    enhancers: {
      noExtremeDistractors: true,
      antiChartLeak: true,
      includeNumericChart: true,
      includeWhatIf: false,
      matchingExampleAndPool: true,
      balancedOptionKeys: true,
      negativeDoubleUnderline: true,
      phoneticAndProperNoun: false,
    },
  },
};

export const INITIAL_EMPTY_STATE = {
  designMode: '',
  selectedIdeas: [],
  schoolName: '',
  academicYear: '',
  examName: '',
  grade: '',
  subject: '',
  publisher: '',
  scope: '',
  taughtContent: '',
  durationMinutes: 40,
  totalScore: 100,
  stationCount: 6,
  scoringRule: '2or3',
  customScoringRule: '',
  questionTypes: ['單選題', '配合題／連連看'],
  questionMixStrategy: 'balanced',
  overallContext: '',
  studentNeeds: '',
  cognitive: { remember: 10, understand: 25, apply: 30, analyze: 25, evaluate: 10 },
  allowCognitiveFlex: true,
  layoutMode: 'single',
  paperSize: 'A3',
  orientation: 'portrait',
  bodyFontSize: '14',
  titleFontSize: '18',
  printColor: 'bw',
  fontFamily: '易讀的繁體中文字體',
  headerFields: '班級、座號、姓名、分數級距、得分區',
  enhancers: {
    noExtremeDistractors: true,
    antiChartLeak: true,
    includeNumericChart: true,
    includeWhatIf: true,
    matchingExampleAndPool: true,
    balancedOptionKeys: true,
    negativeDoubleUnderline: true,
    phoneticAndProperNoun: false,
  },
};
