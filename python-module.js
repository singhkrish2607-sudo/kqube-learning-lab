// ==================== PYTHON PRACTICE MODULE (COMPLETE IMPLEMENTATION) ====================
// Sourced strictly from Data_Analysis_Day6.pptx, Data_Analysis_Day7.pptx, Data_Analysis_Day8.pptx.
// Requires data-python-curriculum.js (PYTHON_DATASETS, PYTHON_CURRICULUM, PYTHON_CHALLENGES, PYTHON_INTERVIEW_FAQ)
// and data-python-questions.js (PYTHON_QUESTIONS) loaded prior to this file.

const PYTHON_NAV_ITEMS = [
  { id: 'py-learn', label: 'Learn Python', icon: 'book-open' },
  { id: 'py-playground', label: 'Python Playground', icon: 'terminal' },
  { id: 'py-practice', label: 'Practice Questions', icon: 'code-2' },
  { id: 'py-levels', label: 'Level-Wise Practice', icon: 'layers' },
  { id: 'py-datasets', label: 'Dataset & Library Explorer', icon: 'folder-open' },
  { id: 'py-domains', label: 'Domain-Based Practice', icon: 'briefcase' },
  { id: 'py-challenges', label: 'Python Challenges', icon: 'trophy' },
  { id: 'py-interview', label: 'Interview Preparation', icon: 'target' },
  { id: 'py-assessment', label: 'Self Assessment', icon: 'clipboard-check' },
  { id: 'py-progress', label: 'My Progress', icon: 'bar-chart-3' },
  { id: 'py-resources', label: 'Python Resources', icon: 'file-text' }
];

// View-local UI state
let PY_LEARN_SEARCH = '';
let PY_LEARN_FILTER = 'all';
let PY_LEARN_LEVEL_FILTER = 'all';
let PY_LEARN_MOBILE_TOPICS_OPEN = false;
let ACTIVE_PYTHON_TOPIC_ID = (typeof PYTHON_CURRICULUM !== 'undefined' && PYTHON_CURRICULUM[0]?.id) || 'py-d6-m1';
let ACTIVE_PYTHON_QUESTION_ID = null;
let PY_PRAC_VIEW = 'all'; // all | topics | datasets | progress
let PY_PRAC_DS = 'sales_csv';
let PY_PRAC_DS_PREVIEW_FILE = null;
let PY_ACTIVE_LEVEL = 1;
let PY_PG_DATASET = 'sales_csv';
let PY_PG_CODE = '';
let PY_INT_FAQ_LEVEL = 'All';
let PY_CHALLENGE_ID = (typeof PYTHON_CHALLENGES !== 'undefined' && PYTHON_CHALLENGES[0]?.id) || 'py-ch-d6';
let PY_ASSESS_SESSION = null;
let PY_PRAC_FILTERS = { level: 'all', topic: 'all', difficulty: 'all', dataset: 'all', status: 'all', search: '' };
const PY_SELECTED_OPT = {}; // ephemeral MCQ radio selection per question

function pythonIconSvg(cls = 'w-6 h-6') {
  return `<svg viewBox="0 0 64 64" fill="none" class="${cls}" aria-hidden="true">
    <path d="M31.7 8C19.6 8 20.4 13.2 20.4 13.2L20.4 18.6H32V20.3H15.8C15.8 20.3 8 19.4 8 31.6C8 43.8 14.8 43.4 14.8 43.4H18.9V37.6C18.9 37.6 18.7 30.8 25.6 30.8H37.1C37.1 30.8 43.5 30.9 43.5 24.6V14.3C43.5 14.3 44.5 8 31.7 8ZM25.4 11.7C26.6 11.7 27.6 12.7 27.6 13.9C27.6 15.1 26.6 16.1 25.4 16.1C24.2 16.1 23.2 15.1 23.2 13.9C23.2 12.7 24.2 11.7 25.4 11.7Z" fill="#38bdf8"/>
    <path d="M32.3 56C44.4 56 43.6 50.8 43.6 50.8L43.6 45.4H32V43.7H48.2C48.2 43.7 56 44.6 56 32.4C56 20.2 49.2 20.6 49.2 20.6H45.1V26.4C45.1 26.4 45.3 33.2 38.4 33.2H26.9C26.9 33.2 20.5 33.1 20.5 39.4V49.7C20.5 49.7 19.5 56 32.3 56ZM38.6 52.3C37.4 52.3 36.4 51.3 36.4 50.1C36.4 48.9 37.4 47.9 38.6 47.9C39.8 47.9 40.8 48.9 40.8 50.1C40.8 51.3 39.8 52.3 38.6 52.3Z" fill="#fbbf24"/>
  </svg>`;
}

// ==================== SAFE PYTHON SYNTAX HIGHLIGHTER ====================
function highlightPython(code) {
  const esc = String(code || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const tokenRe = /(#[^\n]*|'''[\s\S]*?'''|"""[\s\S]*?"""|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield)\b|\b(?:print|len|type|int|float|str|bool|list|tuple|dict|set|range|sum|min|max|abs|round|sorted|enumerate|np|pd|plt|df)\b)/g;
  return esc.replace(tokenRe, (tok) => {
    if (tok.startsWith('#')) return `<span class="sql-cmt">${tok}</span>`;
    if (tok.startsWith("'") || tok.startsWith('"')) return `<span class="sql-str">${tok}</span>`;
    if (/^(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield)$/.test(tok)) {
      return `<span class="sql-kw">${tok}</span>`;
    }
    return `<span class="sql-fn">${tok}</span>`;
  });
}

function renderPythonCodeBlock(code, label = 'Python', extraActionsHtml = '') {
  return `<div class="code-block-wrap sql-code-surface">
    <div class="code-block-header">
      <span class="font-mono font-semibold text-amber-300">${escapeHtml(label)}</span>
      <div class="flex items-center gap-1.5">
        ${extraActionsHtml}
        <button onclick="copyFromAttr(this)" data-copy="${escapeAttr(code)}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium flex items-center gap-1 transition">
          <i data-lucide="copy" class="w-3 h-3"></i> Copy Code
        </button>
      </div>
    </div>
    <pre><code>${highlightPython(code)}</code></pre>
  </div>`;
}

function handlePythonEditorKey(e, editorId, linesId, runFn) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const ta = e.target;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    ta.value = ta.value.slice(0, start) + '    ' + ta.value.slice(end);
    ta.selectionStart = ta.selectionEnd = start + 4;
    updateLineNumbers(editorId, linesId);
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    if (typeof runFn === 'function') runFn();
  }
}

// ==================== ISOLATED PYODIDE WEB WORKER ENGINE ====================
let PY_WORKER = null;
let PY_WORKER_READY = false;
let PY_WORKER_REQ_ID = 0;
let PY_RUN_QUEUE = Promise.resolve();
const PY_EXEC_TIMEOUT_MS = 5000;
const PY_INIT_TIMEOUT_MS = 45000;

function terminatePythonWorker() {
  if (PY_WORKER) {
    try { PY_WORKER.terminate(); } catch (_) {}
  }
  PY_WORKER = null;
  PY_WORKER_READY = false;
}

function ensurePythonWorker() {
  if (PY_WORKER) return PY_WORKER;
  PY_WORKER = new Worker('py-worker.js');
  PY_WORKER_READY = false;
  return PY_WORKER;
}

function runPythonSandboxed(code, testCode = '', opts = {}) {
  const onStatus = opts.onStatus || null;
  const preloadPkgs = opts.preloadPkgs || [];
  const task = () => new Promise((resolve) => {
    const id = ++PY_WORKER_REQ_ID;
    let settled = false;
    let initTimer = null;
    let execTimer = null;

    let worker;
    try {
      worker = ensurePythonWorker();
    } catch (err) {
      resolve({
        ok: false, stdout: '', stderr: err?.message || String(err), images: [],
        errorType: 'WorkerError', error: 'Unable to start isolated Python Web Worker.',
        testPassed: false, testResults: [], ms: '0.0'
      });
      return;
    }

    const cleanup = () => {
      if (initTimer) clearTimeout(initTimer);
      if (execTimer) clearTimeout(execTimer);
      worker.removeEventListener('message', onMsg);
      worker.removeEventListener('error', onErr);
    };

    const armInitWatchdog = (ms = PY_INIT_TIMEOUT_MS) => {
      if (initTimer) clearTimeout(initTimer);
      initTimer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        terminatePythonWorker();
        resolve({
          ok: false, stdout: '', stderr: 'TimeoutError: Python runtime / library download timed out.',
          images: [], errorType: 'TimeoutError',
          error: 'Python runtime or library initialization timed out. Please check network connection and retry.',
          testPassed: false, testResults: [], ms: String(ms)
        });
      }, ms);
    };

    const armExecWatchdog = () => {
      if (initTimer) { clearTimeout(initTimer); initTimer = null; }
      if (execTimer) clearTimeout(execTimer);
      execTimer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        terminatePythonWorker();
        resolve({
          ok: false, stdout: '', stderr: 'TimeoutError: Execution stopped after 4.5s limit (infinite loop or excessive work).',
          images: [], errorType: 'TimeoutError',
          error: 'Execution stopped after 5s timeout limit (infinite loop protection). Sandbox worker was safely restarted.',
          testPassed: false, testResults: [], ms: String(PY_EXEC_TIMEOUT_MS)
        });
      }, PY_EXEC_TIMEOUT_MS);
    };

    const onMsg = (e) => {
      const msg = e.data || {};
      if (msg.type === 'status') {
        if (msg.phase === 'loading_packages') {
          armInitWatchdog(PY_INIT_TIMEOUT_MS);
          if (onStatus) onStatus(`Loading packages (${(msg.packages || []).join(', ')})...`);
        } else if (msg.phase === 'executing') {
          armExecWatchdog();
          if (onStatus) onStatus('Running Python code...');
        }
        return;
      }
      if (msg.id !== id) return;
      if (msg.type === 'result') {
        settled = true;
        PY_WORKER_READY = true;
        cleanup();
        resolve(msg.data);
      } else if (msg.type === 'error') {
        settled = true;
        cleanup();
        resolve({
          ok: false, stdout: '', stderr: msg.error || 'Worker execution error',
          images: [], errorType: 'RuntimeError', error: msg.error || 'Worker error',
          testPassed: false, testResults: [], ms: '0.0'
        });
      }
    };

    const onErr = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      terminatePythonWorker();
      resolve({
        ok: false, stdout: '', stderr: err?.message || 'Web Worker crashed cleanly',
        images: [], errorType: 'WorkerCrash',
        error: err?.message || 'Python worker stopped unexpectedly and has been reset.',
        testPassed: false, testResults: [], ms: '0.0'
      });
    };

    worker.addEventListener('message', onMsg);
    worker.addEventListener('error', onErr);
    if (onStatus) onStatus(PY_WORKER_READY ? 'Preparing sandbox...' : 'Initializing Pyodide CPython WASM...');
    armInitWatchdog(PY_INIT_TIMEOUT_MS);
    worker.postMessage({ id, action: 'run', code, testCode, preloadPkgs });
  });

  const p = PY_RUN_QUEUE.then(task, task);
  PY_RUN_QUEUE = p.catch(() => {});
  return p;
}

function renderPythonOutputHtml(res, showTests = false) {
  if (!res) return '';
  const statusBar = res.ok
    ? `<div class="flex items-center justify-between text-[11px] text-slate-400 mb-2">
        <span class="text-emerald-400 font-semibold flex items-center gap-1"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Executed Cleanly</span>
        <span>${escapeHtml(res.ms || '0')} ms • CPython 3.12 (Pyodide Worker)</span>
      </div>`
    : `<div class="flex items-center justify-between text-[11px] text-rose-400 mb-2">
        <span class="font-semibold flex items-center gap-1"><i data-lucide="alert-octagon" class="w-3.5 h-3.5"></i> ${escapeHtml(res.errorType || 'Execution Error')}</span>
        <span>${escapeHtml(res.ms || '0')} ms</span>
      </div>`;

  const stdoutHtml = res.stdout && res.stdout.trim() !== ''
    ? `<div class="rounded-lg bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-slate-100 whitespace-pre-wrap overflow-x-auto">${escapeHtml(res.stdout)}</div>`
    : (res.ok && (!res.images || !res.images.length) ? `<div class="rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2 text-xs text-slate-400 italic">(Program finished with no printed output.)</div>` : '');

  const errHtml = !res.ok
    ? `<div class="mt-2 rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 font-mono text-xs text-rose-300 whitespace-pre-wrap overflow-x-auto">${escapeHtml(res.stderr || res.error || 'Error')}</div>`
    : '';

  const chartsHtml = (res.images && res.images.length)
    ? `<div class="mt-3 space-y-2">
        ${res.images.map((b64, i) => `
          <div class="rounded-xl bg-white p-2.5 border border-slate-700 inline-block max-w-full">
            <div class="text-[10px] font-semibold text-slate-600 mb-1">Matplotlib Figure ${res.images.length > 1 ? i + 1 : ''}</div>
            <img src="data:image/png;base64,${b64}" alt="Matplotlib Output Chart" class="max-w-full h-auto rounded" />
          </div>`).join('')}
      </div>`
    : '';

  const testsHtml = (showTests && res.testResults && res.testResults.length)
    ? `<div class="mt-3 space-y-1.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Validation Test Cases (${res.testResults.filter(t => t.passed).length}/${res.testResults.length} passed)</div>
        ${res.testResults.map(tc => `
          <div class="flex items-start justify-between gap-2 px-3 py-2 rounded-lg text-xs border ${tc.passed ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300' : 'bg-rose-500/10 border-rose-500/25 text-rose-300'}">
            <span class="font-medium">${tc.passed ? '✓' : '✗'} ${escapeHtml(tc.name)}</span>
            ${tc.detail ? `<span class="text-[11px] opacity-85 text-right">${escapeHtml(tc.detail)}</span>` : ''}
          </div>`).join('')}
      </div>`
    : '';

  return statusBar + stdoutHtml + errHtml + chartsHtml + testsHtml;
}

function classifyPythonSkill(pct) {
  if (pct <= 40) return 'Beginner – Needs Improvement';
  if (pct <= 60) return 'Developing – Basic Knowledge';
  if (pct <= 75) return 'Intermediate – Good Understanding';
  if (pct <= 90) return 'Advanced – Strong Python Skills';
  return 'Expert – Excellent Performance';
}

// ==================== PYTHON METRICS & PROGRESS PERSISTENCE ====================
function getPythonCurriculumSafe() { return typeof PYTHON_CURRICULUM !== 'undefined' ? PYTHON_CURRICULUM : []; }
function getPythonQuestionsSafe() { return typeof PYTHON_QUESTIONS !== 'undefined' ? PYTHON_QUESTIONS : []; }
function getPythonDatasetsSafe() { return typeof PYTHON_DATASETS !== 'undefined' ? PYTHON_DATASETS : {}; }
function getPythonChallengesSafe() { return typeof PYTHON_CHALLENGES !== 'undefined' ? PYTHON_CHALLENGES : []; }
function getPythonFaqSafe() { return typeof PYTHON_INTERVIEW_FAQ !== 'undefined' ? PYTHON_INTERVIEW_FAQ : []; }

