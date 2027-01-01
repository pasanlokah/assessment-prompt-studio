import {
  CONTEXT_IDEAS,
  DESIGN_MODES,
  QUESTION_MIX_STRATEGIES,
  QUESTION_TYPES,
  normalizeQuestionTypes,
} from '../data/promptTemplates.js';

export function computeFeasibleAllocation(totalScore, scoringRule) {
  const total = Number(totalScore);
  if (!Number.isInteger(total) || total < 10 || total > 200) return null;

  if (scoringRule === '2only') {
    if (total % 2 !== 0) {
      return { valid: false, message: `總分 ${total} 分無法全部由「每題 2 分」組成，請調整總分為偶數或改選其他配分規則。` };
    }
    const q2 = total / 2;
    return { valid: true, message: `${q2}題 × 2分＝${total}分，共 ${q2} 個計分小題` };
  }

  if (scoringRule === '3only') {
    if (total % 3 !== 0) {
      return { valid: false, message: `總分 ${total} 分無法全部由「每題 3 分」組成，請調整總分為 3 的倍數或改選其他配分規則。` };
    }
    const q3 = total / 3;
    return { valid: true, message: `${q3}題 × 3分＝${total}分，共 ${q3} 個計分小題` };
  }

  if (scoringRule === '2or3') {
    // 找接近 1:1 題數比的可行解
    let best = null;
    for (let q3 = 0; q3 * 3 <= total; q3 += 1) {
      const rem = total - q3 * 3;
      if (rem % 2 === 0) {
        const q2 = rem / 2;
        const diff = Math.abs(q2 - q3);
        if (!best || diff < best.diff) {
          best = { q2, q3, diff };
        }
      }
    }
    if (!best) {
      return { valid: false, message: `總分 ${total} 分無法僅用 2 分與 3 分組合（如 1 分除外），請調整總分。` };
    }
    const totalQ = best.q2 + best.q3;
    return {
      valid: true,
      message: `${best.q2}題 × 2分＋${best.q3}題 × 3分＝${total}分，共 ${totalQ} 個計分小題`,
    };
  }

  return { valid: true, message: '採自訂配分規則，請確保各題合計精確等於總分。' };
}

export function validateState(state) {
  const errors = [];
  if (!state.designMode) errors.push('請選擇一種「試題設計模式」。');
  if (state.selectedIdeas.length === 0 && !state.overallContext.trim()) {
    errors.push('「情境靈感」與「整體情境與共同任務」至少須擇一填寫或選取。');
  }
  if (!state.grade.trim()) errors.push('請填寫或選擇「年級」。');
  if (!state.subject.trim()) errors.push('請填寫或選擇「領域／科目」。');
  if (!state.publisher.trim()) errors.push('請填寫「教材版本」。');
  if (!state.scope.trim()) errors.push('請填寫「單元／評量範圍」。');

  const dur = Number(state.durationMinutes);
  if (!Number.isInteger(dur) || dur < 10 || dur > 180) {
    errors.push('「作答時間」須為 10～180 之間的整數。');
  }

  const total = Number(state.totalScore);
  if (!Number.isInteger(total) || total < 10 || total > 200) {
    errors.push('「總分」須為 10～200 之間的整數。');
  } else {
    const alloc = computeFeasibleAllocation(total, state.scoringRule);
    if (alloc && !alloc.valid) errors.push(alloc.message);
  }

  const stCount = Number(state.stationCount);
  if (!Number.isInteger(stCount) || stCount < 1 || stCount > 12) {
    errors.push('「題組／站數」須為 1～12 之間的整數。');
  }

  if (state.scoringRule === 'custom' && !state.customScoringRule.trim()) {
    errors.push('選擇「自訂配分規則」時，請填寫具體配分方式。');
  }
  if (normalizeQuestionTypes(state.questionTypes).length === 0) {
    errors.push('「題型」至少須勾選一項。');
  }

  const cogSum = Object.values(state.cognitive).reduce((acc, v) => acc + Number(v || 0), 0);
  if (cogSum !== 100) {
    errors.push(`「認知層次分數占比」合計須為 100%（目前為 ${cogSum}%）。`);
  }

  return { valid: errors.length === 0, errors, cogSum };
}

