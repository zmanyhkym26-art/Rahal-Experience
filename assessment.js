/* Pure rating and answer presentation, adapted from Rahal V2.1. */
(()=>{
  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(items, seed) {
    const arr = (items || []).slice();
    const rnd = mulberry32(hashSeed(String(seed)));
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; }
    return arr;
  }
  function normalizeAnswer(value) {
    return String(value == null ? '' : value).normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?؟،,;؛]/g, '');
  }
  function localDateKey(date) {
    const d = date instanceof Date ? date : new Date(date || Date.now());
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function addDays(dayKey, n) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dayKey));
    const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date();
    d.setDate(d.getDate() + Number(n || 0));
    return localDateKey(d);
  }
  function computeStreak(dayKeys, todayKey) {
    const days = new Set((dayKeys || []).map(String));
    if (!days.size) return 0;
    const countEnding = end => { let n = 0; let cur = end; while (days.has(cur)) { n++; cur = addDays(cur, -1); } return n; };
    if (days.has(todayKey)) return countEnding(todayKey);
    const yesterday = addDays(todayKey, -1);
    return days.has(yesterday) ? countEnding(yesterday) : 0;
  }

  function getShuffledOptions(question, seed) { return shuffle(question.options || [], String(seed) + ':options:' + question.id); }
  function getShuffledTokens(question, seed) { return shuffle(question.tokens || [], String(seed) + ':tokens:' + question.id); }
  function getShuffledRights(question, seed) {
    const rights = (question.pairs || []).map(p => ({ id: p.right, text: p.right }));
    return shuffle(rights, String(seed) + ':rights:' + question.id);
  }
  function getShuffledStrokes(strokes, seed) { return shuffle(strokes || [], String(seed) + ':strokes'); }
  function correctOptionIndex(question, seed) { return getShuffledOptions(question, seed).findIndex(o => o.id === question.correctOptionId); }

  function evaluateDialogue(question, selections) {
    const sel = selections || {};
    const turns = question.turns || [];
    const details = turns.map((t, i) => ({ turn: i, selectedOptionId: sel[i] == null ? null : sel[i], correct: sel[i] != null && sel[i] === t.correctOptionId }));
    const firstWrong = details.findIndex(d => !d.correct);
    return { correct: turns.length > 0 && firstWrong === -1, turns: details, firstWrongTurn: firstWrong === -1 ? null : firstWrong };
  }

  /** Evaluate a question from stable ids, never from DOM position. */
  function evaluate(question, response) {
    const r = response || {};
    switch (question.type) {
      case 'choice': case 'listening': case 'comprehension': case 'conversation':
        return { correct: !!r.selectedOptionId && r.selectedOptionId === question.correctOptionId };
      case 'dialogue':
        return { correct: evaluateDialogue(question, r.dialogueSelections || {}).correct };
      case 'order': {
        const given = r.orderedTokens || []; const wanted = question.correctOrder || [];
        return { correct: given.length === wanted.length && given.every((x, i) => x === wanted[i]) };
      }
      case 'matching': {
        const pairs = question.pairs || []; const map = r.matching || {}; const keys = Object.keys(map);
        return { correct: keys.length === pairs.length && pairs.every(p => map[p.left] === p.right) && keys.every(k => pairs.some(p => p.left === k)) };
      }
      case 'writing': {
        const accepted = (question.acceptedAnswers && question.acceptedAnswers.length ? question.acceptedAnswers : [question.answer || '']).map(normalizeAnswer);
        return { correct: accepted.includes(normalizeAnswer(r.writing)) };
      }
      default: return { correct: false };
    }
  }

  /** Independent vs assisted reward. Opening a listening transcript or a hint makes the answer assisted. */
  function celebrationStars(input) {
    const correct = input.correct || 0; const total = input.total || 0; const independent = input.independent || 0;
    if (!correct || !total) return 0;
    if (correct >= total) return independent >= correct ? 3 : 2;
    return (correct / total) >= 0.6 ? 2 : 1;
  }
  function strokeOrderCheck(strokes, placed, candidateId) {
    const list = strokes || []; const idx = (placed || []).length; const expected = list[idx] ? list[idx].id : null;
    const correct = expected !== null && expected === candidateId; const nextIndex = correct ? idx + 1 : idx;
    return { correct, expectedId: expected, nextIndex, completed: correct && nextIndex >= list.length };
  }
  function evaluateTone(item, tone) { return { correct: Number(tone) === Number(item && item.tone) }; }

  function pickLoc(value, lang) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value.ar || value.en || value.zh || '';
  }
  /** Localized, response-specific explanation for why an answer is not the best fit. */
  function explainMistake(question, response, uiLang) {
    const lang = uiLang || 'ar'; const r = response || {};
    const tip = pickLoc(question.explain, lang);
    const type = question.type;
    if (type === 'dialogue') {
      const ev = evaluateDialogue(question, r.dialogueSelections || {});
      const i = ev.firstWrongTurn == null ? 0 : ev.firstWrongTurn;
      const turn = (question.turns || [])[i] || { options: [] };
      const selId = ev.turns[i] ? ev.turns[i].selectedOptionId : null;
      const sel = (turn.options || []).find(o => o.id === selId);
      const cor = (turn.options || []).find(o => o.id === turn.correctOptionId);
      const custom = turn.mistakes && turn.mistakes[selId];
      const reason = custom ? pickLoc(custom, lang) : ({
        ar: 'في هذه الخطوة من المحادثة، الردّ الأنسب هو «' + (cor ? cor.text : '') + '» لا «' + (sel ? sel.text : '…') + '».',
        en: 'At this dialogue turn, the most fitting reply is “' + (cor ? cor.text : '') + '”, not “' + (sel ? sel.text : '…') + '”.',
        zh: '在这个对话回合中，更合适的回答是“' + (cor ? cor.text : '') + '”，而不是“' + (sel ? sel.text : '…') + '”。'
      })[lang] || '';
      return { kind: 'dialogue', turn: i, selectedText: sel ? sel.text : '', correctText: cor ? cor.text : '', reason, tip: pickLoc(turn.explain, lang) || tip };
    }
    if (type === 'choice' || type === 'listening' || type === 'comprehension' || type === 'conversation') {
      const sel = (question.options || []).find(o => o.id === r.selectedOptionId);
      const cor = (question.options || []).find(o => o.id === question.correctOptionId);
      const custom = question.mistakes && question.mistakes[r.selectedOptionId];
      const reason = custom ? pickLoc(custom, lang) : ({
        ar: 'اخترت «' + (sel ? sel.text : '…') + '»، لكن الإجابة الأدق هي «' + (cor ? cor.text : '…') + '».',
        en: 'You chose “' + (sel ? sel.text : '…') + '”, but the best answer is “' + (cor ? cor.text : '…') + '”.',
        zh: '你选了“' + (sel ? sel.text : '…') + '”，但最合适的答案是“' + (cor ? cor.text : '…') + '”。'
      })[lang] || '';
      return { kind: 'choice', selectedText: sel ? sel.text : '', correctText: cor ? cor.text : '', reason, tip };
    }
    if (type === 'order') {
      const given = r.orderedTokens || []; const wanted = question.correctOrder || [];
      let i = 0; while (i < wanted.length && i < given.length && given[i] === wanted[i]) i++;
      if (i >= wanted.length) i = Math.max(0, wanted.length - 1);
      const expected = wanted[i] || ''; const got = given[i] == null ? null : given[i];
      const reason = got == null ? ({
        ar: 'الترتيب توقف عند الموضع ' + (i + 1) + '؛ الكلمة التالية هي «' + expected + '».',
        en: 'The order stops at position ' + (i + 1) + '; the next word is “' + expected + '”.',
        zh: '顺序在第 ' + (i + 1) + ' 位中断；下一个词应是“' + expected + '”。'
      })[lang] : ({
        ar: 'عند الموضع ' + (i + 1) + ' وضعت «' + got + '»، لكن الترتيب الصحيح يضع «' + expected + '» هنا.',
        en: 'At position ' + (i + 1) + ' you put “' + got + '”, but the correct order puts “' + expected + '” here.',
        zh: '第 ' + (i + 1) + ' 位你放了“' + got + '”，但正确顺序这里应是“' + expected + '”。'
      })[lang];
      return { kind: 'order', position: i, expected, got, reason, tip };
    }
    if (type === 'matching') {
      const map = r.matching || {}; const pairs = question.pairs || [];
      const wrong = [];
      pairs.forEach(p => { if (map[p.left] !== p.right) wrong.push({ left: p.left, given: map[p.left] == null ? null : map[p.left], correct: p.right }); });
      Object.keys(map).forEach(k => { if (!pairs.some(p => p.left === k)) wrong.push({ left: k, given: map[k], correct: null }); });
      const first = wrong[0] || { left: '', given: null, correct: '' };
      const reason = ({
        ar: 'المطابقة ليست دقيقة: «' + first.left + '» تعني «' + (first.correct || '') + '» لا «' + (first.given == null ? 'دون配对' : first.given) + '».',
        en: 'The matching is not accurate: “' + first.left + '” means “' + (first.correct || '') + '”, not “' + (first.given == null ? 'unmatched' : first.given) + '”.',
        zh: '配对不准确：“' + first.left + '”的意思是“' + (first.correct || '') + '”，而不是“' + (first.given == null ? '未匹配' : first.given) + '”。'
      })[lang];
      return { kind: 'matching', wrong, reason, tip };
    }
    if (type === 'writing') {
      const raw = String(r.writing == null ? '' : r.writing).trim();
      const accepted = (question.acceptedAnswers && question.acceptedAnswers.length ? question.acceptedAnswers : [question.answer || '']);
      const target = accepted[0];
      const bare = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const acceptedBare = accepted.map(a => bare(a));
      let issue = 'spelling'; let reason = '';
      if (acceptedBare.includes(bare(raw)) && !accepted.map(normalizeAnswer).includes(normalizeAnswer(raw))) issue = 'tone';
      if (issue === 'tone') {
        reason = ({
          ar: 'الحروف صحيحة، لكن النغمة أو علامة Pinyin غير صحيحة: «' + raw + '». الصحيح «' + target + '».',
          en: 'The letters are right, but the tone mark is not: “' + raw + '”. The correct form is “' + target + '”.',
          zh: '字母正确，但声调不对：“' + raw + '”。正确写法是“' + target + '”。'
        })[lang];
      } else if (question.lang === 'zh' && !/^[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s0-9]+$/.test(raw)) {
        reason = ({
          ar: 'الرمز المكتوب لا يطابق المطلوب. المطلوب: «' + target + '».',
          en: 'The written character does not match. The target is “' + target + '”.',
          zh: '所写汉字与目标不符。目标是“' + target + '”。'
        })[lang];
      } else {
        let i = 0; while (i < raw.length && i < target.length && raw[i].toLowerCase() === target[i].toLowerCase()) i++;
        reason = ({
          ar: 'راجع الحروف: كتبت «' + raw + '»، والمطلوب «' + target + '». اختلفت الكتابة عند الحرف رقم ' + (i + 1) + '.',
          en: 'Check the letters: you wrote “' + raw + '”, the target is “' + target + '”. The spelling differs at letter ' + (i + 1) + '.',
          zh: '检查字母：你写了“' + raw + '”，正确是“' + target + '”。第 ' + (i + 1) + ' 个字母开始不同。'
        })[lang];
      }
      return { kind: 'writing', issue, reason, tip };
    }
    return { kind: 'generic', reason: tip || '', tip };
  }

 globalThis.Assessment={shuffle,normalizeAnswer,localDateKey,getShuffledOptions,evaluate,evaluateDialogue,explainMistake,strokeOrderCheck,evaluateTone,celebrationStars};})();