function getPythonMetrics() {
  const curr = getPythonCurriculumSafe();
  const qs = getPythonQuestionsSafe();
  const validIds = new Set(qs.map(q => q.id));
  const pyResults = STATE.pythonQuestionResults || {};

  const totalTopics = curr.length;
  const completedTopics = (STATE.pythonCompletedTopics || []).filter(tid => curr.some(c => c.id === tid)).length;
  const totalQuestions = qs.length;

  let attempted = 0, correct = 0, partial = 0, incorrect = 0;
  let totalSubmissions = 0, correctSubmissions = 0;
  validIds.forEach(qid => {
    const r = pyResults[qid];
    if (!r) return;
    attempted++;
    if (r.status === 'correct') correct++;
    else if (r.status === 'partial') partial++;
    else incorrect++;
    const subCount = Math.max(1, Number(r.attempts || 1));
    const okSub = typeof r.correctSubmissions === 'number'
      ? Math.min(subCount, r.correctSubmissions)
      : (r.status === 'correct' ? 1 : 0);
    totalSubmissions += subCount;
    correctSubmissions += okSub;
  });

  const remaining = Math.max(0, totalQuestions - correct);
  const completionPct = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
  const accuracy = totalSubmissions > 0 ? Math.round((correctSubmissions / totalSubmissions) * 100) : 0;

  const topicStats = {};
  curr.forEach(c => {
    topicStats[c.topicTag] = {
      level: c.level, levelName: c.levelName, moduleId: c.id, slides: c.slides, sourceFile: c.sourceFile,
      total: 0, attempted: 0, correct: 0, solved: 0, remaining: 0,
      partial: 0, incorrect: 0, totalSubmissions: 0, correctSubmissions: 0,
      completionPct: 0, accuracyPct: 0
    };
  });
  qs.forEach(q => {
    if (!topicStats[q.topic]) {
      topicStats[q.topic] = {
        level: q.level, levelName: q.levelName, moduleId: q.topicModuleId,
        total: 0, attempted: 0, correct: 0, solved: 0, remaining: 0,
        partial: 0, incorrect: 0, totalSubmissions: 0, correctSubmissions: 0,
        completionPct: 0, accuracyPct: 0
      };
    }
    const ts = topicStats[q.topic];
    ts.total++;
    const r = pyResults[q.id];
    if (r) {
      ts.attempted++;
      if (r.status === 'correct') { ts.correct++; ts.solved++; }
      else if (r.status === 'partial') ts.partial++;
      else ts.incorrect++;
      const subCount = Math.max(1, Number(r.attempts || 1));
      const okSub = typeof r.correctSubmissions === 'number' ? Math.min(subCount, r.correctSubmissions) : (r.status === 'correct' ? 1 : 0);
      ts.totalSubmissions += subCount;
      ts.correctSubmissions += okSub;
    }
  });
  Object.values(topicStats).forEach(ts => {
    ts.remaining = Math.max(0, ts.total - ts.solved);
    ts.completionPct = ts.total > 0 ? Math.round((ts.solved / ts.total) * 100) : 0;
    ts.accuracyPct = ts.totalSubmissions > 0 ? Math.round((ts.correctSubmissions / ts.totalSubmissions) * 100) : 0;
  });

  const difficultyStats = {};
  ['Very Easy', 'Easy', 'Medium', 'Intermediate', 'Hard', 'Advanced'].forEach(d => {
    difficultyStats[d] = { total: 0, attempted: 0, solved: 0, remaining: 0, totalSubmissions: 0, correctSubmissions: 0, completionPct: 0, accuracyPct: 0 };
  });
  qs.forEach(q => {
    const d = q.difficulty || 'Medium';
    if (!difficultyStats[d]) difficultyStats[d] = { total: 0, attempted: 0, solved: 0, remaining: 0, totalSubmissions: 0, correctSubmissions: 0, completionPct: 0, accuracyPct: 0 };
    const ds = difficultyStats[d];
    ds.total++;
    const r = pyResults[q.id];
    if (r) {
      ds.attempted++;
      if (r.status === 'correct') ds.solved++;
      const subCount = Math.max(1, Number(r.attempts || 1));
      const okSub = typeof r.correctSubmissions === 'number' ? Math.min(subCount, r.correctSubmissions) : (r.status === 'correct' ? 1 : 0);
      ds.totalSubmissions += subCount;
      ds.correctSubmissions += okSub;
    }
  });
  Object.values(difficultyStats).forEach(ds => {
    ds.remaining = Math.max(0, ds.total - ds.solved);
    ds.completionPct = ds.total > 0 ? Math.round((ds.solved / ds.total) * 100) : 0;
    ds.accuracyPct = ds.totalSubmissions > 0 ? Math.round((ds.correctSubmissions / ds.totalSubmissions) * 100) : 0;
  });

  const weakTopics = Object.entries(topicStats)
    .filter(([, s]) => s.attempted > 0 && s.accuracyPct < 70)
    .map(([t, s]) => ({ topic: t, acc: s.accuracyPct }));
  const strongTopics = Object.entries(topicStats)
    .filter(([, s]) => s.attempted > 0 && s.accuracyPct >= 75)
    .map(([t, s]) => ({ topic: t, acc: s.accuracyPct }));

  const hasContent = totalTopics > 0 || totalQuestions > 0;
  return {
    validIds, totalTopics, completedTopics, totalQuestions,
    attempted, correct, remaining, partial, incorrect,
    totalSubmissions, correctSubmissions, completionPct, accuracy,
    skillLevel: classifyPythonSkill(Math.round((completionPct + accuracy) / 2)),
    hasContent,
    statusLabel: hasContent ? (attempted > 0 || completedTopics > 0 ? 'In Progress' : 'Ready to Start') : 'Content Coming Soon',
    topicStats, difficultyStats, weakTopics, strongTopics
  };
}

function recordPythonQuestionResult(q, isCorrect, lastCode, selectedOpt = null) {
  syncLatestUserProgress();
  STATE.pythonQuestionResults = STATE.pythonQuestionResults || {};
  const existing = STATE.pythonQuestionResults[q.id];
  const wasSolved = existing?.status === 'correct';
  const nowIso = new Date().toISOString();
  const prevAttempts = existing?.attempts || 0;
  const prevCorrectSubs = typeof existing?.correctSubmissions === 'number' ? existing.correctSubmissions : (wasSolved ? 1 : 0);

  const finalStatus = (wasSolved || isCorrect) ? 'correct' : 'incorrect';
  const marks = q.marks || 10;
  const score = finalStatus === 'correct' ? marks : (existing?.score || 0);

  STATE.pythonQuestionResults[q.id] = {
    status: finalStatus,
    latestStatus: isCorrect ? 'correct' : 'incorrect',
    score,
    maxMarks: marks,
    attempts: prevAttempts + 1,
    correctSubmissions: prevCorrectSubs + (isCorrect ? 1 : 0),
    lastCode: lastCode !== undefined ? lastCode : (existing?.lastCode || ''),
    selectedOption: selectedOpt !== null ? selectedOpt : (existing?.selectedOption ?? null),
    firstSolvedAt: existing?.firstSolvedAt || (isCorrect ? nowIso : null),
    updatedAt: nowIso
  };

  const today = nowIso.slice(0, 10);
  STATE.dailyStats = STATE.dailyStats || {};
  const ds = STATE.dailyStats[today] || { activities: 0, sqlSolved: 0, pythonSolved: 0 };
  if (!wasSolved && isCorrect) ds.pythonSolved = (ds.pythonSolved || 0) + 1;
  STATE.dailyStats[today] = ds;

  logActivity(
    'py-question',
    `${isCorrect ? 'Solved' : 'Attempted'} ${q.id.toUpperCase()}: ${q.title}`,
    `${q.topic} (${isCorrect ? marks : 0}/${marks})`,
    'python'
  );
  saveState();
}

function renderPythonShellHeader(title, subtitle, rightHtml = '') {
  return `
    <div class="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-sky-500/10 to-slate-900/60 border border-amber-500/25 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl bg-slate-900/80 border border-amber-500/30 flex items-center justify-center shrink-0">
          ${pythonIconSvg('w-7 h-7')}
        </div>
        <div class="min-w-0">
          <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-400">KQube Python Practice Environment • Day 6–8 PPT Curriculum</div>
          <h2 class="text-lg sm:text-xl font-bold mt-0.5">${escapeHtml(title)}</h2>
          <p class="text-xs text-slate-300 mt-0.5">${escapeHtml(subtitle)}</p>
        </div>
      </div>
      ${rightHtml ? `<div class="flex flex-wrap items-center gap-2 shrink-0">${rightHtml}</div>` : ''}
    </div>`;
}

// ==================== 1. LEARN PYTHON ====================
function getActivePythonTopic() {
  const curr = getPythonCurriculumSafe();
  return curr.find(t => t.id === ACTIVE_PYTHON_TOPIC_ID) || curr[0];
}

function togglePythonCompleteTopic(id) {
  syncLatestUserProgress();
  STATE.pythonCompletedTopics = STATE.pythonCompletedTopics || [];
  const idx = STATE.pythonCompletedTopics.indexOf(id);
  const t = getPythonCurriculumSafe().find(x => x.id === id);
  if (idx >= 0) {
    STATE.pythonCompletedTopics.splice(idx, 1);
    showToast('Topic marked as incomplete', 'info');
  } else {
    STATE.pythonCompletedTopics.push(id);
    if (t) logActivity('py-learn', `Completed ${t.title}`, `Level ${t.level}: ${t.levelName}`, 'python');
    showToast('Python topic marked as completed!', 'success');
  }
  saveState();
  renderCurrentPage();
}

function togglePythonBookmarkTopic(id) {
  syncLatestUserProgress();
  STATE.pythonBookmarkedTopics = STATE.pythonBookmarkedTopics || [];
  const idx = STATE.pythonBookmarkedTopics.indexOf(id);
  if (idx >= 0) STATE.pythonBookmarkedTopics.splice(idx, 1);
  else STATE.pythonBookmarkedTopics.push(id);
  saveState();
  renderCurrentPage();
}

function openPythonTopic(id) {
  ACTIVE_PYTHON_TOPIC_ID = id;
  PY_LEARN_MOBILE_TOPICS_OPEN = false;
  navigate('py-learn');
}

function practicePythonTopic(topicTag) {
  PY_PRAC_FILTERS = { level: 'all', topic: topicTag, difficulty: 'all', dataset: 'all', status: 'all', search: '' };
  PY_PRAC_VIEW = 'all';
  ACTIVE_PYTHON_QUESTION_ID = null;
  navigate('py-practice');
}

function tryInPythonPlayground(code, datasetId = 'sales_csv') {
  PY_PG_DATASET = datasetId || 'sales_csv';
  PY_PG_CODE = code || '';
  navigate('py-playground');
}

async function runPythonLearnExample(topicIdx, exIdx) {
  const curr = getPythonCurriculumSafe();
  const ex = curr[topicIdx]?.examples?.[exIdx];
  const out = document.getElementById(`py-learn-ex-out-${topicIdx}-${exIdx}`);
  if (!ex || !out) return;
  out.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-amber-500/30 text-xs text-amber-300">Running inside isolated Pyodide Worker...</div>`;
  const res = await runPythonSandboxed(ex.code, '', {
    onStatus: (s) => {
      const box = document.getElementById(`py-learn-ex-out-${topicIdx}-${exIdx}`);
      if (box) box.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-amber-500/30 text-xs text-amber-300">${escapeHtml(s)}</div>`;
    }
  });
  const box = document.getElementById(`py-learn-ex-out-${topicIdx}-${exIdx}`);
  if (box) {
    box.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">${renderPythonOutputHtml(res, false)}</div>`;
    if (window.lucide) lucide.createIcons();
  }
}

async function runPythonLearnMainExample(topicIdx) {
  const curr = getPythonCurriculumSafe();
  const topic = curr[topicIdx];
  const out = document.getElementById(`py-learn-main-out-${topicIdx}`);
  if (!topic || !out) return;
  out.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-emerald-500/30 text-xs text-amber-300">Running inside Pyodide sandbox...</div>`;
  const res = await runPythonSandboxed(topic.executionExample, '');
  const box = document.getElementById(`py-learn-main-out-${topicIdx}`);
  if (box) {
    box.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-emerald-500/30"><div class="text-[11px] font-semibold text-emerald-400 mb-1">Live Pyodide Execution Result:</div>${renderPythonOutputHtml(res, false)}</div>`;
    if (window.lucide) lucide.createIcons();
  }
}

function renderPythonLearn(el) {
  const curr = getPythonCurriculumSafe();
  const qs = getPythonQuestionsSafe();
  const levelMeta = [
    { id: 'all', label: 'All Levels' },
    { id: 1, label: '1. Beginner (Day 6)' },
    { id: 2, label: '2. Intermediate (Day 7)' },
    { id: 3, label: '3. Advanced (Day 8)' }
  ];

  const filteredTopics = curr.filter(t => {
    const matchLevel = PY_LEARN_LEVEL_FILTER === 'all' || String(t.level) === String(PY_LEARN_LEVEL_FILTER);
    const s = PY_LEARN_SEARCH.trim().toLowerCase();
    const matchSearch = !s || t.title.toLowerCase().includes(s) || t.topicTag.toLowerCase().includes(s) || t.intro.toLowerCase().includes(s);
    const isDone = (STATE.pythonCompletedTopics || []).includes(t.id);
    const isBm = (STATE.pythonBookmarkedTopics || []).includes(t.id);
    const matchFilter = PY_LEARN_FILTER === 'all' || (PY_LEARN_FILTER === 'incomplete' && !isDone) || (PY_LEARN_FILTER === 'bookmarked' && isBm);
    return matchLevel && matchSearch && matchFilter;
  });

  if (PY_LEARN_LEVEL_FILTER !== 'all' && !filteredTopics.some(t => t.id === ACTIVE_PYTHON_TOPIC_ID) && filteredTopics.length) {
    ACTIVE_PYTHON_TOPIC_ID = filteredTopics[0].id;
  }

  const topic = getActivePythonTopic();
  const topicIdx = curr.findIndex(t => t.id === topic.id);
  const done = (STATE.pythonCompletedTopics || []).includes(topic.id);
  const bm = (STATE.pythonBookmarkedTopics || []).includes(topic.id);
  const topicQs = qs.filter(q => q.topic === topic.topicTag);
  const solvedInTopic = topicQs.filter(q => STATE.pythonQuestionResults?.[q.id]?.status === 'correct').length;

  el.innerHTML = `
    <div class="space-y-4">
      <div class="card-surface rounded-xl p-2.5 sm:p-3">
        <div class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <span class="text-[11px] font-semibold text-slate-400 px-1 shrink-0">Learning Level:</span>
          ${levelMeta.map(m => {
            const active = String(PY_LEARN_LEVEL_FILTER) === String(m.id);
            const cnt = m.id === 'all' ? curr.length : curr.filter(t => t.level === m.id).length;
            return `<button onclick="PY_LEARN_LEVEL_FILTER='${m.id}';renderCurrentPage()" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${active ? 'bg-amber-500 text-slate-950 border-amber-400 font-semibold shadow-sm' : 'bg-slate-900/60 border-slate-700/70 text-slate-300 hover:border-slate-500'}">${m.label} <span class="opacity-70">(${cnt})</span></button>`;
          }).join('')}
        </div>
      </div>

      <div class="lg:hidden">
        <button onclick="PY_LEARN_MOBILE_TOPICS_OPEN=!PY_LEARN_MOBILE_TOPICS_OPEN;renderCurrentPage()" class="w-full card-surface rounded-xl px-4 py-3 flex items-center justify-between gap-2 text-left">
          <div class="min-w-0">
            <div class="text-[10px] font-bold uppercase tracking-wider text-amber-400">Browse Python Topics (${filteredTopics.length})</div>
            <div class="text-xs font-semibold truncate mt-0.5">Currently: ${escapeHtml(topic.title)}</div>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-semibold shrink-0">${PY_LEARN_MOBILE_TOPICS_OPEN ? 'Hide ▲' : 'Topics ▼'}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-4 min-w-0 space-y-3 ${PY_LEARN_MOBILE_TOPICS_OPEN ? '' : 'hidden lg:block'}">
          <div class="card-surface rounded-xl p-3 space-y-2.5">
            <div class="relative">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
              <input value="${escapeHtml(PY_LEARN_SEARCH)}" oninput="PY_LEARN_SEARCH=this.value;renderCurrentPage()" placeholder="Search Python lessons..." class="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-slate-900/70 border border-slate-700 focus:border-amber-500 outline-none" />
            </div>
            <div class="flex gap-1.5 text-xs">
              ${['all', 'incomplete', 'bookmarked'].map(f => `<button onclick="PY_LEARN_FILTER='${f}';renderCurrentPage()" class="flex-1 py-1.5 rounded-md font-medium capitalize ${PY_LEARN_FILTER === f ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800/70 text-slate-400'}">${f}</button>`).join('')}
            </div>
          </div>

          <div class="card-surface rounded-xl p-2 space-y-1 max-h-[65vh] lg:max-h-[70vh] overflow-y-auto">
            ${filteredTopics.map(t => {
              const idx = curr.findIndex(x => x.id === t.id) + 1;
              const isAct = t.id === topic.id;
              const isDone = (STATE.pythonCompletedTopics || []).includes(t.id);
              return `<button onclick="ACTIVE_PYTHON_TOPIC_ID='${t.id}';PY_LEARN_MOBILE_TOPICS_OPEN=false;renderCurrentPage()" class="w-full text-left p-2.5 rounded-lg transition flex items-start gap-2.5 ${isAct ? 'bg-amber-500/15 border border-amber-500/40' : 'hover:bg-slate-800/60'}">
                <span class="w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${isDone ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}">${isDone ? '✓' : idx}</span>
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-semibold leading-snug">${escapeHtml(t.title)}</div>
                  <div class="text-[10px] text-slate-400 mt-0.5">L${t.level} ${escapeHtml(t.levelName)} • ${escapeHtml(t.slides)}</div>
                </div>
              </button>`;
            }).join('') || '<div class="p-4 text-xs text-slate-400 text-center">No matching topics.</div>'}
          </div>
        </div>

        <div class="lg:col-span-8 min-w-0 space-y-4">
          <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2 text-xs mb-1">
                  <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-semibold">Level ${topic.level}: ${escapeHtml(topic.levelName)}</span>
                  <span class="text-slate-400">${escapeHtml(topic.sourceFile)} • ${escapeHtml(topic.slides)}</span>
                </div>
                <h2 class="text-lg sm:text-xl font-bold">${escapeHtml(topic.title)}</h2>
                <p class="text-xs text-slate-300 mt-1">${escapeHtml(topic.intro)}</p>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button onclick="togglePythonBookmarkTopic('${topic.id}')" class="px-3 py-1.5 rounded-lg text-xs border ${bm ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'border-slate-700 hover:bg-slate-800'}">${bm ? '★ Saved' : '☆ Save'}</button>
                <button onclick="togglePythonCompleteTopic('${topic.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${done ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700 border border-slate-700'}">${done ? '✓ Completed' : 'Mark Completed'}</button>
                <button onclick="practicePythonTopic('${escapeAttr(topic.topicTag)}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950">Practice (${solvedInTopic}/${topicQs.length}) →</button>
              </div>
            </div>

            ${topic.objectives?.length ? `
              <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <div class="text-[11px] font-bold uppercase tracking-wider text-sky-400">Learning Objectives</div>
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-300">
                  ${topic.objectives.map(o => `<li>• ${escapeHtml(o)}</li>`).join('')}
                </ul>
              </div>` : ''}

            <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80 flex-wrap">
              <div class="flex flex-wrap gap-1.5">
                <button onclick="scrollToLearnSection('py-sec-a')" class="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-[11px] font-medium">A. Definition</button>
                <button onclick="scrollToLearnSection('py-sec-b')" class="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-[11px] font-medium">B. Explanation</button>
                <button onclick="scrollToLearnSection('py-sec-c')" class="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-[11px] font-medium">C. Syntax &amp; Examples</button>
                <button onclick="scrollToLearnSection('py-sec-d')" class="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-[11px] font-medium">D. Summary &amp; FAQ</button>
              </div>
              <div class="flex items-center gap-1.5">
                <button onclick="setLearnExpandAll(true)" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300">Expand All</button>
                <button onclick="setLearnExpandAll(false)" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300">Collapse All</button>
              </div>
            </div>
          </div>

          <div id="py-sec-a">${collapsibleSection('<span class="inline-flex items-center gap-2"><span class="learn-step-badge bg-blue-500/20 text-blue-400">A</span> Topic Definition &amp; Real-World Context</span>', true, renderPythonSectionA(topic))}</div>
          <div id="py-sec-b">${collapsibleSection('<span class="inline-flex items-center gap-2"><span class="learn-step-badge bg-purple-500/20 text-purple-400">B</span> Detailed Concept Explanation</span>', true, renderSectionB(topic))}</div>
          <div id="py-sec-c">${collapsibleSection('<span class="inline-flex items-center gap-2"><span class="learn-step-badge bg-emerald-500/20 text-emerald-400">C</span> Syntax, Practical Examples &amp; Mistakes</span>', true, renderPythonSectionC(topic, topicIdx))}</div>
          <div id="py-sec-d">${collapsibleSection('<span class="inline-flex items-center gap-2"><span class="learn-step-badge bg-amber-500/20 text-amber-400">D</span> Key Takeaways, Confusions &amp; Interview Prep</span>', true, renderPythonSectionD(topic, topicQs))}</div>

          <div class="flex justify-between items-center pt-2">
            <button ${topicIdx <= 0 ? 'disabled' : ''} onclick="ACTIVE_PYTHON_TOPIC_ID=getPythonCurriculumSafe()[${topicIdx - 1}].id;renderCurrentPage()" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-medium">← Previous Lesson</button>
            <button ${topicIdx >= curr.length - 1 ? 'disabled' : ''} onclick="ACTIVE_PYTHON_TOPIC_ID=getPythonCurriculumSafe()[${topicIdx + 1}].id;renderCurrentPage()" class="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-xs font-bold">Next Lesson →</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderPythonSectionA(topic) {
  const def = topic.definition || {};
  return `<div class="space-y-3 pt-2">
    <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 space-y-1.5">
      <div class="text-xs font-bold uppercase tracking-wider text-blue-400">Technical Definition</div>
      <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(def.formal || topic.intro)}</p>
    </div>
    <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">In Simple Words (Beginner-Friendly)</div>
      <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(def.simple || topic.intro)}</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
        <div class="text-xs font-bold text-purple-400">Why This Concept Matters</div>
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(def.whyItMatters || '')}</p>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
        <div class="text-xs font-bold text-amber-400">Where &amp; When It Is Used</div>
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(def.whenUsed || topic.realWorld)}</p>
      </div>
    </div>
  </div>`;
}