export function buildGenerationPrompt(state) {
  const modeObj = DESIGN_MODES.find((m) => m.id === state.designMode);
  const ideaObjs = CONTEXT_IDEAS.filter((i) => state.selectedIdeas.includes(i.id));
  const alloc = computeFeasibleAllocation(state.totalScore, state.scoringRule);

  const gradeText = state.grade.trim() || '指定年級';
  const subjectText = state.subject.trim() || '指定領域';
  const paperText = state.layoutMode === 'booklet' ? 'A4' : state.paperSize;
  const orientText = state.layoutMode === 'booklet' ? '直式' : state.orientation === 'portrait' ? '直式' : '橫式';
  const layoutDesc =
    state.layoutMode === 'booklet'
      ? '書頁式（A4）；每個閱讀頁面為A4直式，依左右翻頁與左側裝訂方式規劃，使用鏡像頁邊界並預留內側裝訂空間'
      : `一般單頁。紙張：${paperText}${orientText}`;
  const printText = state.printColor === 'bw' ? '黑白印刷' : '彩色印刷';

  let scoringRuleLine = '';
  if (state.scoringRule === '2or3') scoringRuleLine = '每個計分小題只能配2分或3分。';
  else if (state.scoringRule === '2only') scoringRuleLine = '每個計分小題固定配2分。';
  else if (state.scoringRule === '3only') scoringRuleLine = '每個計分小題固定配3分。';
  else scoringRuleLine = `依自訂規則計分：${state.customScoringRule.trim() || '依題型難度明確配分'}。`;

  const selectedTypeNames = normalizeQuestionTypes(state.questionTypes);
  const selectedTypeObjs = QUESTION_TYPES.filter((qt) => selectedTypeNames.includes(qt.name));
  const mixObj =
    QUESTION_MIX_STRATEGIES.find((s) => s.id === (state.questionMixStrategy || 'balanced')) ||
    QUESTION_MIX_STRATEGIES[0];

  const openEndedSet = new Set([
    '簡答／思辨解釋題',
    '實作／任務設計題',
    '計算與列式說明題',
    '繪圖／作圖標示題',
  ]);
  const hasConstructed = selectedTypeNames.some((qt) => openEndedSet.has(qt));
  const hasMatchingOrCloze =
    selectedTypeNames.includes('配合題／連連看') ||
    selectedTypeNames.includes('選詞填充／克漏字') ||
    selectedTypeNames.includes('填圖／圖表填空題');

  // 統計生效規則數量供摘要條顯示
  let ruleCount = 46 + selectedTypeObjs.length;
  if (state.enhancers.noExtremeDistractors) ruleCount += 1;
  if (state.enhancers.antiChartLeak) ruleCount += 1;
  if (state.enhancers.includeNumericChart) ruleCount += 1;
  if (state.enhancers.includeWhatIf) ruleCount += 1;
  if (state.enhancers.matchingExampleAndPool) ruleCount += 1;
  if (state.enhancers.balancedOptionKeys) ruleCount += 1;
  if (state.enhancers.negativeDoubleUnderline) ruleCount += 1;
  if (state.enhancers.phoneticAndProperNoun) ruleCount += 1;

  const lines = [];
  lines.push(
    `請擔任「台灣國小${gradeText}${subjectText}專業教師、課程設計者與校內審題委員」，依據我上傳的教材及以下設定，完成一份專為國小學童設計、可供校內審查、修訂與實際施測的素養導向評量。使用繁體中文。`
  );
  lines.push('');
  lines.push(
    '請依序完成「教材分析→評量藍圖→試題設計→審題修訂→完整交付」。不要只提供建議或題目範例，請完成整份試卷及配套資料。若以下敘述含有與本次領域無關的例子，請依本次教材替換，不強行命題。'
  );
  lines.push('');

  // 一、評量基本設定
  lines.push('一、評量基本設定');
  let idx = 1;
  if (state.schoolName.trim()) lines.push(`${idx++}. 學校：${state.schoolName.trim()}。`);
  if (state.academicYear.trim()) lines.push(`${idx++}. 學年度：${state.academicYear.trim()}。`);
  if (state.examName.trim()) lines.push(`${idx++}. 評量名稱：${state.examName.trim()}。`);
  lines.push(`${idx++}. 年級與領域：${gradeText}，${subjectText}。`);
  lines.push(`${idx++}. 教材版本與範圍：${state.publisher.trim()}；${state.scope.trim()}。`);
  lines.push(`${idx++}. 學生已學內容：${state.taughtContent.trim() || '以上傳教材為準'}。`);
  lines.push(`${idx++}. 作答時間：${state.durationMinutes}分鐘；總分：${state.totalScore}分。`);
  lines.push(`${idx++}. 題型：${selectedTypeNames.join('、')}。不加入未選取的題型；${mixObj.promptRule}`);
  lines.push(`${idx++}. 配分規則：${scoringRuleLine}`);
  lines.push(
    `${idx++}. 題組數：${state.stationCount}站／題組。設計模式：${modeObj ? modeObj.name : '情境整合'}；${
      modeObj ? modeObj.promptRule : ''
    }`
  );

  let ideaText = '依設計模式與下列情境方向，建立符合本次教材的共同任務。';
  if (ideaObjs.length > 0) {
    ideaText += `\n情境靈感（已選 ${ideaObjs.length} 項）：\n` + ideaObjs.map((i) => `- ${i.promptText}`).join('\n');
    if (ideaObjs.length > 1) {
      ideaText +=
        '\n請將所選方向整合成同一套連貫題組，依本次設定的年級、領域、單元與已教內容選擇合適角色、場合與任務；不得因複選而擅自增加題組數、總分或閱讀負擔。';
    }
  }
  if (state.overallContext.trim()) {
    ideaText += `\n教師補充整體情境與共同任務：${state.overallContext.trim()}`;
  }
  lines.push(`${idx++}. 整體情境與共同任務：${ideaText}`);
  lines.push(
    `${idx++}. 版面模式：${layoutDesc}，內文、選項與表格內容${state.bodyFontSize}號字；卷首標題、各站標題與表格表頭${state.titleFontSize}號字；字體${
      state.fontFamily.trim() || '易讀的繁體中文字體'
    }；${printText}。`
  );
  lines.push(`${idx++}. 卷首欄位：${state.headerFields.trim() || '班級、座號、姓名、分數級距、得分區'}。`);
  if (state.studentNeeds.trim()) {
    lines.push(`${idx++}. 其他需求或學生特性：${state.studentNeeds.trim()}`);
  }
  lines.push('');

  // 二、資料使用原則
  lines.push('二、資料使用原則');
  lines.push('1. 先辨識每份附件的用途：教材、參考試卷、學校格式或補充資料。列出實際讀取的檔名、單元及頁碼；無法辨識的頁面明確標註。');
  lines.push('2. 命題內容與深度以本次教材、教學目標及已教內容為依據。參考試卷只用來分析題型、版面與難度，不直接複製試題。');
  lines.push('3. 若缺少教材、附件無法讀取，或無法確認範圍，先指出缺少哪些資料。可以完成不依賴缺漏資料的部分，但不要假裝已讀取或臆測教材。關鍵缺漏未補足前，不交付宣稱已對齊教材的正式試卷。');
  lines.push('4. 不編造課綱代碼、史實、地名、文物特徵或資料來源。無法核實時，以文字描述並標記待教師確認。');
  lines.push('5. 教學用虛構人物、活動與數據須標示為「情境設定」或「模擬資料」，不可冒充真實紀錄。');
  lines.push('');

  // 三、教材與教學目標分析
  lines.push('三、教材與教學目標分析');
  lines.push('請以表格整理「單元／教材頁碼／核心概念／重要概念關係／可觀察的學習目標／學生可能的迷思／適合的評量證據」。');
  lines.push('1. 找出本次範圍內各單元可以整合的概念關係，不只並列知識點；若只有一個單元，整合其中各課概念。');
  lines.push('2. 目標用學生可表現的行為表述，例如判讀、比較、推論、選擇及判斷依據（並盡量對齊十二年國教該領域學習表現精神）。');
  lines.push('3. 區分「應記住的基本知識」與「能運用知識完成的判斷」。');
  lines.push('4. 依學習目標重要性、教學重點與教材篇幅配分，不預設每課平均分配；避免過度集中名詞、年代或人物辨識。');
  lines.push('');

  // 四、評量藍圖與配分
  lines.push('四、評量藍圖與配分');
  lines.push(`1. 依設定規劃${state.stationCount}站／題組，透過概念與任務串聯。`);
  const cogLine = `記憶${state.cognitive.remember}%、理解${state.cognitive.understand}%、應用${state.cognitive.apply}%、分析${state.cognitive.analyze}%、評鑑${state.cognitive.evaluate}%`;
  if (state.allowCognitiveFlex) {
    lines.push(
      `2. 認知層次以分數占比規劃：${cogLine}。實際配分允許與目標比例相差 ±5% 以內（以教材本質與實際解題思考為優先），請如實列出實際分數、百分比與差距，切勿為了湊成 0% 誤差而高估題目認知層次。`
    );
  } else {
    lines.push(
      `2. 認知層次以分數占比規劃：${cogLine}。請依各題配分單位核對分數與比例。若目標比例無法精確組成，採最接近的可行配置，列出實際分數、百分比及與目標的差距，不虛報精確達成。`
    );
  }
  lines.push(
    '3. 【認知層次防灌水紅線】依實際解題需求分類，每題只以一個主要層次計入統計；不得只因題幹出現「分析」「判斷」「根據短文」就列為高層次。凡答案可直接由短文或表格字面擷取找到者，一律歸為「記憶」或「理解」；須結合兩項以上線索推理、數值轉換或改變條件推演結果者，才列為「應用」或「分析」；唯有面對兩難情境並依據準則提出權衡判斷或理由者，才列為「評鑑」。'
  );
  if (hasConstructed) {
    lines.push(
      '4. 本卷包含非選擇／建構反應題（如簡答思辨、計算說理、作圖或任務實作），須在解析表明確列出「可觀察的作答證據、評分規準、步驟／要點部分給分方式與可接受替代答案」；若仍以單選題測評鑑，不得將「選出最佳方案」直接宣稱為實際創作能力。'
    );
  } else {
    lines.push(
      '4. 單選與複選題可評量分析、比較及依準則評鑑；不得把「選出最佳方案」直接宣稱為創造能力。本卷採客觀／結構化填答題型，不宣稱已評量實際口語創作或長篇寫作能力。'
    );
  }
  lines.push(
    `5. ${scoringRuleLine} 逐題核對，總分必須為${state.totalScore}分。${
      alloc && alloc.valid ? `可行配分參考：${alloc.message}。這是配分範例，實際題量仍須符合時間與學習目標。` : ''
    }`
  );
  lines.push('6. 高配分須對應較多資料整合、推論或計算步驟需求，不因文字較長就提高分數。配合題、填圖與多格填充的每個計分項目都須明確配分。');
  lines.push('7. 難度與認知層次分開規劃。暫以易30%、中50%、難20%預估，實際難度須於施測後確認。');
  lines.push(`8. 估算閱讀、讀圖與作答時間，須符合${state.durationMinutes}分鐘。若無法完成，先精簡無關文字與重複測量，並調整可行題數；不可縮小指定字級。`);
  lines.push('9. 先列出「各站名稱／學習目標／題型／題數／配分／主要認知層次／預估作答時間」。');
  lines.push('');

  // 五、有脈絡的故事題組
  lines.push('五、有脈絡的故事題組');
  lines.push(`請依「${modeObj ? modeObj.name : '情境整合'}」設計整體架構：${modeObj ? modeObj.promptRule : ''}`);
  lines.push('1. 以本次設定的情境建立固定主角、共同任務與故事終點，各站承接前站的發現或疑問。');
  lines.push('2. 每站引導語須交代：主角在哪裡或正在做什麼；發現什麼問題；學生要根據哪些資料完成什麼任務。');
  lines.push(`3. 引導語約80～120字，可依${gradeText}閱讀負擔調整；語句自然，若有閱讀短文建議控制在160～200字並附段落編號 ①②③。`);
  lines.push('4. 情境必須支持作答。若刪除情境後仍只靠背誦即可作答，重新設計資料與提問的關係。');
  lines.push('5. 不直接透露答案，不加入無關閱讀障礙。同組可共享資料，但每題能獨立作答，避免連帶失分。');
  lines.push('');

  // 六、圖表與示意圖
  lines.push('六、圖表與示意圖');
  lines.push('1. 圖表須用於定位、比較、排序、找證據或推論，不只是裝飾；依本次教材選用，不硬加入無關圖表。');
  if (state.enhancers.antiChartLeak) {
    lines.push(
      '2. 【圖表防照抄機制】用於分類、比較或推論的表格與示意圖，不得直接印出題幹的關鍵結論詞、方位答案或配對名稱（例如：海岸／地形比較表應隱藏北西東南方位與地名結論，改以甲乙丙丁或實測條件呈現；歷史界線圖不可直接標註「漢人開墾方向」文字），必須讓學生經由特徵線索推論作答。'
    );
  }
  if (state.enhancers.includeNumericChart) {
    lines.push(
      '3. 【跨科數值圖表素養】全卷至少設計 1 題「簡易統計數據／長條圖／折線圖／數據比較表」判讀題，讓學生必須先比較數值變化、比例或趨勢，再結合本學科概念完成推論。'
    );
  }
  lines.push('4. 需要精確定位的地圖採真實地理輪廓，依題意提供方位、圖例或比例尺；不以生成式圖片充當精確地圖。表格每格文字請保持精簡（建議 20 字內），避免跨欄排版時被截斷。');
  lines.push(
    `5. 圖表須適合${printText}；${
      state.printColor === 'bw'
        ? '因採黑白印刷，請使用粗實線、粗虛線、網底圖紋與代號區辨，嚴禁依賴紅藍等色彩判讀。'
        : '兼顧色彩對比與清晰標示。'
    }`
  );
  lines.push('6. 若無法直接輸出圖檔，交付完整「圖像規格、標示內容、配置方式及配套題目」，清楚註記待製圖，不聲稱圖片已完成。');
  lines.push('');

  // 七、試題與選項品質
  lines.push('七、試題與選項品質');
  selectedTypeObjs.forEach((qt) => {
    lines.push(`• ${qt.promptRule}`);
  });
  if (state.enhancers.matchingExampleAndPool && hasMatchingOrCloze) {
    lines.push(
      '• 【例題示範防呆規範（校內檢核核心）】配合題、連連看與選詞填充／填圖題組前，須先附 1 題標註「（例題，不計分）」之示範作答，讓學生清楚填代號／連線／填詞方式。'
    );
  }
  if (state.enhancers.balancedOptionKeys) {
    lines.push(
      '• 【正解機率平均分配】全卷單選題正確選項代碼（如 (1)~(4) 或 A~D）與是非題（○／✕）次數應盡量平均分配，同一大題內嚴禁連續 3 題以上出現相同正解代碼。'
    );
  }
  if (state.enhancers.negativeDoubleUnderline) {
    lines.push(
      '• 【否定詞雙底線提醒】凡題幹出現「不正確、錯誤、不是、沒有、不包含、最不合適」等否定詞，必須標註「雙底線」（於 Word 格式直接設定雙底線；純文字稿請明顯標示並提醒教師套用雙底線）。'
    );
  }
  lines.push('1. 每題對應明確目標。單選題只有一個最適切答案；使用「最佳」「最合適」須提供判斷準則。');
  lines.push('2. 選項語法、類型與長度盡量一致，不讓正解因特別完整、特別長而被猜出。');
  if (state.enhancers.noExtremeDistractors) {
    lines.push(
      '3. 【素養級迷思誘答規則】單選題的 3 個干擾選項，必須根據國小學生常見迷思、錯置因果或部分正確但條件不符來設計；嚴禁出現「全部禁止、永遠不可能、完全拒絕、十倍暴利、炸毀、改建煉鋼廠／重工業、把垃圾丟進海裡」等一眼即知的荒謬、反諷或道德說教選項。每個干擾項都須具備「表面看似合理」的誘答理由。'
    );
  } else {
    lines.push('3. 干擾選項根據學生可能的迷思設計，具有合理性，不用荒謬敘述充數。');
  }
  lines.push('4. 避免雙重否定、語意模糊、選項重疊、無必要的「全部皆是／以上皆非」，也不反覆用絕對詞暗示錯誤。');
  lines.push('5. 不讓其他題目或圖表洩漏答案。角色名稱前後一致，切勿誤植錯字。');
  if (state.enhancers.includeWhatIf) {
    lines.push('6. 【動態條件推論】全卷至少納入 1 題「假設條件改變（What-If）」試題，檢驗學生在改變單一變因或環境／制度條件後，能否運用教材概念推測合理結果。');
  }
  lines.push('7. 避免族群、性別、家庭、職業與城鄉刻板印象；談文化時區分歷史、傳統與當代差異。');
  lines.push('8. 若含簡答或實作題，題意、預期成果與評分準則須一致，容許有證據支持的合理替代答案。');
  lines.push('');

  // 八、學生卷與排版
  lines.push('八、學生卷與排版');
  lines.push(
    '1. 卷首完整列出設定中的學校、學年度、評量名稱、年級、領域、版本、範圍及卷首欄位。若有「分數級距」欄位，標題與各級距文字的段落一律靠左對齊儲存格左側；每一分數級距須獨立一行，不得串成同一行或置中；每行附空白方框與人數欄，格式為「□級距＿＿人」（如「□100分＿＿人」），人數留白不得預填0。'
  );
  lines.push(`2. 遵守${layoutDesc}、內文${state.bodyFontSize}號、標題及表頭${state.titleFontSize}號、${state.fontFamily.trim() || '易讀的繁體中文字體'}。`);
  lines.push('3. 每站情境下方統一標示實際配分，例如「每題2分，第4～6題3分。」。');
  lines.push('4. 題幹與選項保持同頁；閱讀短文、圖表與對應題目盡量同頁或可直接對照，不強迫學生跨頁翻找。');
  lines.push('5. 若含單選題，答案填寫括號一律放在「題號之後、題幹之前」，固定順序為「題號（　　）題幹」，例如：1-1（　　）依據資料判斷，下列哪一項最合理？不得預填答案或放在句尾。');
  lines.push('6. 學生卷不出現答案、認知層次標籤或教師用說明。');
  lines.push('7. 若可製作Word，完成可編輯版本；若無此功能，交付可貼入Word的完整內容，不提供不存在的下載連結。');
  lines.push('8. 所有學生試卷均須設定頁尾：非最後一頁中央顯示「尚有試題，請翻頁作答」；每一頁右側顯示「第X頁/共有Y頁」。最後一頁保留頁碼與總頁數，移除翻頁提示。');
  lines.push('9. 頁尾須置於真正頁尾區（Word 使用 PAGE 與 NUMPAGES 自動欄位）；若純文字呈現無法確認實體換頁，明確標註為待排版草稿，不虛填頁數。');
  if (state.enhancers.phoneticAndProperNoun) {
    lines.push(
      '10. 【低中年級／無障礙注音與私名號規格】全卷內文、情境與選項須採「國字＋標準注音」格式呈現（製作 Word 檔建議選用可正確顯示注音之標準字型如字嗨注音標楷並逐字檢查破音字讀音），且文本或對話中之人物姓名必須加上「私名號」。'
    );
  }
  lines.push('');

  // 九、完整交付成果
  lines.push('九、完整交付成果');
  lines.push('A. 教材分析與評量設計摘要：整合主軸、主要目標、配分依據及預估作答時間。');
  lines.push('B. 完整學生試卷：情境、圖表、全部試題、選項與各站配分。');
  lines.push('C. 教師答案與解析表：逐題列「題號／答案／分數／學習目標／教材出處／主要認知層次／分類依據／正解理由／干擾選項對應迷思」；非客觀題另列評分規準與部分給分。');
  lines.push('D. 雙向細目表：以「內容或學習目標×認知層次」交叉呈現題號與分數；統計列、欄的題數、分數及百分比，總分為' + state.totalScore + '分，不重複計分。');
  lines.push('E. 審題檢核表：列「面向／具體項目／符合、需修正或不適用／對應題號與證據／修正建議」，不得未檢查就全部勾符合。');
  lines.push('F. 施測後品質分析建議：說明如何檢核難度 P 值、鑑別度 D 值與誘答力；未施測前不編造任何統計數值。');
  lines.push('');

  // 十、交付前自行審題
  lines.push('十、交付前自行審題並修正');
  lines.push('1. 每題符合教材範圍與目標，情境及圖表為作答所需且未洩漏結論。');
  lines.push('2. 檢查所有干擾選項是否過於極端或荒謬，發現即重寫為合理迷思。');
  lines.push('3. 題號、學生卷、答案表與細目表完全一致；總分恰為' + state.totalScore + '分；已選題型（' + selectedTypeNames.join('、') + '）皆實質命題且未超出一題型獨大比例；認知層次依實際思考需求誠實標記。');
  lines.push('4. 檢查是否誤植錯字、表格文字是否過長被截斷、單選題是否均為「題號（　　）題幹」、正解選項代碼是否平均分配、否定詞是否加雙底線、配合／填充是否附例題、頁尾規格是否齊備。');
  lines.push('最後附簡短「審題修正摘要」及「待教師確認事項」。不得宣稱AI已保證信度與效度。');

  return { prompt: lines.join('\n'), ruleCount };
}