function renderPythonSectionC(topic, topicIdx) {
  return `<div class="space-y-4 pt-2">
    <div class="space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-400">Standard Python Syntax Pattern</div>
      ${renderPythonCodeBlock(topic.syntax, 'Python Syntax')}
      <p class="text-xs text-slate-300 leading-relaxed"><strong>How It Works:</strong> ${escapeHtml(topic.syntaxExplanation)}</p>
      ${topic.syntaxBreakdown?.length ? `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          ${topic.syntaxBreakdown.map(b => `<div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <div class="font-mono text-[11px] font-semibold text-purple-300">${escapeHtml(b.part)}</div>
            <div class="text-[11px] text-slate-300 mt-1">${escapeHtml(b.meaning)}</div>
          </div>`).join('')}
        </div>` : ''}
    </div>

    <div class="space-y-3">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">Practical Examples &amp; Live Pyodide Execution</div>
      ${(topic.examples || []).map((ex, exIdx) => {
        const btns = `<button onclick="runPythonLearnExample(${topicIdx}, ${exIdx})" class="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold flex items-center gap-1 transition"><i data-lucide="play" class="w-3 h-3"></i> Run Live</button>
          <button onclick="tryInPythonPlayground(getPythonCurriculumSafe()[${topicIdx}].examples[${exIdx}].code)" class="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-300 text-[11px]">Playground →</button>`;
        return `<div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-sky-300">${escapeHtml(ex.title)}</span>
            ${ex.sampleInputNote ? `<span class="text-[11px] text-slate-400">Input: ${escapeHtml(ex.sampleInputNote)}</span>` : ''}
          </div>
          ${renderPythonCodeBlock(ex.code, 'Python Example', btns)}
          ${ex.stepByStep ? `<div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300"><strong class="text-purple-400">Step-by-Step:</strong> ${escapeHtml(ex.stepByStep)}</div>` : ''}
          <div class="text-xs text-slate-400">${escapeHtml(ex.note)}</div>
          <div id="py-learn-ex-out-${topicIdx}-${exIdx}"></div>
        </div>`;
      }).join('')}
    </div>

    ${topic.executionExample ? `
      <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-emerald-400">Lesson Verification Snippet</span>
          <button onclick="runPythonLearnMainExample(${topicIdx})" class="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold">Verify Live in Pyodide</button>
        </div>
        ${renderPythonCodeBlock(topic.executionExample, 'Execution Snippet')}
        ${topic.expectedOutputText ? `<div class="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 whitespace-pre-wrap">${escapeHtml(topic.expectedOutputText)}</div>` : ''}
        <div id="py-learn-main-out-${topicIdx}"></div>
      </div>` : ''}

    <div class="space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-400">Common Mistakes &amp; How to Fix Them</div>
      ${(topic.mistakesComparison || []).map(mc => `
        <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-rose-300">Mistake: ${escapeHtml(mc.mistake)}</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div class="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30">
              <div class="text-[10px] font-bold uppercase text-rose-400 mb-1">✗ Wrong Python</div>
              <pre class="font-mono text-[11px] text-rose-200 whitespace-pre-wrap">${escapeHtml(mc.wrongCode)}</pre>
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
              <div class="text-[10px] font-bold uppercase text-emerald-400 mb-1">✓ Correct Python</div>
              <pre class="font-mono text-[11px] text-emerald-200 whitespace-pre-wrap">${escapeHtml(mc.fixedCode)}</pre>
            </div>
          </div>
          <div class="text-xs text-slate-300"><strong>Why:</strong> ${escapeHtml(mc.why)}</div>
        </div>`).join('')}
      ${topic.commonMistakes?.length ? `<ul class="list-disc pl-5 text-xs text-slate-300 space-y-1 pt-1">${topic.commonMistakes.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>` : ''}
    </div>
  </div>`;
}

function renderPythonSectionD(topic, topicQs) {
  return `<div class="space-y-4 pt-2">
    ${topic.takeaways?.length ? `
      <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-2">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">Important Points to Remember</div>
        <ul class="space-y-1.5 text-xs text-slate-200">
          ${topic.takeaways.map(tk => `<li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">✓</span><span>${escapeHtml(tk)}</span></li>`).join('')}
        </ul>
      </div>` : ''}
    ${topic.confusedConcepts?.length ? `
      <div class="space-y-2">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-400">Commonly Confused Concepts</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${topic.confusedConcepts.map(cc => `<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
            <div class="text-xs font-bold text-amber-300">${escapeHtml(cc.pair)}</div>
            <div class="text-xs text-slate-300 mt-1 leading-relaxed">${escapeHtml(cc.difference)}</div>
          </div>`).join('')}
        </div>
      </div>` : ''}
    <div class="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs text-slate-200 leading-relaxed">
      <strong class="text-blue-400">Practical Data-Analysis Application:</strong> ${escapeHtml(topic.realWorld || '')}
    </div>
    ${topic.interviewQuestions?.length ? `
      <div class="space-y-2.5">
        <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Topic Interview Q&amp;A</div>
        ${topic.interviewQuestions.map(iq => `
          <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <div class="text-xs font-bold text-purple-300">Q: ${escapeHtml(iq.q)}</div>
            <div class="text-xs text-slate-300 leading-relaxed"><strong>Answer:</strong> ${escapeHtml(iq.a)}</div>
          </div>`).join('')}
      </div>` : ''}
    ${topicQs?.length ? `
      <div class="pt-2 border-t border-slate-800 space-y-2">
        <div class="flex items-center justify-between">
          <div class="text-xs font-semibold text-slate-400">Practice Questions for This Topic (${topicQs.length}):</div>
          <button onclick="practicePythonTopic('${escapeAttr(topic.topicTag)}')" class="text-xs text-amber-400 hover:underline font-medium">View All ${topicQs.length} Questions →</button>
        </div>
        <div class="flex flex-wrap gap-2">
          ${topicQs.slice(0, 4).map(q => `<button onclick="openPythonQuestion('${q.id}')" class="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 border border-amber-500/30 text-amber-300 text-xs font-medium">${escapeHtml(q.title)} →</button>`).join('')}
        </div>
      </div>` : ''}
  </div>`;
}

// ==================== 2. PYTHON PLAYGROUND ====================
function getDefaultPythonPlaygroundStarter(dsId) {
  if (dsId === 'raw_sales_csv') {
    return "import pandas as pd\nraw = pd.read_csv('raw_sales.csv')\nprint(raw.isnull().sum())\nprint(raw)";
  }
  if (dsId === 'customers_csv') {
    return "import pandas as pd\nsales = pd.read_csv('sales.csv')\ncustomers = pd.read_csv('customers.csv')\nmerged = customers.merge(sales, on='customer', how='left')\nprint(merged[merged['order_id'].isnull()]['customer'])";
  }
  if (dsId === 'numpy_sales') {
    return "import numpy as np\nsales = np.array([57500, 600, 1800, 600, 55300])\nprint('Total:', sales.sum())\nprint('Average:', sales.mean())\nprint('Above 1000:', sales[sales > 1000])";
  }
  if (dsId === 'python_core') {
    return "sales = [57500, 600, 1800, 600, 55300]\nprint('Count:', len(sales), 'Total:', sum(sales), 'Avg:', sum(sales) / len(sales))";
  }
  return "import pandas as pd\ndf = pd.read_csv('sales.csv')\nprint(df.groupby('city')['amount'].agg(['count', 'sum']))";
}

function renderPythonPlayground(el) {
  const datasets = getPythonDatasetsSafe();
  const activeDs = datasets[PY_PG_DATASET] || datasets.sales_csv || Object.values(datasets)[0];
  const initialCode = PY_PG_CODE || getDefaultPythonPlaygroundStarter(PY_PG_DATASET);

  el.innerHTML = `
    <div class="space-y-4">
      ${renderPythonShellHeader(
        'Python Playground (Isolated Pyodide Sandbox)',
        'Run Python 3, NumPy, pandas, and Matplotlib directly in your browser Web Worker with virtual /kqube/ CSV datasets & 5s loop protection.',
        `<div class="flex flex-wrap gap-2">
          <select onchange="PY_PG_DATASET=this.value;PY_PG_CODE='';renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium">
            ${Object.values(datasets).map(d => `<option value="${d.id}" ${d.id === PY_PG_DATASET ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}
          </select>
          <button onclick="runPythonPlaygroundScript()" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5"><i data-lucide="play" class="w-3.5 h-3.5"></i> Run Script</button>
          <button onclick="loadPythonSampleScript()" class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/30 text-amber-300 text-xs font-medium">Sample</button>
          <button onclick="terminatePythonWorker();showToast('Python worker sandbox restarted cleanly','info')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Reset Worker</button>
          <button onclick="PY_PG_CODE='';document.getElementById('py-pg-editor').value='';updateLineNumbers('py-pg-editor','py-pg-lines')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Clear</button>
        </div>`
      )}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-4 min-w-0 space-y-3">
          <div class="card-surface rounded-xl p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold flex items-center gap-1.5"><i data-lucide="folder-open" class="w-4 h-4 text-amber-400"></i> ${escapeHtml(activeDs.name)}</h3>
              <span class="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">${escapeHtml(activeDs.library)}</span>
            </div>
            <p class="text-xs text-slate-400 leading-relaxed">${escapeHtml(activeDs.description)}</p>
            ${activeDs.files?.length ? `
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Virtual Sandbox CSV Files (/kqube)</div>
                ${activeDs.files.map(fn => `
                  <div class="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-800">
                    <span class="font-mono text-xs text-sky-300">${escapeHtml(fn)}</span>
                    <button onclick="previewPythonCsv('${escapeAttr(fn)}')" class="text-[11px] text-emerald-400 hover:underline font-medium">Preview CSV</button>
                  </div>`).join('')}
              </div>` : ''}
            ${activeDs.columns?.length ? `
              <div class="space-y-1">
                <div class="text-[11px] font-bold text-slate-300">Columns</div>
                <div class="flex flex-wrap gap-1">
                  ${activeDs.columns.map(c => `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-300">${escapeHtml(c)}</span>`).join('')}
                </div>
              </div>` : ''}
            ${activeDs.sampleObjects?.length ? `
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-slate-300">Day 6–7 Reference Objects</div>
                ${activeDs.sampleObjects.map(o => `<div class="p-2 rounded-lg bg-slate-900/60 border border-slate-800 font-mono text-[11px]">
                  <span class="text-amber-300 font-semibold">${escapeHtml(o.name)}</span> <span class="text-slate-500">(${escapeHtml(o.type)})</span>
                  <div class="text-slate-300 text-[10px] mt-0.5 break-all">${escapeHtml(o.preview)}</div>
                </div>`).join('')}
              </div>` : ''}
          </div>
        </div>

        <div class="lg:col-span-8 min-w-0 space-y-3">
          <div class="card-surface rounded-xl overflow-hidden">
            <div class="px-3 py-2 bg-slate-900/70 border-b border-slate-800 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
              <span class="text-xs font-mono text-amber-400 font-semibold">Python Code Editor (Tab indents • Ctrl+Enter runs)</span>
              <div class="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pb-0.5">
                ${["import numpy as np\n", "import pandas as pd\n", "import matplotlib.pyplot as plt\n", "pd.read_csv('sales.csv')", "groupby('city')['amount'].sum()", "merge(customers, on='customer', how='left')"].map(s => `<button onclick="insertSnippet('py-pg-editor','py-pg-lines',this.getAttribute('data-s'))" data-s="${escapeAttr(s)}" class="shrink-0 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-mono text-amber-300">${escapeHtml(s.trim())}</button>`).join('')}
              </div>
            </div>
            <div class="flex bg-slate-950 font-mono text-[13px] sm:text-xs">
              <div id="py-pg-lines" class="py-3 px-2.5 text-right text-slate-600 select-none border-r border-slate-800 leading-6 min-w-[2.5rem]">1</div>
              <textarea id="py-pg-editor" rows="10" spellcheck="false" oninput="PY_PG_CODE=this.value;updateLineNumbers('py-pg-editor','py-pg-lines')" onkeydown="handlePythonEditorKey(event,'py-pg-editor','py-pg-lines',runPythonPlaygroundScript)" class="w-full bg-transparent text-slate-100 p-3 leading-6 outline-none resize-y" placeholder="# Write Python, NumPy, pandas, or Matplotlib code here...">${escapeHtml(initialCode)}</textarea>
            </div>
          </div>

          <div id="py-pg-results" class="card-surface rounded-xl p-4 min-h-[160px]">
            <div class="text-xs text-slate-400">Click <strong>Run Script</strong> (or press Ctrl+Enter) to execute Python inside the isolated Pyodide Web Worker.</div>
          </div>
        </div>
      </div>
    </div>`;
  updateLineNumbers('py-pg-editor', 'py-pg-lines');
}

function previewPythonCsv(filename) {
  const ed = document.getElementById('py-pg-editor');
  if (!ed) return;
  const code = `import pandas as pd\ndf = pd.read_csv('${filename}')\nprint('Shape:', df.shape)\nprint(df)`;
  ed.value = code;
  PY_PG_CODE = code;
  updateLineNumbers('py-pg-editor', 'py-pg-lines');
  runPythonPlaygroundScript();
}

function loadPythonSampleScript() {
  const datasets = getPythonDatasetsSafe();
  const sample = PY_PG_DATASET === 'raw_sales_csv'
    ? "import pandas as pd\nimport matplotlib.pyplot as plt\n\nraw = pd.read_csv('raw_sales.csv')\ndf = raw.drop_duplicates().copy()\ndf['city'] = df['city'].fillna('Unknown').str.strip().str.title()\ndf = df.dropna(subset=['amount']).copy()\ndf['order_date'] = pd.to_datetime(df['order_date'], format='%d-%m-%Y')\ndf['amount'] = df['amount'].astype(int)\ndf['month'] = df['order_date'].dt.strftime('%Y-%m')\nmonthly = df.groupby('month')['amount'].sum()\nprint(monthly)\nplt.figure(figsize=(5, 3))\nplt.bar(monthly.index, monthly.values)\nplt.title('Monthly Revenue')\nplt.xlabel('Month')\nplt.ylabel('Revenue')\nplt.show()"
    : getDefaultPythonPlaygroundStarter(PY_PG_DATASET);
  const ed = document.getElementById('py-pg-editor');
  if (ed) {
    ed.value = sample;
    PY_PG_CODE = sample;
    updateLineNumbers('py-pg-editor', 'py-pg-lines');
    runPythonPlaygroundScript();
  }
}

async function runPythonPlaygroundScript() {
  const ed = document.getElementById('py-pg-editor');
  const out = document.getElementById('py-pg-results');
  if (!ed || !out) return;
  const code = ed.value;
  PY_PG_CODE = code;
  out.innerHTML = `<div class="text-xs text-amber-300 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> Running in isolated Pyodide Web Worker...</div>`;
  const res = await runPythonSandboxed(code, '', {
    onStatus: (msg) => {
      const target = document.getElementById('py-pg-results');
      if (target) target.innerHTML = `<div class="text-xs text-amber-300 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> ${escapeHtml(msg)}</div>`;
    }
  });
  const target = document.getElementById('py-pg-results');
  if (target) {
    target.innerHTML = renderPythonOutputHtml(res, false);
    if (window.lucide) lucide.createIcons();
  }
  if (res.ok) {
    logActivity('py-playground', 'Ran Python Playground Script', `${res.ms} ms execution`, 'python');
  }
}

// ==================== 3. PYTHON PRACTICE QUESTIONS ====================
function resetPythonPracticeFilters() {
  PY_PRAC_FILTERS = { level: 'all', topic: 'all', difficulty: 'all', dataset: 'all', status: 'all', search: '' };
  renderCurrentPage();
}

function selectPythonPracticeTopic(topicTag, openFirstUnsolved = false) {
  const qs = getPythonQuestionsSafe().filter(q => q.topic === topicTag).sort((a, b) => (a.difficultyOrder || 9) - (b.difficultyOrder || 9));
  if (openFirstUnsolved && qs.length) {
    const nextQ = qs.find(q => STATE.pythonQuestionResults?.[q.id]?.status !== 'correct') || qs[0];
    PY_PRAC_VIEW = 'all';
    PY_PRAC_FILTERS = { level: 'all', topic: topicTag, difficulty: 'all', dataset: 'all', status: 'all', search: '' };
    openPythonQuestion(nextQ.id);
    return;
  }
  PY_PRAC_VIEW = 'all';
  PY_PRAC_FILTERS = { level: 'all', topic: topicTag, difficulty: 'all', dataset: 'all', status: 'all', search: '' };
  ACTIVE_PYTHON_QUESTION_ID = null;
  renderCurrentPage();
}

function selectPythonPracticeDatasetTab(dsId) {
  PY_PRAC_DS = dsId;
  PY_PRAC_DS_PREVIEW_FILE = null;
  PY_PRAC_VIEW = 'datasets';
  ACTIVE_PYTHON_QUESTION_ID = null;
  navigate('py-practice');
}

function selectPythonPracticeDataset(dsId) {
  PY_PRAC_DS = dsId;
  PY_PRAC_DS_PREVIEW_FILE = null;
  PY_PRAC_FILTERS.dataset = dsId;
  PY_PRAC_VIEW = 'datasets';
  ACTIVE_PYTHON_QUESTION_ID = null;
  navigate('py-practice');
}

function openPythonQuestion(qId) {
  ACTIVE_PYTHON_QUESTION_ID = qId;
  navigate('py-practice');
}

function togglePythonBookmarkQ(qId) {
  syncLatestUserProgress();
  STATE.pythonBookmarkedQuestions = STATE.pythonBookmarkedQuestions || [];
  const i = STATE.pythonBookmarkedQuestions.indexOf(qId);
  if (i >= 0) STATE.pythonBookmarkedQuestions.splice(i, 1);
  else STATE.pythonBookmarkedQuestions.push(qId);
  saveState();
  renderCurrentPage();
}

function renderPythonPractice(el) {
  if (ACTIVE_PYTHON_QUESTION_ID) {
    renderPythonQuestionPad(el, ACTIVE_PYTHON_QUESTION_ID);
    return;
  }
  const curr = getPythonCurriculumSafe();
  const qs = getPythonQuestionsSafe();
  const datasets = getPythonDatasetsSafe();
  const solvedTotal = qs.filter(q => STATE.pythonQuestionResults?.[q.id]?.status === 'correct').length;
  const tabs = [
    { id: 'all', label: 'All Questions', icon: 'list-checks', count: qs.length },
    { id: 'topics', label: 'Topic-Wise Practice', icon: 'layers', count: curr.length },
    { id: 'datasets', label: 'Dataset-Wise Practice', icon: 'database', count: Object.keys(datasets).length },
    { id: 'progress', label: 'My Progress', icon: 'bar-chart-3', count: null }
  ];

  let bodyHtml = '';
  if (PY_PRAC_VIEW === 'topics') bodyHtml = renderPythonPracticeTopicsHtml();
  else if (PY_PRAC_VIEW === 'datasets') bodyHtml = renderPythonPracticeDatasetsHtml();
  else if (PY_PRAC_VIEW === 'progress') bodyHtml = renderPythonPracticeProgressTabHtml();
  else bodyHtml = renderPythonPracticeAllQuestionsHtml();

  el.innerHTML = `
    <div class="space-y-4">
      <div class="card-surface rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div class="text-xs font-semibold text-amber-400 uppercase tracking-wider">Python Practice Question Bank • Levels 1–3</div>
          <h2 class="text-lg sm:text-xl font-bold mt-0.5">Practice Python Problems Across ${Object.keys(datasets).length} Environments &amp; Datasets</h2>
          <p class="text-xs text-slate-400 mt-0.5">${qs.length} progressive questions (Very Easy → Advanced) synchronized with ${curr.length} Learn Python topics • <strong>${solvedTotal}/${qs.length}</strong> solved</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map(t => {
            const active = PY_PRAC_VIEW === t.id;
            return `<button onclick="PY_PRAC_VIEW='${t.id}';renderCurrentPage()" class="px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${active ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm' : 'bg-slate-900/70 border-slate-700/70 text-slate-300 hover:border-slate-500'}">
              <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i>
              <span>${t.label}</span>
              ${t.count !== null ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] ${active ? 'bg-black/15 text-slate-950' : 'bg-slate-800 text-slate-400'}">${t.count}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>`;
}

function renderPythonQuestionCardHtml(q) {
  const r = STATE.pythonQuestionResults?.[q.id];
  const datasets = getPythonDatasetsSafe();
  const dsName = datasets[q.dataset]?.name || q.dataset;
  const diffCls = DIFFICULTY_BADGE_MAP[q.difficulty] || 'bg-slate-800 text-slate-300';
  const lvlCls = LEVEL_BADGE_MAP[q.level] || 'bg-slate-800 text-slate-300';
  const kindBadge = q.kind === 'debug' ? 'Debug' : q.kind === 'predict' ? 'Output' : q.kind === 'concept' ? 'Concept' : 'Code';
  return `<div class="card-surface rounded-xl p-4 hover:border-amber-500/50 transition flex flex-col justify-between gap-3">
    <div>
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">${q.id.toUpperCase()}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${diffCls}">${escapeHtml(q.difficulty)}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${lvlCls}">L${q.level} ${escapeHtml(q.levelName)}</span>
          <span class="text-[10px] px-2 py-0.5 rounded bg-slate-800/90 text-slate-300">${escapeHtml(dsName)}</span>
          <span class="text-[10px] px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">${kindBadge}</span>
        </div>
        ${r ? `<span class="text-xs font-semibold shrink-0 ${r.status === 'correct' ? 'text-emerald-400' : 'text-rose-400'}">${r.status === 'correct' ? '✓' : '✗'} ${r.score}/${r.maxMarks}</span>` : `<span class="text-xs text-slate-500 shrink-0">${q.marks} pts</span>`}
      </div>
      <h3 class="font-semibold text-sm">${escapeHtml(q.title)}</h3>
      <p class="text-xs text-slate-400 mt-1 line-clamp-2">${escapeHtml(q.statement)}</p>
    </div>
    <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
      <button onclick="openPythonTopic('${q.topicModuleId}')" class="text-[11px] text-slate-400 hover:text-amber-400 truncate text-left" title="Review Learn Python Lesson">📘 ${escapeHtml(q.topic)}</button>
      <button onclick="openPythonQuestion('${q.id}')" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shrink-0">${r?.status === 'correct' ? 'Review →' : 'Solve →'}</button>
    </div>
  </div>`;
}

function renderPythonPracticeAllQuestionsHtml() {
  const curr = getPythonCurriculumSafe();
  const qs = getPythonQuestionsSafe();
  const datasets = getPythonDatasetsSafe();
  const dsIds = Object.keys(datasets);
  const topicOrderMap = {};
  curr.forEach((t, i) => { topicOrderMap[t.topicTag] = i; });

  const filtered = qs.filter(q => {
    const r = STATE.pythonQuestionResults?.[q.id];
    if (PY_PRAC_FILTERS.level !== 'all' && String(q.level) !== String(PY_PRAC_FILTERS.level)) return false;
    if (PY_PRAC_FILTERS.difficulty !== 'all' && q.difficulty !== PY_PRAC_FILTERS.difficulty) return false;
    if (PY_PRAC_FILTERS.topic !== 'all' && q.topic !== PY_PRAC_FILTERS.topic) return false;
    if (PY_PRAC_FILTERS.dataset !== 'all' && q.dataset !== PY_PRAC_FILTERS.dataset) return false;
    if (PY_PRAC_FILTERS.status === 'solved' && r?.status !== 'correct') return false;
    if (PY_PRAC_FILTERS.status === 'unsolved' && r?.status === 'correct') return false;
    if (PY_PRAC_FILTERS.status === 'bookmarked' && !(STATE.pythonBookmarkedQuestions || []).includes(q.id)) return false;
    if (PY_PRAC_FILTERS.search) {
      const s = PY_PRAC_FILTERS.search.toLowerCase();
      return q.id.toLowerCase().includes(s) || q.title.toLowerCase().includes(s) || q.statement.toLowerCase().includes(s) || q.topic.toLowerCase().includes(s);
    }
    return true;
  }).sort((a, b) => {
    if (PY_PRAC_FILTERS.topic !== 'all') return (a.difficultyOrder || 9) - (b.difficultyOrder || 9);
    const ta = topicOrderMap[a.topic] ?? 99;
    const tb = topicOrderMap[b.topic] ?? 99;
    if (ta !== tb) return ta - tb;
    return (a.difficultyOrder || 9) - (b.difficultyOrder || 9);
  });

  const hasActiveFilter = PY_PRAC_FILTERS.level !== 'all' || PY_PRAC_FILTERS.difficulty !== 'all' || PY_PRAC_FILTERS.topic !== 'all' || PY_PRAC_FILTERS.dataset !== 'all' || PY_PRAC_FILTERS.status !== 'all' || PY_PRAC_FILTERS.search;

  return `
    <div class="space-y-4">
      <div class="card-surface rounded-xl p-3 sm:p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-2.5">
        <input value="${escapeHtml(PY_PRAC_FILTERS.search)}" oninput="PY_PRAC_FILTERS.search=this.value;renderCurrentPage()" placeholder="Search ID, title, keyword..." class="col-span-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs outline-none focus:border-amber-500" />
        <select onchange="PY_PRAC_FILTERS.topic=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Topics (${curr.length})</option>
          ${curr.map(t => `<option value="${escapeAttr(t.topicTag)}" ${PY_PRAC_FILTERS.topic === t.topicTag ? 'selected' : ''}>${escapeHtml(t.topicTag)}</option>`).join('')}
        </select>
        <select onchange="PY_PRAC_FILTERS.difficulty=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Difficulties</option>
          ${DIFFICULTY_LEVELS.map(d => `<option value="${d}" ${PY_PRAC_FILTERS.difficulty === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
        <select onchange="PY_PRAC_FILTERS.dataset=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Environments (${dsIds.length})</option>
          ${dsIds.map(id => `<option value="${id}" ${PY_PRAC_FILTERS.dataset === id ? 'selected' : ''}>${escapeHtml(datasets[id].name)}</option>`).join('')}
        </select>
        <select onchange="PY_PRAC_FILTERS.level=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Levels (1–3)</option>
          <option value="1" ${PY_PRAC_FILTERS.level == '1' ? 'selected' : ''}>L1: Beginner</option>
          <option value="2" ${PY_PRAC_FILTERS.level == '2' ? 'selected' : ''}>L2: Intermediate</option>
          <option value="3" ${PY_PRAC_FILTERS.level == '3' ? 'selected' : ''}>L3: Advanced</option>
        </select>
        <select onchange="PY_PRAC_FILTERS.status=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Status</option>
          <option value="unsolved" ${PY_PRAC_FILTERS.status === 'unsolved' ? 'selected' : ''}>Unsolved</option>
          <option value="solved" ${PY_PRAC_FILTERS.status === 'solved' ? 'selected' : ''}>Solved</option>
          <option value="bookmarked" ${PY_PRAC_FILTERS.status === 'bookmarked' ? 'selected' : ''}>Bookmarked</option>
        </select>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div>Showing <strong>${filtered.length}</strong> of ${qs.length} Python practice questions ${PY_PRAC_FILTERS.topic !== 'all' ? `in <strong>${escapeHtml(PY_PRAC_FILTERS.topic)}</strong> (ordered Very Easy → Advanced)` : ''}</div>
        ${hasActiveFilter ? `<button onclick="resetPythonPracticeFilters()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 font-medium">Reset Filters ✕</button>` : ''}
      </div>

      ${filtered.length ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${filtered.map(q => renderPythonQuestionCardHtml(q)).join('')}
        </div>` : `
        <div class="card-surface rounded-xl p-8 text-center space-y-2">
          <div class="text-sm font-semibold">No Python questions match your current filters.</div>
          <button onclick="resetPythonPracticeFilters()" class="px-3.5 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold mt-1">Reset All Filters</button>
        </div>`}
    </div>`;
}

function renderPythonPracticeTopicsHtml() {
  const curr = getPythonCurriculumSafe();
  const pm = getPythonMetrics();
  const groups = [
    { level: 1, label: 'Level 1 — Beginner Topics (Day 6)', barCls: 'bg-emerald-500', badgeCls: 'bg-emerald-500/15 text-emerald-400' },
    { level: 2, label: 'Level 2 — Intermediate Topics (Day 7)', barCls: 'bg-blue-500', badgeCls: 'bg-blue-500/15 text-blue-400' },
    { level: 3, label: 'Level 3 — Advanced Topics (Day 8)', barCls: 'bg-purple-500', badgeCls: 'bg-purple-500/15 text-purple-400' }
  ];
  return `
    <div class="space-y-5">
      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
        <span>All <strong>${curr.length} Topic-Wise Practice</strong> categories match the exact Beginner, Intermediate &amp; Advanced modules in <strong>Learn Python</strong>. Each topic orders questions from <strong>Very Easy → Advanced</strong>.</span>
        <button onclick="navigate('py-learn')" class="text-amber-400 font-semibold hover:underline shrink-0">Browse Learn Python →</button>
      </div>

      ${groups.map(g => {
        const list = curr.filter(t => t.level === g.level);
        return `<div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h3 class="text-sm font-bold flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${g.badgeCls}">L${g.level}</span>
              <span>${g.label}</span>
            </h3>
            <span class="text-xs text-slate-400">${list.length} topics</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            ${list.map(t => {
              const s = pm.topicStats[t.topicTag] || { total: 0, solved: 0, remaining: 0, completionPct: 0, accuracyPct: 0, attempted: 0 };
              return `<div class="card-surface rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-amber-500/50 transition">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${g.badgeCls}">L${t.level} ${escapeHtml(t.levelName)} • ${escapeHtml(t.slides)}</span>
                    <span class="text-xs font-mono font-semibold text-slate-300">${s.completionPct}% done</span>
                  </div>
                  <div>
                    <h4 class="text-sm font-bold">${escapeHtml(t.topicTag)}</h4>
                    <p class="text-[11px] text-slate-400 mt-0.5 line-clamp-1">${escapeHtml(t.title)}</p>
                  </div>
                  <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full ${g.barCls} transition-all" style="width:${s.completionPct}%"></div></div>
                  <div class="grid grid-cols-4 gap-1.5 text-center pt-1">
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-slate-400">Total</div><div class="text-xs font-bold">${s.total}</div></div>
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-emerald-400">Solved</div><div class="text-xs font-bold text-emerald-400">${s.solved}</div></div>
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-amber-400">Left</div><div class="text-xs font-bold">${s.remaining}</div></div>
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-sky-400">Accuracy</div><div class="text-xs font-bold">${s.attempted ? s.accuracyPct + '%' : '—'}</div></div>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-2 border-t border-slate-800/70">
                  <button onclick="selectPythonPracticeTopic('${escapeAttr(t.topicTag)}', false)" class="flex-1 px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Start Practice →</button>
                  <button onclick="openPythonTopic('${t.id}')" class="px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium" title="Study lesson first">Lesson</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}
    </div>`;
}

function renderPythonPracticeDatasetsHtml() {
  const datasets = getPythonDatasetsSafe();
  const qs = getPythonQuestionsSafe();
  const dsIds = Object.keys(datasets);
  if (!datasets[PY_PRAC_DS]) PY_PRAC_DS = dsIds[0];
  const dsMeta = datasets[PY_PRAC_DS];
  const dsQuestions = qs.filter(q => q.dataset === PY_PRAC_DS).sort((a, b) => a.level - b.level || (a.difficultyOrder || 9) - (b.difficultyOrder || 9));
  const files = dsMeta.files || [];
  if (!PY_PRAC_DS_PREVIEW_FILE && files.length) PY_PRAC_DS_PREVIEW_FILE = files[0];
  const previewDs = PY_PRAC_DS_PREVIEW_FILE
    ? Object.values(datasets).find(d => (d.files || [])[0] === PY_PRAC_DS_PREVIEW_FILE) || dsMeta
    : dsMeta;

  return `
    <div class="space-y-4">
      <!-- Dataset Switcher Cards (matching SQL Database-Wise Practice) -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        ${dsIds.map(id => {
          const meta = datasets[id];
          const qList = qs.filter(q => q.dataset === id);
          const solved = qList.filter(q => STATE.pythonQuestionResults?.[q.id]?.status === 'correct').length;
          const active = id === PY_PRAC_DS;
          return `<button onclick="selectPythonPracticeDatasetTab('${id}')" class="text-left p-3 rounded-xl border transition ${active ? 'bg-amber-500/15 border-amber-400' : 'card-surface hover:border-slate-600'}">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[10px] font-mono uppercase text-amber-400 font-semibold">${escapeHtml(id)}</span>
              <span class="text-[10px] font-mono ${solved === qList.length && qList.length ? 'text-emerald-400' : 'text-slate-400'}">${solved}/${qList.length}</span>
            </div>
            <div class="text-xs font-bold mt-1 truncate">${escapeHtml(meta.name)}</div>
            <div class="text-[10px] text-slate-400 truncate mt-0.5">${escapeHtml(meta.domain)}</div>
          </button>`;
        }).join('')}
      </div>

      <!-- Selected Dataset Structure & Sample Records -->
      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[11px] font-mono font-semibold">${escapeHtml(PY_PRAC_DS)}</span>
              <span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 text-[11px]">${escapeHtml(dsMeta.domain)}</span>
              <span class="text-xs text-slate-400">${escapeHtml(dsMeta.library)}</span>
            </div>
            <h3 class="text-base sm:text-lg font-bold mt-1">${escapeHtml(dsMeta.name)}</h3>
            <p class="text-xs text-slate-300 mt-0.5">${escapeHtml(dsMeta.description)}</p>
          </div>
          <button onclick="tryInPythonPlayground('', '${PY_PRAC_DS}')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium shrink-0">Open in Python Playground →</button>
        </div>

        ${dsMeta.columns?.length ? `
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            ${dsMeta.columns.map(col => `<div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 font-mono text-[11px] text-slate-200">${escapeHtml(col)}</div>`).join('')}
          </div>` : ''}

        ${dsMeta.sampleObjects?.length ? `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            ${dsMeta.sampleObjects.map(o => `
              <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="font-bold text-amber-300">${escapeHtml(o.name)}</span>
                  <span class="text-[10px] text-slate-400">${escapeHtml(o.type)}</span>
                </div>
                <div class="font-mono text-[11px] text-slate-300 break-all">${escapeHtml(o.preview)}</div>
              </div>`).join('')}
          </div>` : ''}

        ${previewDs?.rows?.length ? `
          <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold text-amber-400">Sample Records: <span class="font-mono">${escapeHtml(PY_PRAC_DS_PREVIEW_FILE || dsMeta.name)}</span> (${previewDs.rows.length} rows)</span>
              ${files.length > 1 ? `<div class="flex flex-wrap gap-1.5">
                ${files.map(fn => `<button onclick="PY_PRAC_DS_PREVIEW_FILE='${escapeAttr(fn)}';renderCurrentPage()" class="px-2 py-0.5 rounded text-[11px] font-mono ${PY_PRAC_DS_PREVIEW_FILE === fn ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-400 hover:text-white'}">${escapeHtml(fn)}</button>`).join('')}
              </div>` : ''}
            </div>
            <div class="overflow-x-auto rounded-lg border border-slate-700/60">
              <table class="w-full text-left border-collapse text-xs">
                <thead><tr class="bg-slate-800/90 text-slate-200 border-b border-slate-700">${previewDs.columns.map(c => `<th class="px-2.5 py-1.5 font-mono font-semibold whitespace-nowrap">${escapeHtml(c)}</th>`).join('')}</tr></thead>
                <tbody class="divide-y divide-slate-800/70">${previewDs.rows.map(r => `<tr class="hover:bg-slate-800/40">${r.map(v => `<td class="px-2.5 py-1.5 font-mono whitespace-nowrap">${v === null ? '<span class="text-rose-400 italic">NaN</span>' : escapeHtml(v)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          </div>` : ''}
      </div>

      <!-- Questions for Selected Dataset -->
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Practice Questions for ${escapeHtml(dsMeta.name)} (${dsQuestions.length})</h3>
          <span class="text-xs text-slate-400">Ordered L1 Beginner → L3 Advanced</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${dsQuestions.map(q => renderPythonQuestionCardHtml(q)).join('')}
        </div>
      </div>
    </div>`;
}

function renderPythonPracticeProgressTabHtml() {
  const pm = getPythonMetrics();
  const curr = getPythonCurriculumSafe();
  const datasets = getPythonDatasetsSafe();
  const qs = getPythonQuestionsSafe();
  const dsIds = Object.keys(datasets);

  return `
    <div class="space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        ${kpiCard('Total Questions', pm.totalQuestions, 'list-checks', 'blue')}
        ${kpiCard('Solved', pm.correct, 'check-circle-2', 'emerald')}
        ${kpiCard('Incorrect', pm.incorrect, 'x-circle', 'rose')}
        ${kpiCard('Remaining', pm.remaining, 'clock', 'amber')}
        ${kpiCard('Completion', `${pm.completionPct}%`, 'trending-up', 'purple')}
        ${kpiCard('Accuracy', pm.totalSubmissions ? `${pm.accuracy}%` : '—', 'target', 'blue')}
      </div>

      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-bold">Topic-Wise Python Mastery Breakdown</h3>
            <p class="text-xs text-slate-400">Track solved, remaining, completion %, and submission accuracy across every Learn Python topic.</p>
          </div>
          <span class="text-xs font-mono font-bold text-emerald-400">${pm.correct}/${pm.totalQuestions} (${pm.completionPct}%)</span>
        </div>
        <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all" style="width:${pm.completionPct}%"></div>
        </div>
        <div class="divide-y divide-slate-800/80 pt-1">
          ${curr.map(t => {
            const s = pm.topicStats[t.topicTag] || { total: 0, solved: 0, remaining: 0, completionPct: 0, accuracyPct: 0, attempted: 0 };
            const lvlCls = LEVEL_BADGE_MAP[t.level] || 'bg-slate-800 text-slate-300';
            return `<div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${lvlCls}">L${t.level} ${escapeHtml(t.levelName)}</span>
                  <span class="text-xs sm:text-sm font-semibold">${escapeHtml(t.topicTag)}</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${s.completionPct}%"></div></div>
              </div>
              <div class="flex flex-wrap items-center gap-3 text-xs shrink-0">
                <span class="text-slate-400">Solved: <strong class="text-emerald-400">${s.solved}/${s.total}</strong></span>
                <span class="text-slate-400">Left: <strong>${s.remaining}</strong></span>
                <span class="text-slate-400">Acc: <strong class="text-blue-400">${s.attempted ? s.accuracyPct + '%' : '—'}</strong></span>
                <button onclick="selectPythonPracticeTopic('${escapeAttr(t.topicTag)}', true)" class="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold">Practice →</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
        <h3 class="text-sm font-bold">Dataset &amp; Environment Completion</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${dsIds.map(id => {
            const qList = qs.filter(q => q.dataset === id);
            const solved = qList.filter(q => STATE.pythonQuestionResults?.[q.id]?.status === 'correct').length;
            const pct = qList.length ? Math.round((solved / qList.length) * 100) : 0;
            return `<div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold">${escapeHtml(datasets[id].name)}</span>
                <span class="text-xs font-mono text-emerald-400">${solved}/${qList.length}</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-amber-400" style="width:${pct}%"></div></div>
              <button onclick="selectPythonPracticeDatasetTab('${id}')" class="text-[11px] text-amber-400 hover:underline">Practice on ${escapeHtml(id)} →</button>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

// -------------------- QUESTION SOLVING PAD --------------------
function renderPythonQuestionPad(el, qId) {
  const qs = getPythonQuestionsSafe();
  const datasets = getPythonDatasetsSafe();
  const q = qs.find(x => x.id === qId) || qs[0];
  const idx = qs.findIndex(x => x.id === q.id);
  const prevRes = STATE.pythonQuestionResults?.[q.id];
  const isBm = (STATE.pythonBookmarkedQuestions || []).includes(q.id);
  const ds = datasets[q.dataset];
  const diffCls = DIFFICULTY_BADGE_MAP[q.difficulty] || 'bg-slate-800 text-slate-300';
  const lvlCls = LEVEL_BADGE_MAP[q.level] || 'bg-slate-800 text-slate-300';
  const isChoice = q.kind === 'predict' || q.kind === 'concept';
  const selectedOpt = PY_SELECTED_OPT[q.id] !== undefined ? PY_SELECTED_OPT[q.id] : (prevRes?.selectedOption ?? null);

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button onclick="ACTIVE_PYTHON_QUESTION_ID=null;renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium">← Back to Question Bank</button>
        <div class="flex items-center gap-2">
          <button onclick="togglePythonBookmarkQ('${q.id}')" class="px-3 py-1.5 rounded-lg text-xs border ${isBm ? 'bg-amber-500/15 text-amber-400 border-amber-500/40' : 'bg-slate-800 border-slate-700'}">${isBm ? '★ Bookmarked' : '☆ Bookmark'}</button>
          <button ${idx <= 0 ? 'disabled' : ''} onclick="openPythonQuestion('${idx > 0 ? qs[idx - 1].id : q.id}')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs">← Prev</button>
          <button ${idx >= qs.length - 1 ? 'disabled' : ''} onclick="openPythonQuestion('${idx < qs.length - 1 ? qs[idx + 1].id : q.id}')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs">Next →</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="card-surface rounded-xl p-5 space-y-3">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded bg-slate-800 font-mono text-[11px] text-slate-300 font-semibold">${q.id.toUpperCase()}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${diffCls}">${escapeHtml(q.difficulty)}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${lvlCls}">Level ${q.level}: ${escapeHtml(q.levelName)}</span>
              <button onclick="openPythonTopic('${q.topicModuleId}')" class="px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-[11px] font-medium transition">📘 ${escapeHtml(q.topic)} ↗</button>
              <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[11px] font-semibold">${q.marks} Marks</span>
              <span id="py-q-pad-status" class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${prevRes?.status === 'correct' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : prevRes ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-400'}">${prevRes?.status === 'correct' ? '✓ Solved' : prevRes ? '✗ Attempted' : 'Not Solved'}</span>
            </div>
            <h2 class="text-lg font-bold">${escapeHtml(q.title)}</h2>
            <div class="text-[11px] text-slate-400">Dataset: <strong>${escapeHtml(ds?.name || q.dataset)}</strong> (<span class="font-mono">${escapeHtml(q.dataset)}</span>) • Source: ${escapeHtml(q.sourceRef)}</div>
            <div class="p-3 rounded-lg bg-slate-900/70 border border-slate-800 text-sm leading-relaxed whitespace-pre-line">${escapeHtml(q.statement)}</div>
            <div class="text-xs text-slate-300"><strong>Business Scenario:</strong> ${escapeHtml(q.context)}</div>
            ${q.expectedDescription ? `<div class="text-xs text-amber-300/90"><strong>Expected Output Criteria:</strong> ${escapeHtml(q.expectedDescription)}</div>` : ''}
            ${ds?.files?.length ? `<div class="text-[11px] text-slate-400"><strong>Relevant Files:</strong> ${ds.files.map(fn => `<span class="font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 mr-1">${escapeHtml(fn)}</span>`).join('')}</div>` : ''}
          </div>

          <div class="card-surface rounded-xl p-4 space-y-2.5">
            <div class="flex items-center justify-between">
              <div class="text-xs font-semibold text-amber-400">Required Dataset &amp; Environment (${escapeHtml(q.dataset)})</div>
              <button onclick="tryInPythonPlayground('', '${escapeAttr(q.dataset)}')" class="text-[11px] text-amber-400 hover:underline">Open in Playground →</button>
            </div>
            ${ds?.rows?.length ? `
              <div class="overflow-x-auto rounded-lg border border-slate-800">
                <table class="w-full text-left text-[11px] border-collapse">
                  <thead><tr class="bg-slate-800/80 text-slate-200 border-b border-slate-700">${ds.columns.map(c => `<th class="px-2 py-1.5 font-mono whitespace-nowrap">${escapeHtml(c)}</th>`).join('')}</tr></thead>
                  <tbody class="divide-y divide-slate-800/70">${ds.rows.map(r => `<tr>${r.map(v => `<td class="px-2 py-1 font-mono whitespace-nowrap">${v === null ? '<span class="text-rose-400 italic">NaN</span>' : escapeHtml(v)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>` : ''}
            ${ds?.sampleObjects?.length ? `<div class="space-y-1.5">${ds.sampleObjects.map(o => `<div class="p-2 rounded-lg bg-slate-900/60 border border-slate-800 font-mono text-[11px]"><span class="text-amber-300 font-semibold">${escapeHtml(o.name)}</span> <span class="text-slate-500">(${escapeHtml(o.type)})</span>: <span class="text-slate-300">${escapeHtml(o.preview)}</span></div>`).join('')}</div>` : ''}
          </div>

          <div class="card-surface rounded-xl p-4 space-y-2">
            <div class="text-xs font-semibold text-emerald-400">Expected Output Criteria</div>
            <div class="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs text-slate-200 font-mono whitespace-pre-wrap">${escapeHtml(q.expectedDescription || (isChoice ? 'Select the single best matching answer from Options A–D.' : 'Pass all validation checks in Python 3.'))}</div>
          </div>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-4">
          ${isChoice ? `
            <div class="card-surface rounded-xl p-5 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-amber-400">${q.kind === 'predict' ? 'Predict the Exact Python Output' : 'Conceptual Check (Day 6–8 PPT)'}</span>
                <span class="text-[11px] text-slate-400">Select the best answer &amp; Submit</span>
              </div>
              ${q.snippet ? renderPythonCodeBlock(q.snippet, 'Code Snippet') : ''}
              <div class="space-y-2" id="py-mcq-options">
                ${q.options.map((opt, oi) => {
                  const chosen = Number(selectedOpt) === oi;
                  return `<button onclick="PY_SELECTED_OPT['${q.id}']=${oi};renderCurrentPage()" class="w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 transition ${chosen ? 'bg-amber-500/15 border-amber-400 text-slate-100 font-semibold' : 'bg-slate-900/60 border-slate-800 hover:border-slate-600 text-slate-300'}">
                    <span class="w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${chosen ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}">${String.fromCharCode(65 + oi)}</span>
                    <span class="font-mono pt-0.5">${escapeHtml(opt)}</span>
                  </button>`;
                }).join('')}
              </div>
              <div class="flex flex-wrap gap-2 pt-1">
                <button onclick="submitPythonChoiceQuestion('${q.id}')" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Submit Answer</button>
                ${q.snippet ? `<button onclick="runPythonQuestionSnippet('${q.id}')" class="px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-medium">Run Snippet Live</button>` : ''}
                <button onclick="document.getElementById('py-q-hint').classList.toggle('hidden')" class="px-3 py-2 rounded-lg bg-amber-500/15 text-amber-300 text-xs">Show Hint</button>
                <button onclick="document.getElementById('py-q-exp').classList.toggle('hidden')" class="px-3 py-2 rounded-lg bg-blue-500/15 text-blue-300 text-xs">Explanation</button>
                <button onclick="document.getElementById('py-q-sol').classList.toggle('hidden')" class="px-3 py-2 rounded-lg bg-purple-500/15 text-purple-300 text-xs">Show Answer</button>
              </div>
            </div>` : `
            <div class="card-surface rounded-xl overflow-hidden">
              <div class="px-3 sm:px-4 py-2.5 bg-slate-900/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-mono text-amber-400">Python Answer Pad • Pyodide Sandbox</span>
                <div class="flex flex-wrap gap-1.5 w-full sm:w-auto">
                  <button onclick="runPythonQuestionCode('${q.id}')" class="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-medium">Run Code</button>
                  <button onclick="submitPythonCodeQuestion('${q.id}')" class="flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Submit Answer</button>
                  <button onclick="resetPythonQuestionEditor('${q.id}')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Reset</button>
                  <button onclick="document.getElementById('py-q-hint').classList.toggle('hidden')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-amber-500/15 text-amber-300 text-xs">Show Hint</button>
                  <button onclick="document.getElementById('py-q-exp').classList.toggle('hidden')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-blue-500/15 text-blue-300 text-xs">Explanation</button>
                  <button onclick="document.getElementById('py-q-sol').classList.toggle('hidden')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-purple-500/15 text-purple-300 text-xs">Show Solution</button>
                </div>
              </div>
              <div class="flex bg-slate-950 font-mono text-[13px] sm:text-xs">
                <div id="py-q-lines" class="py-3 px-2.5 text-right text-slate-600 select-none border-r border-slate-800 leading-6 min-w-[2.5rem]">1</div>
                <textarea id="py-q-editor" rows="10" spellcheck="false" oninput="updateLineNumbers('py-q-editor','py-q-lines')" onkeydown="handlePythonEditorKey(event,'py-q-editor','py-q-lines',()=>runPythonQuestionCode('${q.id}'))" class="w-full bg-transparent text-slate-100 p-3 leading-6 outline-none resize-y">${escapeHtml(prevRes?.lastCode || q.starterCode || '')}</textarea>
              </div>
            </div>`}

          <div id="py-q-hint" class="hidden p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
            <strong>Hint:</strong> ${escapeHtml(q.hint)}
          </div>
          <div id="py-q-exp" class="hidden p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs text-blue-200 leading-relaxed">
            <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
          </div>
          <div id="py-q-sol" class="hidden card-surface rounded-xl p-4 space-y-2">
            ${isChoice
              ? `<div class="flex items-center justify-between"><span class="text-xs font-semibold text-purple-400">Verified Answer</span></div>
                 <div class="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30 text-xs text-purple-200"><strong>Option ${String.fromCharCode(65 + q.correctOption)}:</strong> <span class="font-mono">${escapeHtml(q.options[q.correctOption])}</span></div>`
              : `<div class="flex items-center justify-between">
                   <span class="text-xs font-semibold text-purple-400">Reference Solution (Python 3)</span>
                   <div class="flex gap-3">
                     <button onclick="copyText(this.getAttribute('data-copy'),'Python copied to clipboard')" data-copy="${escapeAttr(q.solutionCode)}" class="text-xs text-slate-300 hover:text-white">Copy Python</button>
                     <button onclick="document.getElementById('py-q-editor').value=this.getAttribute('data-code');updateLineNumbers('py-q-editor','py-q-lines')" data-code="${escapeAttr(q.solutionCode)}" class="text-xs text-amber-400 hover:underline">Load into Editor</button>
                   </div>
                 </div>
                 <pre class="p-3 rounded-lg bg-slate-950 font-mono text-xs overflow-x-auto">${highlightPython(q.solutionCode)}</pre>`}
            ${q.explanation ? `<p class="text-xs text-slate-400 leading-relaxed"><strong>How it works:</strong> ${escapeHtml(q.explanation)}</p>` : ''}
          </div>

          <div id="py-q-feedback" class="card-surface rounded-xl p-4 min-h-[140px]">
            ${prevRes
              ? `<div class="text-xs text-slate-400">Previous submission: <strong class="${prevRes.status === 'correct' ? 'text-emerald-400' : 'text-rose-400'}">${prevRes.status.toUpperCase()} (${prevRes.score}/${prevRes.maxMarks})</strong>. Run or submit to re-evaluate live.</div>`
              : `<div class="text-xs text-slate-400">${isChoice ? 'Choose an option above and click <strong>Submit Answer</strong> to check and record your answer.' : 'Write your Python code above and click <strong>Run Code</strong> to inspect output or <strong>Submit Answer</strong> for automatic validation.'}</div>`}
          </div>
        </div>
      </div>
    </div>`;
  if (!isChoice) updateLineNumbers('py-q-editor', 'py-q-lines');
}

function resetPythonQuestionEditor(qId) {
  const q = getPythonQuestionsSafe().find(x => x.id === qId);
  const ed = document.getElementById('py-q-editor');
  if (ed && q) {
    ed.value = q.starterCode || '';
    updateLineNumbers('py-q-editor', 'py-q-lines');
  }
}

async function runPythonQuestionSnippet(qId) {
  const q = getPythonQuestionsSafe().find(x => x.id === qId);
  const fb = document.getElementById('py-q-feedback');
  if (!q || !fb || !q.snippet) return;
  fb.innerHTML = `<div class="text-xs text-amber-300">Running snippet in Pyodide sandbox (output inspection only; does not mark solved)...</div>`;
  const res = await runPythonSandboxed(q.snippet, '');
  const box = document.getElementById('py-q-feedback');
  if (box) {
    box.innerHTML = `<div class="text-[11px] text-amber-300 font-semibold mb-1.5">Live Snippet Preview (Submit your chosen option to score):</div>` + renderPythonOutputHtml(res, false);
    if (window.lucide) lucide.createIcons();
  }
}

async function runPythonQuestionCode(qId) {
  const ed = document.getElementById('py-q-editor');
  const fb = document.getElementById('py-q-feedback');
  if (!ed || !fb) return;
  fb.innerHTML = `<div class="text-xs text-amber-300">Running Python script in isolated worker (Run Code does not auto-solve; click Submit Answer to validate)...</div>`;
  const res = await runPythonSandboxed(ed.value, '', {
    onStatus: (s) => {
      const box = document.getElementById('py-q-feedback');
      if (box) box.innerHTML = `<div class="text-xs text-amber-300">${escapeHtml(s)}</div>`;
    }
  });
  const box = document.getElementById('py-q-feedback');
  if (box) {
    box.innerHTML = `<div class="text-[11px] text-amber-300 font-semibold mb-1.5">Run Preview (Click Submit Answer to validate &amp; record progress):</div>` + renderPythonOutputHtml(res, false);
    if (window.lucide) lucide.createIcons();
  }
}

async function submitPythonCodeQuestion(qId) {
  const q = getPythonQuestionsSafe().find(x => x.id === qId);
  const ed = document.getElementById('py-q-editor');
  const fb = document.getElementById('py-q-feedback');
  if (!q || !ed || !fb) return;
  const code = ed.value;
  if (!code.trim()) {
    showToast('Write Python code before submitting!', 'warn');
    return;
  }
  fb.innerHTML = `<div class="text-xs text-amber-300">Running automated validation test cases in Pyodide sandbox...</div>`;
  const res = await runPythonSandboxed(code, q.testCode || '', {
    onStatus: (s) => {
      const box = document.getElementById('py-q-feedback');
      if (box) box.innerHTML = `<div class="text-xs text-amber-300">${escapeHtml(s)}</div>`;
    }
  });
  const isCorrect = Boolean(res.ok && res.testPassed);
  recordPythonQuestionResult(q, isCorrect, code, null);

  const badge = document.getElementById('py-q-pad-status');
  if (badge) {
    const saved = STATE.pythonQuestionResults?.[q.id];
    const solved = saved?.status === 'correct';
    badge.className = `px-2 py-0.5 rounded-full text-[11px] font-semibold ${solved ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'}`;
    badge.textContent = solved ? '✓ Solved' : '✗ Attempted';
  }

  const box = document.getElementById('py-q-feedback');
  if (box) {
    const banner = isCorrect
      ? `<div class="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-3">✓ Correct! All validation test cases passed (+${q.marks} Marks recorded).</div>`
      : `<div class="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold mb-3">✗ Not quite yet. ${escapeHtml(res.error || 'One or more test checks failed — review feedback below and retry!')}</div>`;
    box.innerHTML = banner + renderPythonOutputHtml(res, true);
    if (window.lucide) lucide.createIcons();
  }
  showToast(isCorrect ? `Solved ${q.id.toUpperCase()}!` : 'Validation failed — check feedback and retry.', isCorrect ? 'success' : 'error');
}

function submitPythonChoiceQuestion(qId) {
  const q = getPythonQuestionsSafe().find(x => x.id === qId);
  const fb = document.getElementById('py-q-feedback');
  if (!q || !fb) return;
  const sel = PY_SELECTED_OPT[q.id];
  if (sel === undefined || sel === null) {
    showToast('Select an option first!', 'warn');
    return;
  }
  const isCorrect = Number(sel) === Number(q.correctOption);
  recordPythonQuestionResult(q, isCorrect, q.snippet || '', Number(sel));

  const badge = document.getElementById('py-q-pad-status');
  if (badge) {
    const solved = STATE.pythonQuestionResults?.[q.id]?.status === 'correct';
    badge.className = `px-2 py-0.5 rounded-full text-[11px] font-semibold ${solved ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'}`;
    badge.textContent = solved ? '✓ Solved' : '✗ Attempted';
  }
  fb.innerHTML = isCorrect
    ? `<div class="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">✓ Correct! Option ${String.fromCharCode(65 + Number(sel))} is right (+${q.marks} Marks recorded).</div><p class="text-xs text-slate-300 mt-2">${escapeHtml(q.explanation)}</p>`
    : `<div class="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">✗ Incorrect. Try reviewing the Hint or running the snippet before submitting again.</div>`;
  showToast(isCorrect ? `Solved ${q.id.toUpperCase()}!` : 'Incorrect option — try again!', isCorrect ? 'success' : 'error');
}

// ==================== 4. PYTHON LEVEL-WISE PRACTICE ====================
function renderPythonLevels(el) {
  const qs = getPythonQuestionsSafe();
  const LEVELS = [
    { id: 1, name: 'Level 1 — Beginner (Day 6: Python Basics)', desc: 'Setup, variables, types, operators, f-strings, strings, lists/tuples/dicts, if/elif/else, loops, and functions.', textCls: 'text-emerald-400', barCls: 'bg-emerald-500' },
    { id: 2, name: 'Level 2 — Intermediate (Day 7: NumPy & pandas Basics)', desc: 'NumPy arrays, shapes, slicing, statistics, pandas Series/DataFrames, loc/iloc, filtering, and sorting.', textCls: 'text-blue-400', barCls: 'bg-blue-500' },
    { id: 3, name: 'Level 3 — Advanced (Day 8: Data Cleaning, Merge & Charts)', desc: 'Null/duplicate cleaning, .str text cleanup, datetime parsing, np.where, groupby, merge, and Matplotlib charts.', textCls: 'text-purple-400', barCls: 'bg-purple-500' }
  ];

  const lvlQs = qs.filter(q => q.level === PY_ACTIVE_LEVEL).sort((a, b) => (a.difficultyOrder || 9) - (b.difficultyOrder || 9));
  el.innerHTML = `
    <div class="space-y-5">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        ${LEVELS.map(l => {
          const active = l.id === PY_ACTIVE_LEVEL;
          const allL = qs.filter(q => q.level === l.id);
          const solvedL = allL.filter(q => STATE.pythonQuestionResults?.[q.id]?.status === 'correct').length;
          const pct = allL.length ? Math.round((solvedL / allL.length) * 100) : 0;
          return `<button onclick="PY_ACTIVE_LEVEL=${l.id};renderCurrentPage()" class="text-left p-4 rounded-xl border transition ${active ? 'bg-amber-500/15 border-amber-400' : 'card-surface hover:border-slate-600'}">
            <div class="text-xs font-bold ${l.textCls}">LEVEL ${l.id}</div>
            <div class="text-sm font-semibold mt-0.5">${l.name.split('—')[1].trim()}</div>
            <div class="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden"><div class="h-full ${l.barCls}" style="width:${pct}%"></div></div>
            <div class="text-[11px] text-slate-400 mt-1.5">${solvedL}/${allL.length} solved (${pct}%)</div>
          </button>`;
        }).join('')}
      </div>

      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-lg font-bold">${LEVELS[PY_ACTIVE_LEVEL - 1].name}</h2>
            <p class="text-xs text-slate-400 mt-0.5">${LEVELS[PY_ACTIVE_LEVEL - 1].desc}</p>
          </div>
          <button onclick="PY_LEARN_LEVEL_FILTER=${PY_ACTIVE_LEVEL};navigate('py-learn')" class="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Learn Level ${PY_ACTIVE_LEVEL} Theory</button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${lvlQs.map(q => renderPythonQuestionCardHtml(q)).join('')}
        </div>
      </div>
    </div>`;
}

// ==================== 5. DATASET & LIBRARY EXPLORER ====================
function renderPythonDatasets(el) {
  const datasets = getPythonDatasetsSafe();
  const qs = getPythonQuestionsSafe();
  el.innerHTML = `<div class="space-y-4">
    ${renderPythonShellHeader('Dataset & Library Explorer', 'Inspect the 5 Python/NumPy/pandas/CSV environments from Day 6–8 PPTs and preview sample records.', `<button onclick="navigate('py-playground')" class="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Open in Playground →</button>`)}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      ${Object.values(datasets).map(d => {
        const cnt = qs.filter(q => q.dataset === d.id).length;
        return `<div class="card-surface rounded-xl p-5 space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold">${escapeHtml(d.library)}</span>
              <h3 class="text-base font-bold mt-1">${escapeHtml(d.name)}</h3>
              <p class="text-xs text-slate-400 mt-0.5">${escapeHtml(d.description)}</p>
            </div>
            <span class="text-xs font-mono text-slate-400 shrink-0">${cnt} Qs</span>
          </div>
          ${d.rows?.length ? `
            <div class="overflow-x-auto rounded-lg border border-slate-800">
              <table class="w-full text-left text-[11px] border-collapse">
                <thead><tr class="bg-slate-800/80 text-slate-200 border-b border-slate-700">${d.columns.map(c => `<th class="px-2 py-1.5 font-mono whitespace-nowrap">${escapeHtml(c)}</th>`).join('')}</tr></thead>
                <tbody class="divide-y divide-slate-800/70">${d.rows.map(r => `<tr>${r.map(v => `<td class="px-2 py-1 font-mono whitespace-nowrap">${v === null ? '<span class="text-rose-400 italic">NaN</span>' : escapeHtml(v)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>` : ''}
          ${d.sampleObjects?.length ? `<div class="space-y-1.5">${d.sampleObjects.map(o => `<div class="px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800 font-mono text-[11px]"><strong class="text-sky-300">${escapeHtml(o.name)}</strong>: <span class="text-slate-300">${escapeHtml(o.preview)}</span></div>`).join('')}</div>` : ''}
          <div class="flex gap-2 pt-1">
            <button onclick="selectPythonPracticeDataset('${d.id}')" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Practice Questions (${cnt}) →</button>
            <button onclick="tryInPythonPlayground('', '${d.id}')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium">Open Playground →</button>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

// ==================== 6. DOMAIN-BASED PRACTICE ====================
function renderPythonDomains(el) {
  const datasets = getPythonDatasetsSafe();
  const qs = getPythonQuestionsSafe();
  el.innerHTML = `<div class="space-y-4">
    ${renderPythonShellHeader('Domain & Library Practice Tracks', 'Choose your track from Core Python Shop Logic (Day 6) to NumPy, pandas, ETL Cleaning, and Matplotlib Charts (Day 7–8).')}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${Object.values(datasets).map(d => {
        const list = qs.filter(q => q.dataset === d.id);
        const solved = list.filter(q => STATE.pythonQuestionResults?.[q.id]?.status === 'correct').length;
        const pct = list.length ? Math.round((solved / list.length) * 100) : 0;
        return `<div class="card-surface rounded-xl p-5 flex flex-col justify-between gap-3">
          <div class="space-y-2">
            <div class="text-xs font-bold text-amber-400 uppercase">${escapeHtml(d.domain)}</div>
            <h3 class="text-base font-bold">${escapeHtml(d.name)}</h3>
            <p class="text-xs text-slate-400">${escapeHtml(d.description)}</p>
            <div class="flex justify-between text-xs pt-1"><span class="text-slate-400">Progress</span><span class="font-mono text-emerald-400">${solved}/${list.length} (${pct}%)</span></div>
            <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden"><div class="h-full bg-amber-400" style="width:${pct}%"></div></div>
          </div>
          <div class="flex gap-2">
            <button onclick="selectPythonPracticeDataset('${d.id}')" class="flex-1 px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Practice Track →</button>
            <button onclick="startPythonAssessment('Domain: ${escapeAttr(d.domain)}','${d.id}')" class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Timed Test</button>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

// ==================== 7. PYTHON CHALLENGES ====================
function renderPythonChallenges(el) {
  const chs = getPythonChallengesSafe();
  const ch = chs.find(c => c.id === PY_CHALLENGE_ID) || chs[0];
  el.innerHTML = `<div class="space-y-4">
    ${renderPythonShellHeader('Python Data-Analysis Challenges (Day 6–8 Capstones)', 'Solve multi-step Python, pandas, and Matplotlib capstone pipelines tested directly from your Day 6–8 PowerPoints.')}
    <div class="flex flex-wrap gap-2">
      ${chs.map(c => `<button onclick="PY_CHALLENGE_ID='${c.id}';renderCurrentPage()" class="px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${c.id === ch.id ? 'bg-amber-500 text-slate-950 border-amber-400' : 'card-surface hover:border-slate-600 text-slate-300'}">${escapeHtml(c.title)}</button>`).join('')}
    </div>
    <div class="card-surface rounded-xl p-5 space-y-4">
      <div>
        <span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 text-[10px] font-semibold">${escapeHtml(ch.domain)} • ${escapeHtml(ch.difficulty)}</span>
        <h3 class="text-lg font-bold mt-1">${escapeHtml(ch.title)}</h3>
        <p class="text-xs text-slate-300 mt-1">${escapeHtml(ch.background)}</p>
      </div>
      ${ch.tasks.map(t => {
        const key = `${ch.id}:${t.id}`;
        const saved = STATE.pythonChallengeTasks?.[key];
        return `<div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-semibold text-sm">${escapeHtml(t.title)}</div>
            <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${saved?.passed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}">${saved?.passed ? '✓ Verified' : 'Pending'}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(t.prompt)}</p>
          <textarea id="py-ch-${key}" rows="7" spellcheck="false" class="w-full rounded-lg bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-slate-100 outline-none focus:border-amber-500">${escapeHtml(saved?.code || '# Write your capstone Python solution here...\n')}</textarea>
          <div class="flex flex-wrap gap-2">
            <button onclick="runPythonChallengeTask('${ch.id}','${t.id}')" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Run &amp; Verify Task</button>
            <button onclick="document.getElementById('py-ch-sol-${key}').classList.toggle('hidden')" class="px-3 py-1.5 rounded-lg bg-purple-500/15 text-purple-300 text-xs">Show Reference Solution</button>
          </div>
          <div id="py-ch-sol-${key}" class="hidden">${renderPythonCodeBlock(t.solutionCode, 'Reference Solution')}</div>
          <div id="py-ch-out-${key}"></div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

async function runPythonChallengeTask(chId, taskId) {
  const ch = getPythonChallengesSafe().find(c => c.id === chId);
  const task = ch?.tasks?.find(t => t.id === taskId);
  const key = `${chId}:${taskId}`;
  const ed = document.getElementById(`py-ch-${key}`);
  const out = document.getElementById(`py-ch-out-${key}`);
  if (!task || !ed || !out) return;
  out.innerHTML = `<div class="text-xs text-amber-300">Running &amp; checking challenge inside Pyodide sandbox...</div>`;
  const res = await runPythonSandboxed(ed.value, task.testCode);
  const passed = Boolean(res.ok && res.testPassed);
  STATE.pythonChallengeTasks = STATE.pythonChallengeTasks || {};
  STATE.pythonChallengeTasks[key] = { passed, code: ed.value };
  if (passed) logActivity('py-challenge', `Verified Python Challenge: ${task.title}`, ch.title, 'python');
  saveState();
  const box = document.getElementById(`py-ch-out-${key}`);
  if (box) {
    box.innerHTML = renderPythonOutputHtml(res, true);
    if (window.lucide) lucide.createIcons();
  }
  showToast(passed ? 'Capstone challenge verified!' : 'Check test assertions and retry.', passed ? 'success' : 'error');
}

// ==================== 8. INTERVIEW PREPARATION ====================
function renderPythonInterview(el) {
  const faqs = getPythonFaqSafe();
  const qs = getPythonQuestionsSafe().filter(q => q.isInterview);
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const filteredFaq = faqs.filter(f => PY_INT_FAQ_LEVEL === 'All' || f.level === PY_INT_FAQ_LEVEL);

  el.innerHTML = `<div class="space-y-5">
    ${renderPythonShellHeader('Python Interview Preparation Hub', 'Quick-Check FAQ from Day 6–8 PPTs plus hands-on coding & debugging interview challenges.', `<button onclick="startPythonAssessment('Python Interview Assessment')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold">Timed Interview Mock →</button>`)}

    <div class="card-surface rounded-xl p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-purple-300">Frequently Asked Python &amp; pandas Interview Q&amp;A</h3>
        <div class="flex gap-1.5">
          ${levels.map(lv => `<button onclick="PY_INT_FAQ_LEVEL='${lv}';renderCurrentPage()" class="px-2.5 py-1 rounded-lg text-xs border ${PY_INT_FAQ_LEVEL === lv ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-900 border-slate-700 text-slate-300'}">${lv}</button>`).join('')}
        </div>
      </div>
      <div class="space-y-2.5">
        ${filteredFaq.map((f, i) => `<details ${i < 2 ? 'open' : ''} class="rounded-xl bg-slate-900/60 border border-slate-800 overflow-hidden">
          <summary class="px-4 py-3 cursor-pointer text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 hover:bg-slate-800/40">
            <span class="flex items-center gap-2"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/15 text-purple-300">${escapeHtml(f.level)}</span><span>${escapeHtml(f.q)}</span></span>
          </summary>
          <div class="px-4 pb-4 pt-2 border-t border-slate-800/70 space-y-2">
            <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(f.a)}</p>
            ${f.code ? renderPythonCodeBlock(f.code, 'Runnable Snippet', `<button onclick="tryInPythonPlayground(this.getAttribute('data-code'))" data-code="${escapeAttr(f.code)}" class="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-300 text-[11px]">Playground →</button>`) : ''}
          </div>
        </details>`).join('')}
      </div>
    </div>

    <div class="card-surface rounded-xl p-5 space-y-3">
      <h3 class="text-sm font-bold text-amber-400">Hands-On Interview Coding Challenges (${qs.length})</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${qs.map(q => renderPythonQuestionCardHtml(q)).join('')}
      </div>
    </div>
  </div>`;
}

// ==================== 9. SELF ASSESSMENT ====================
function startPythonAssessment(category, dsId = null) {
  const qs = getPythonQuestionsSafe();
  let pool = [];
  if (category === 'Beginner Python (Day 6)') pool = qs.filter(q => q.level === 1 && (q.kind === 'code' || q.kind === 'predict')).slice(0, 5);
  else if (category === 'Intermediate NumPy & pandas (Day 7)') pool = qs.filter(q => q.level === 2 && (q.kind === 'code' || q.kind === 'predict')).slice(0, 5);
  else if (category === 'Advanced Cleaning & Charts (Day 8)') pool = qs.filter(q => q.level === 3 && (q.kind === 'code' || q.kind === 'predict')).slice(0, 5);
  else if (category === 'Python Interview Assessment') pool = qs.filter(q => q.isInterview).slice(0, 5);
  else if (dsId) pool = qs.filter(q => q.dataset === dsId).slice(0, 5);
  else pool = [...qs.filter(q => q.level === 1).slice(0, 3), ...qs.filter(q => q.level === 2).slice(0, 3), ...qs.filter(q => q.level === 3).slice(0, 2)];

  if (PY_ASSESS_SESSION?.timerInt) clearInterval(PY_ASSESS_SESSION.timerInt);
  PY_ASSESS_SESSION = {
    category, questions: pool, idx: 0, answers: {}, startTime: Date.now(),
    durationSec: pool.length * 180, finishedReport: null, timerInt: null, grading: false
  };
  PY_ASSESS_SESSION.timerInt = setInterval(() => {
    const tEl = document.getElementById('py-assess-timer');
    if (!tEl || !PY_ASSESS_SESSION || PY_ASSESS_SESSION.finishedReport) { clearInterval(PY_ASSESS_SESSION?.timerInt); return; }
    const elapsed = Math.floor((Date.now() - PY_ASSESS_SESSION.startTime) / 1000);
    const left = Math.max(0, PY_ASSESS_SESSION.durationSec - elapsed);
    tEl.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    if (left === 0) finishPythonAssessment();
  }, 1000);
  navigate('py-assessment');
}

function saveCurrentPythonAssessAnswer() {
  if (!PY_ASSESS_SESSION || PY_ASSESS_SESSION.finishedReport) return;
  const q = PY_ASSESS_SESSION.questions[PY_ASSESS_SESSION.idx];
  if (!q) return;
  if (q.kind === 'code' || q.kind === 'debug') {
    const ed = document.getElementById('py-assess-editor');
    if (ed) PY_ASSESS_SESSION.answers[q.id] = { code: ed.value };
  }
}

async function finishPythonAssessment() {
  const s = PY_ASSESS_SESSION;
  if (!s || s.grading || s.finishedReport) return;
  saveCurrentPythonAssessAnswer();
  s.grading = true;
  if (s.timerInt) clearInterval(s.timerInt);
  renderCurrentPage();

  let obtained = 0, totalMarks = 0, correctCnt = 0, incorrectCnt = 0;
  const details = [];
  for (const q of s.questions) {
    totalMarks += (q.marks || 10);
    const ans = s.answers[q.id] || {};
    let isCorrect = false;
    if (q.kind === 'predict' || q.kind === 'concept') {
      isCorrect = ans.opt !== undefined && Number(ans.opt) === Number(q.correctOption);
      if (ans.opt !== undefined) recordPythonQuestionResult(q, isCorrect, q.snippet || '', Number(ans.opt));
    } else {
      const code = ans.code || '';
      if (code.trim()) {
        const res = await runPythonSandboxed(code, q.testCode || '');
        isCorrect = Boolean(res.ok && res.testPassed);
        recordPythonQuestionResult(q, isCorrect, code, null);
      }
    }
    const pts = isCorrect ? (q.marks || 10) : 0;
    obtained += pts;
    if (isCorrect) correctCnt++; else incorrectCnt++;
    details.push({ q, isCorrect, score: pts, maxMarks: q.marks || 10 });
  }

  const pct = totalMarks > 0 ? Math.round((obtained / totalMarks) * 100) : 0;
  const storedReport = {
    category: s.category, date: new Date().toISOString().slice(0, 10),
    timeSec: Math.floor((Date.now() - s.startTime) / 1000),
    score: obtained, maxMarks: totalMarks, pct, correct: correctCnt, incorrect: incorrectCnt,
    skillLabel: classifyPythonSkill(pct)
  };
  STATE.pythonAssessments = STATE.pythonAssessments || [];
  STATE.pythonAssessments.push(storedReport);
  logActivity('py-assessment', `Completed ${s.category}`, `Score: ${pct}% (${obtained}/${totalMarks})`, 'python');
  saveState();
  s.grading = false;
  s.finishedReport = { ...storedReport, details };
  renderCurrentPage();
}

function renderPythonAssessment(el) {
  if (PY_ASSESS_SESSION?.grading) {
    el.innerHTML = `<div class="card-surface rounded-2xl p-8 text-center space-y-2"><div class="text-sm font-bold text-amber-300">Auto-Grading Python Assessment in Pyodide Sandbox...</div><p class="text-xs text-slate-400">Executing test suites cleanly against your answers.</p></div>`;
    return;
  }
  if (PY_ASSESS_SESSION?.finishedReport) {
    const r = PY_ASSESS_SESSION.finishedReport;
    el.innerHTML = `<div class="space-y-5">
      <div class="card-surface rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><div class="text-xs text-amber-400 font-semibold uppercase">Python Assessment Report</div><h2 class="text-2xl font-bold mt-0.5">${escapeHtml(r.category)}</h2></div>
          <button onclick="PY_ASSESS_SESSION=null;renderCurrentPage()" class="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold">Back to Assessments</button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${kpiCard('Accuracy', `${r.pct}%`, 'percent', r.pct >= 75 ? 'emerald' : 'amber')}
          ${kpiCard('Marks', `${r.score}/${r.maxMarks}`, 'award', 'blue')}
          ${kpiCard('Correct / Wrong', `${r.correct} / ${r.incorrect}`, 'check-circle-2', 'purple')}
          ${kpiCard('Time', `${Math.floor(r.timeSec / 60)}m ${r.timeSec % 60}s`, 'clock', 'rose')}
        </div>
      </div>
      <div class="card-surface rounded-xl p-5 space-y-2">
        <h3 class="text-sm font-bold">Question-by-Question Breakdown</h3>
        ${r.details.map((d, i) => `<div class="p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
          <span>${i + 1}. ${escapeHtml(d.q.title)}</span>
          <span class="font-semibold ${d.isCorrect ? 'text-emerald-400' : 'text-rose-400'}">${d.isCorrect ? '✓ PASS' : '✗ FAIL'} (${d.score}/${d.maxMarks})</span>
        </div>`).join('')}
      </div>
    </div>`;
    return;
  }
  if (PY_ASSESS_SESSION) {
    const s = PY_ASSESS_SESSION;
    const q = s.questions[s.idx];
    const ans = s.answers[q.id] || {};
    const left = Math.max(0, s.durationSec - Math.floor((Date.now() - s.startTime) / 1000));
    const timeStr = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    const isChoice = q.kind === 'predict' || q.kind === 'concept';
    el.innerHTML = `<div class="space-y-4">
      <div class="card-surface rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div><div class="text-xs text-amber-400 font-semibold">${escapeHtml(s.category)}</div><div class="text-sm font-bold">Question ${s.idx + 1} of ${s.questions.length}: ${escapeHtml(q.title)}</div></div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-sm text-amber-400" id="py-assess-timer">${timeStr}</span>
          <button onclick="openConfirmModal('Finish Python Assessment?','Submit all answers and run Pyodide test validation?', finishPythonAssessment)" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Finish &amp; Grade</button>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${s.questions.map((item, i) => `<button onclick="saveCurrentPythonAssessAnswer();PY_ASSESS_SESSION.idx=${i};renderCurrentPage()" class="w-8 h-8 rounded-lg text-xs font-semibold border ${i === s.idx ? 'bg-amber-500 text-slate-950 border-amber-400' : (s.answers[item.id]?.code || s.answers[item.id]?.opt !== undefined) ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 border-slate-700 text-slate-400'}">${i + 1}</button>`).join('')}
      </div>
      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="text-xs text-slate-400">${escapeHtml(q.topic)} • ${escapeHtml(q.difficulty)} • ${q.marks} Marks</div>
        <p class="text-sm text-slate-200">${escapeHtml(q.statement)}</p>
        ${isChoice ? `
          ${q.snippet ? renderPythonCodeBlock(q.snippet, 'Snippet') : ''}
          <div class="space-y-2">${q.options.map((o, oi) => `<button onclick="PY_ASSESS_SESSION.answers['${q.id}']={opt:${oi}};renderCurrentPage()" class="w-full text-left p-3 rounded-lg border text-xs font-mono ${ans.opt === oi ? 'bg-amber-500/15 border-amber-400 text-slate-100' : 'bg-slate-900/60 border-slate-800 text-slate-300'}">${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}</button>`).join('')}</div>`
        : `<textarea id="py-assess-editor" rows="8" spellcheck="false" class="w-full rounded-lg bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-slate-100 outline-none">${escapeHtml(ans.code !== undefined ? ans.code : (q.starterCode || ''))}</textarea>`}
        <div class="flex justify-between pt-2">
          <button ${s.idx <= 0 ? 'disabled' : ''} onclick="saveCurrentPythonAssessAnswer();PY_ASSESS_SESSION.idx--;renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-slate-800 disabled:opacity-40 text-xs">← Previous</button>
          <button ${s.idx >= s.questions.length - 1 ? 'disabled' : ''} onclick="saveCurrentPythonAssessAnswer();PY_ASSESS_SESSION.idx++;renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold disabled:opacity-40 text-xs">Next Question →</button>
        </div>
      </div>
    </div>`;
    return;
  }

  const cats = [
    { name: 'Beginner Python (Day 6)', desc: '5 questions • Variables, operators, strings, lists/dicts, loops & functions', badge: '15 min' },
    { name: 'Intermediate NumPy & pandas (Day 7)', desc: '5 questions • Arrays, statistics, Series, DataFrames, loc/iloc & filtering', badge: '15 min' },
    { name: 'Advanced Cleaning & Charts (Day 8)', desc: '5 questions • Null/duplicate cleanup, dates, groupby, merge & Matplotlib', badge: '15 min' },
    { name: 'Python Interview Assessment', desc: '5 questions • Key Quick Check & capstone pipeline tasks', badge: '15 min' },
    { name: 'Full Python Mock Test', desc: '8 questions • Day 6 → Day 8 comprehensive evaluation', badge: '24 min' }
  ];
  const past = STATE.pythonAssessments || [];
  el.innerHTML = `<div class="space-y-5">
    ${renderPythonShellHeader('Python Self Assessment', 'Timed coding and output checks evaluated automatically in Pyodide Worker.')}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      ${cats.map(c => `<div class="card-surface rounded-xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between"><span class="font-semibold text-sm">${escapeHtml(c.name)}</span><span class="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">${c.badge}</span></div>
          <p class="text-xs text-slate-400 mt-1">${escapeHtml(c.desc)}</p>
        </div>
        <button onclick="startPythonAssessment('${escapeAttr(c.name)}')" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Start Assessment</button>
      </div>`).join('')}
    </div>
    ${past.length ? `<div class="card-surface rounded-xl p-5 space-y-2"><h3 class="text-sm font-bold">Past Python Assessment Reports</h3><div class="space-y-1.5">${past.slice().reverse().map(a => `<div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"><span>${escapeHtml(a.category)} <span class="text-slate-500">(${a.date})</span></span><span class="font-mono font-bold text-emerald-400">${a.score}/${a.maxMarks} (${a.pct}%)</span></div>`).join('')}</div></div>` : ''}
  </div>`;
}

// ==================== 10. PYTHON MY PROGRESS ====================
function renderPythonProgress(el) {
  const pm = getPythonMetrics();
  const qs = getPythonQuestionsSafe();
  el.innerHTML = `<div class="space-y-5">
    ${renderPythonShellHeader('Python Learning Progress', 'Independent analytics across your 11 Python topics and 100 practice questions.', `<button onclick="navigate('dashboard')" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Open Common Dashboard →</button>`)}

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
      ${kpiCard('Topics Completed', `${pm.completedTopics}/${pm.totalTopics}`, 'book-open', 'blue')}
      ${kpiCard('Questions Solved', `${pm.correct}/${pm.totalQuestions}`, 'check-circle-2', 'emerald')}
      ${kpiCard('Attempted / Left', `${pm.attempted} / ${pm.remaining}`, 'clock', 'amber')}
      ${kpiCard('Completion %', `${pm.completionPct}%`, 'trending-up', 'purple')}
      ${kpiCard('Python Accuracy', pm.totalSubmissions ? `${pm.accuracy}%` : '—', 'target', 'blue')}
      ${kpiCard('Skill Classification', pm.skillLevel.split('–')[0].trim(), 'award', 'rose')}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="card-surface rounded-xl p-4"><h3 class="text-sm font-semibold mb-3">Python Topic Completion &amp; Accuracy (%)</h3><div class="relative h-60"><canvas id="py-prog-chart-topic"></canvas></div></div>
      <div class="card-surface rounded-xl p-4"><h3 class="text-sm font-semibold mb-3">Difficulty-Wise Python Progress (Solved vs Total)</h3><div class="relative h-60"><canvas id="py-prog-chart-diff"></canvas></div></div>
    </div>

    <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between"><h3 class="text-sm font-bold">Topic-Wise Python Breakdown</h3><span class="text-xs font-mono text-amber-400">${pm.correct}/${pm.totalQuestions} solved (${pm.completionPct}%)</span></div>
      <div class="divide-y divide-slate-800/80">
        ${Object.entries(pm.topicStats).map(([t, s]) => `<div class="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex-1 min-w-0 space-y-1">
            <div class="flex justify-between text-xs font-semibold"><span>L${s.level} • ${escapeHtml(t)}</span><span class="font-mono text-emerald-400">${s.completionPct}%</span></div>
            <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-amber-400" style="width:${s.completionPct}%"></div></div>
          </div>
          <div class="flex items-center gap-3 text-xs shrink-0">
            <span class="text-slate-400">Solved: <strong class="text-emerald-400">${s.solved}/${s.total}</strong></span>
            <span class="text-slate-400">Acc: <strong class="text-blue-400">${s.totalSubmissions ? s.accuracyPct + '%' : '—'}</strong></span>
            <button onclick="practicePythonTopic('${escapeAttr(t)}')" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-bold">Practice →</button>
          </div>
        </div>`).join('')}
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="card-surface rounded-xl p-4 space-y-2"><h3 class="text-sm font-semibold text-emerald-400">Strong Python Topics</h3>${pm.strongTopics.length ? pm.strongTopics.map(s => `<div class="flex justify-between text-xs p-2 rounded bg-emerald-500/10"><span>${escapeHtml(s.topic)}</span><span class="font-mono text-emerald-400">${s.acc}%</span></div>`).join('') : '<p class="text-xs text-slate-400">Solve questions with ≥75% accuracy to unlock.</p>'}</div>
      <div class="card-surface rounded-xl p-4 space-y-2"><h3 class="text-sm font-semibold text-amber-400">Needs Practice</h3>${pm.weakTopics.length ? pm.weakTopics.map(w => `<div class="flex justify-between text-xs p-2 rounded bg-amber-500/10"><span>${escapeHtml(w.topic)}</span><span class="font-mono text-amber-400">${w.acc}%</span></div>`).join('') : '<p class="text-xs text-slate-400">No weak Python topics flagged yet.</p>'}</div>
      <div class="card-surface rounded-xl p-4 space-y-2"><h3 class="text-sm font-semibold text-blue-400">Bookmarked Python Qs (${(STATE.pythonBookmarkedQuestions || []).length})</h3>${(STATE.pythonBookmarkedQuestions || []).length ? STATE.pythonBookmarkedQuestions.map(qid => { const q = qs.find(x => x.id === qid); return q ? `<button onclick="openPythonQuestion('${qid}')" class="w-full text-left text-xs p-2 rounded bg-slate-900/60 hover:bg-slate-800 block">${escapeHtml(q.title)} →</button>` : ''; }).join('') : '<p class="text-xs text-slate-400">Bookmark tricky Python problems to review here.</p>'}</div>
    </div>
  </div>`;

  if (window.Chart) {
    const textColor = STATE.theme === 'light' ? '#334155' : '#94a3b8';
    const gridColor = STATE.theme === 'light' ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.12)';
    const tLabels = Object.keys(pm.topicStats);
    CHARTS.py1 = new Chart(document.getElementById('py-prog-chart-topic'), {
      type: 'bar',
      data: {
        labels: tLabels.map(t => t.length > 18 ? t.slice(0, 17) + '…' : t),
        datasets: [
          { label: 'Completion %', data: tLabels.map(t => pm.topicStats[t].completionPct), backgroundColor: '#f59e0b', borderRadius: 5 },
          { label: 'Accuracy %', data: tLabels.map(t => pm.topicStats[t].accuracyPct), backgroundColor: '#38bdf8', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 9 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor } } } }
    });
    const dLabels = Object.keys(pm.difficultyStats);
    CHARTS.py2 = new Chart(document.getElementById('py-prog-chart-diff'), {
      type: 'bar',
      data: {
        labels: dLabels,
        datasets: [
          { label: 'Solved', data: dLabels.map(d => pm.difficultyStats[d].solved), backgroundColor: '#10b981', borderRadius: 5 },
          { label: 'Total', data: dLabels.map(d => pm.difficultyStats[d].total), backgroundColor: 'rgba(245,158,11,0.25)', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0, color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor } } } }
    });
  }
}

// ==================== 11. PYTHON RESOURCES ====================
function renderPythonResources(el) {
  const datasets = getPythonDatasetsSafe();
  const pptDecks = [
    { f: 'Data_Analysis_Day6.pptx', path: 'python%20reources/Data_Analysis_Day6.pptx', cheatTitle: 'Python Day 6 Cheat Sheet (PPTX)', cheatFile: 'Python_Day6_Cheat_Sheet.pptx', s: '77 Slides', t: 'Variables, Types, Operators, Strings, Lists, Dicts, Loops & Functions', id: 'py-d6-m1' },
    { f: 'Data_Analysis_Day7.pptx', path: 'python%20reources/Data_Analysis_Day7.pptx', cheatTitle: 'Python Day 7 Cheat Sheet (PPTX)', cheatFile: 'Python_Day7_Cheat_Sheet.pptx', s: '82 Slides', t: 'NumPy Arrays, Statistics, pandas Series/DataFrames, loc/iloc & Filters', id: 'py-d7-m1' },
    { f: 'Data_Analysis_Day8.pptx', path: 'python%20reources/Data_Analysis_Day8.pptx', cheatTitle: 'Python Day 8 Cheat Sheet (PPTX)', cheatFile: 'Python_Day8_Cheat_Sheet.pptx', s: '77 Slides', t: 'Data Cleaning, Dates, np.where, groupby, merge & Matplotlib Charts', id: 'py-d8-m1' }
  ];
  const notes = [
    { title: 'Day 6 Python Basics Summary', file: 'python_day6_notes.txt', body: "PYTHON DAY 6 CHEAT SHEET\n- Variables: x = 10 | type(x) -> int, float, str, bool\n- Operators: + - * / // % ** | == != > < >= <= | and or not\n- f-string: f'Total: {amount}'\n- Strings: s[0], s[-1], s[1:4], len(s), .strip(), .lower(), .title(), .split()\n- Collections: list [], tuple (), dict {k: v}\n- Control Flow: if / elif / else, for item in seq, while cond\n- Function: def fn(x, rate=0.18): return x + x * rate\n" },
    { title: 'Day 7 NumPy & pandas Basics', file: 'python_day7_notes.txt', body: "PYTHON DAY 7 CHEAT SHEET\n- NumPy: import numpy as np | a = np.array([...]) | a.shape, a.dtype, .sum(), .mean(), .max(), .min()\n- 2D: grid.sum(axis=0) columns | grid.sum(axis=1) rows\n- Filter: a[a > 1000] | np.where(a > 1000, 'Large', 'Small')\n- pandas: import pandas as pd | df = pd.read_csv('sales.csv')\n- Explore: df.head(), df.tail(), df.info(), df.describe(), df.shape, df.columns\n- Select: df['col'], df[['c1','c2']], df.loc[row_label, col], df.iloc[pos]\n- Filter/Sort: df[(df['city']=='Kanpur') & (df['amount']>1000)].sort_values('amount', ascending=False)\n" },
    { title: 'Day 8 Cleaning, Merge & Charts', file: 'python_day8_notes.txt', body: "PYTHON DAY 8 CHEAT SHEET\n- Inspect nulls/dups: df.isnull().sum(), df.duplicated().sum()\n- Clean: df.drop_duplicates(), df['city'].fillna('Unknown'), df.dropna(subset=['amount'])\n- Text: df['col'].str.strip().str.title()\n- Types/Dates: pd.to_datetime(df['order_date'], format='%d-%m-%Y'), .astype(int), df.reset_index(drop=True)\n- Group/Merge: df.groupby('city')['amount'].agg(['count','sum']) | df.merge(customers, on='customer', how='left')\n- Save/Plot: df.to_csv('clean_sales.csv', index=False) | plt.savefig('chart.png') BEFORE plt.show()\n" }
  ];
  window._PY_NOTES = notes;

  el.innerHTML = `<div class="space-y-5">
    ${renderPythonShellHeader('Python Resources, PPT Cheat Sheets & Sample CSVs', 'Download original Day 6–8 PowerPoint presentations as cheat sheets, quick summary .txt notes, and practice CSV datasets.')}

    <div class="card-surface rounded-xl p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold flex items-center gap-2"><i data-lucide="presentation" class="w-4 h-4 text-amber-400"></i> Official Day 6–8 PowerPoint Cheat Sheets (.pptx)</h3>
        <span class="text-xs text-slate-400">Source presentations from your KQube Python syllabus</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        ${pptDecks.map((p, i) => `
          <div class="p-4 rounded-xl bg-slate-900/60 border border-amber-500/25 flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-bold text-amber-300">${escapeHtml(p.cheatTitle)}</span>
                <span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold">${escapeHtml(p.s)}</span>
              </div>
              <div class="text-[11px] text-slate-400 font-mono mt-1">${escapeHtml(p.f)}</div>
              <p class="text-xs text-slate-300 mt-1.5">${escapeHtml(p.t)}</p>
            </div>
            <div class="flex gap-2">
              <a href="${p.path}" download="${escapeAttr(p.cheatFile)}" onclick="showToast('Downloading ${escapeAttr(p.cheatFile)}','success')" class="flex-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold text-center">Download .pptx</a>
              <button onclick="openPythonTopic('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium">Lesson →</button>
              <button onclick="downloadFile(window._PY_NOTES[${i}].file, window._PY_NOTES[${i}].body)" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium">.txt</button>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div class="card-surface rounded-xl p-5 space-y-3">
      <h3 class="text-sm font-bold">Download Python Practice CSV Datasets (.csv)</h3>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${['sales_csv', 'raw_sales_csv', 'customers_csv'].map(id => {
          const d = datasets[id];
          if (!d) return '';
          const fname = `${id.replace('_csv', '')}.csv`;
          return `<div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-2">
            <div><div class="text-xs font-semibold">${escapeHtml(fname)}</div><div class="text-[11px] text-slate-400">${d.rows.length} rows • ${d.columns.length} cols</div></div>
            <button onclick="downloadFile('${fname}', getPythonDatasetsSafe()['${id}'].csvContent, 'text/csv')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium shrink-0">Download .csv</button>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}