export function buildReviewPrompt(state) {
  const gradeText = state.grade.trim() || '指定年級';
  const subjectText = state.subject.trim() || '指定領域';
  const selectedTypeNames = normalizeQuestionTypes(state.questionTypes);

  const typeSpecificChecks = [];
  if (selectedTypeNames.includes('是非題')) {
    typeSpecificChecks.push('   - 是非題：檢查是否超過 35 字或「前半對、後半錯」複合句，且 ○／✕ 正解分布是否均衡。');
  }
  if (selectedTypeNames.includes('配合題／連連看') || selectedTypeNames.includes('選詞填充／克漏字')) {
    typeSpecificChecks.push('   - 配合／選詞題：檢查選項是否屬同類別並設多餘項，且是否已附上 1 題「（例題，不計分）」作答示範。');
  }
  if (selectedTypeNames.includes('排序／時序重組題') || selectedTypeNames.includes('填圖／圖表填空題')) {
    typeSpecificChecks.push('   - 排序／填圖題：檢查排序與填圖線索是否唯一明確、圖表未自行洩漏結論字眼。');
  }
  if (selectedTypeNames.includes('複選／多選題') || selectedTypeNames.includes('勾選題')) {
    typeSpecificChecks.push('   - 複選／勾選題：檢查是否明寫計分與漏選／錯選扣分規則，且各選項獨立無語意矛盾。');
  }
  if (
    selectedTypeNames.includes('簡答／思辨解釋題') ||
    selectedTypeNames.includes('計算與列式說明題') ||
    selectedTypeNames.includes('繪圖／作圖標示題') ||
    selectedTypeNames.includes('實作／任務設計題')
  ) {
    typeSpecificChecks.push('   - 非選／計算／作圖／實作題：檢查是否附清晰評分規準與部分給分條件，兩難情境雙方立場皆須合理。');
  }
  if (typeSpecificChecks.length === 0) {
    typeSpecificChecks.push('   - 各題題幹不可冗長或含雙重否定，若有請精簡為清晰句型。');
  }
  if (state.enhancers?.balancedOptionKeys) {
    typeSpecificChecks.push('   - 正解機率分布：檢查單選題與是非題正解代碼是否大致平均，若連 3 題以上同答案請微調選項順序。');
  }
  if (state.enhancers?.negativeDoubleUnderline) {
    typeSpecificChecks.push('   - 否定詞檢核：檢查題幹中的「不正確、錯誤、沒有、不包含」等否定字眼是否已標註雙底線提醒。');
  }
  if (state.enhancers?.phoneticAndProperNoun) {
    typeSpecificChecks.push('   - 注音與私名號：逐字檢查多音字／破音字注音是否正確，以及所有人物姓名是否皆加上私名號。');
  }

  return [
    `請暫時跳脫出題者身分，專職擔任「台灣國小教育階段的${gradeText}${subjectText}校內審題暨素養評量專業委員」。`,
    '我將貼上剛剛 AI 生成的國小試卷初稿（或我自行編輯後的版本），請你忽略原本的認知層次百分比目標限制，針對整份試卷進行嚴格把關，找出「表面看起來很完整，但實際給國小學生施測時會失真、送分、超齡閱讀負荷或違反校內檢核規則」的問題，並直接給出修訂版本。',
    '',
    '請逐題檢查以下 6 項重點：',
    '1. 【抓出極端與送分干擾項（最高優先）】',
    '   逐題檢查單選題與配合題的錯誤選項：凡是出現反諷、道德說教、絕對詞（全部、永遠、完全、任何、十倍暴利、炸毀、改建煉鋼廠、倒垃圾進海裡）、或與題幹時代／類別差距過大而能秒刪的選項，一律標記並重寫為「表面看似合理、對應學生真實迷思或錯置因果」的誘答選項。',
    '',
    '2. 【檢查圖表與短文是否『照抄洩題』或『名實不符』】',
    '   - 檢查表格與示意圖：是否把題幹的方位、地名或關鍵結論直接寫在表頭或圖例上，導致學生不理解概念就能做字面配對？若有，請修改圖表呈現方式（例如隱藏方位／改用代號或純特徵數據）。',
    '   - 檢查閱讀短文題組：短文底下的題目是否真的都出現在短文裡，還是有些選項突然跳回短文沒提過的課本人物／概念？若有，請補強短文或清楚標示作答依據。',
    '',
    '3. 【認知層次『防灌水』誠實校對】',
    '   重新檢視每一題實際解題歷程：凡答案可以直接在短文或表格字面上找到者，一律誠實降回「記憶」或「理解」；僅對需要跨線索推理、數值換算或條件改變推演者保留「應用／分析」；「評鑑」只留給具備兩難權衡與準則理由的題目。列出需要校正標籤的題號（不強求湊成 0% 誤差）。',
    '',
    `4. 【多元題型專項體檢（已選題型：${selectedTypeNames.join('、')}）】`,
    ...typeSpecificChecks,
    '',
    '5. 【排版與細節除錯】',
    `   逐字核對：角色姓名是否前後一致（無誤植錯字）、表格欄位文字是否過長或有斷字漏字、單選題是否均為「題號（　　）題幹」、總分是否精確等於 ${state.totalScore} 分、頁尾翻頁提示是否正確。`,
    '',
    '6. 【輸出格式要求】',
    '   請先列出「一、國小專業審題修正對照表（題號／原問題類型／修正前／修正後／修正理由）」，再輸出「二、修訂後可直接貼入 Word 的乾淨試卷與更新後雙向細目表」。',
    '',
    '（請在下方貼上第一輪生成的試卷內容後送出）',
  ].join('\n');
}
