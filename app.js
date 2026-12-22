// ==================== STATE & STORAGE ====================
const STORAGE_USERS_KEY = 'sql_practice_lab_users_v1';
const STORAGE_ACTIVE_USER_KEY = 'sql_practice_lab_active_user_v1';

const DEFAULT_PROGRESS = () => ({
  completedTopics: [],
  bookmarkedTopics: [],
  bookmarkedQuestions: [],
  questionResults: {}, // qId -> { status: 'correct'|'partial'|'incorrect', score, maxMarks, attempts, lastSql, updatedAt }
  challengeTasks: {},  // "chId:taskId" -> { passed: true, sql }
  challengeInsights: {}, // chId -> text
  assessments: [],     // { id, category, date, score, maxMarks, pct, correct, total, timeSec, topicBreakdown, skillLabel }
  pythonCompletedTopics: [],
  pythonBookmarkedTopics: [],
  pythonBookmarkedQuestions: [],
  pythonQuestionResults: {},
  pythonChallengeTasks: {},
  pythonAssessments: [],
  dailyStats: {},      // YYYY-MM-DD -> { activities: number, sqlSolved: number, pythonSolved: number }
  activities: [],      // { type, label, detail, time, date }
  sessions: 1,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  secondsSpent: 0,
  theme: 'dark',
  defaultDialect: 'sqlite',
  defaultStartPage: 'home'
});

let SQL_ENGINE = null;
let SQL_READY = false;
let ACTIVE_DBS = {}; // dbId -> sql.js Database instance
let CURRENT_PAGE = 'home';
let LAST_SQL_PAGE = 'practice';
let LAST_PY_PAGE = 'py-learn';
let CURRENT_USER = 'student_default';
let USERS = {};
let STATE = DEFAULT_PROGRESS();

// View-specific UI state
let LEARN_SELECTED_ID = CURRICULUM[0].id;
let LEARN_SEARCH = '';
let LEARN_FILTER = 'all'; // all | pptx | supp
let LEARN_LEVEL_FILTER = 'all'; // all | 1 | 2 | 3 | 4 | 5
let LEARN_EXPAND_ALL = true;
let LEARN_MOBILE_TOPICS_OPEN = false;
let PG_DB = 'shop_db';
let PG_DIALECT = 'sqlite';
let PG_PREVIEW_TABLE = null;
let PG_MOBILE_SCHEMA_OPEN = false;
let PRAC_VIEW = 'all'; // all | topics | databases | progress
let PRAC_DB = 'shop_db';
let PRAC_DB_PREVIEW_TABLE = null;
let PRAC_FILTERS = { level: 'all', topic: 'all', difficulty: 'all', db: 'all', domain: 'all', status: 'all', search: '' };
let ACTIVE_QUESTION_ID = null;
let ACTIVE_LEVEL = 1;
let EXP_DB = 'shop_db';
let EXP_DIALECT = 'sqlite';
let EXP_TABLE = null;
let ACTIVE_DOMAIN_DB = 'ecommerce_db';
let ACTIVE_CHALLENGE_ID = CHALLENGES[0].id;
let ACTIVE_CHALLENGE_TASK_ID = CHALLENGES[0].tasks[0].id;
let INTERVIEW_FAQ_LEVEL = 'All';
let ASSESS_SESSION = null; // { category, questions, idx, answers: {}, startTime, timerInt, durationSec }
let CHARTS = {};

// Safe storage helpers
function safeGet(k, fallback = null) {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function safeSet(k, v) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { console.warn('localStorage save failed:', e); }
}

function loadUserStore(bumpSession = true) {
  USERS = safeGet(STORAGE_USERS_KEY, {});
  if (!USERS || Object.keys(USERS).length === 0) {
    USERS = {
      student_default: { id: 'student_default', name: 'Guest Learner', email: 'learner@kqubelearninglab.edu', progress: DEFAULT_PROGRESS() }
    };
  }
  const savedActive = safeGet(STORAGE_ACTIVE_USER_KEY, null);
  CURRENT_USER = (savedActive && USERS[savedActive]) ? savedActive : Object.keys(USERS)[0];
  STATE = Object.assign(DEFAULT_PROGRESS(), USERS[CURRENT_USER].progress || {});
  if (bumpSession) {
    const today = new Date().toISOString().slice(0, 10);
    if (STATE.lastActiveDate !== today) {
      STATE.sessions = (STATE.sessions || 0) + 1;
      STATE.streakDays = (STATE.streakDays || 0) + 1;
      STATE.lastActiveDate = today;
    }
    saveState();
  }
}

function syncLatestUserProgress() {
  const freshUsers = safeGet(STORAGE_USERS_KEY, null);
  if (freshUsers && freshUsers[CURRENT_USER]?.progress) {
    USERS = freshUsers;
    STATE = Object.assign(DEFAULT_PROGRESS(), freshUsers[CURRENT_USER].progress);
  }
}

function tickLearningTime() {
  if (document.hidden) return;
  syncLatestUserProgress();
  STATE.secondsSpent = (STATE.secondsSpent || 0) + 10;
  saveState();
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_USERS_KEY || e.key === STORAGE_ACTIVE_USER_KEY) {
    loadUserStore(false);
    applyTheme();
    renderCurrentPage();
  }
});

function saveState() {
  if (!CURRENT_USER || !USERS[CURRENT_USER]) return;
  USERS[CURRENT_USER].progress = STATE;
  safeSet(STORAGE_USERS_KEY, USERS);
  safeSet(STORAGE_ACTIVE_USER_KEY, CURRENT_USER);
}

function logActivity(type, label, detail, moduleName = 'sql') {
  const today = new Date().toISOString().slice(0, 10);
  STATE.activities.unshift({
    type,
    module: moduleName,
    label,
    detail,
    date: today,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  if (STATE.activities.length > 40) STATE.activities.pop();
  STATE.dailyStats = STATE.dailyStats || {};
  const entry = STATE.dailyStats[today] || { activities: 0, sqlSolved: 0, pythonSolved: 0 };
  entry.activities += 1;
  STATE.dailyStats[today] = entry;
  saveState();
}

// ==================== TOAST & MODAL ====================
function showToast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  const colors = {
    success: 'bg-emerald-600 text-white border-emerald-400/40',
    error: 'bg-rose-600 text-white border-rose-400/40',
    warn: 'bg-amber-600 text-white border-amber-400/40',
    info: 'bg-blue-600 text-white border-blue-400/40'
  };
  el.className = `px-4 py-2.5 rounded-lg shadow-xl border text-sm font-medium flex items-center gap-2 transition-all duration-300 ${colors[type] || colors.info}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2800);
}

function openConfirmModal(title, body, onConfirm) {
  const m = document.getElementById('confirm-modal');
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-body').textContent = body;
  m.classList.remove('hidden');
  m.classList.add('flex');
  const btn = document.getElementById('confirm-ok-btn');
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener('click', () => { closeConfirmModal(); onConfirm(); });
}

function closeConfirmModal() {
  const m = document.getElementById('confirm-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function copyText(text, label = 'SQL copied to clipboard') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(label, 'success')).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}
function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed'; ta.style.left = '-9999px';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast(label, 'success'); } catch { showToast('Copy failed', 'error'); }
  ta.remove();
}

function copyFromAttr(btn) {
  const raw = btn.getAttribute('data-copy') || '';
  copyText(raw);
}

function escapeHtml(s) {
  if (s === null || s === undefined) return '<span class="italic opacity-50">NULL</span>';
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeAttr(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightSql(sql) {
  let esc = String(sql).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  esc = esc.replace(/(--[^\n]*)/g, '<span class="sql-cmt">$1</span>');
  esc = esc.replace(/('(?:[^'\\]|\\.)*')/g, '<span class="sql-str">$1</span>');
  const kw = /\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|DATABASE|TABLE|ALTER|ADD|MODIFY|RENAME|DROP|COLUMN|USE|SHOW|DESCRIBE|DISTINCT|AS|AND|OR|NOT|IN|BETWEEN|IS|NULL|LIKE|EXISTS|ORDER|BY|ASC|DESC|LIMIT|OFFSET|GROUP|HAVING|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|JOIN|ON|WITH|RECURSIVE|UNION|INTERSECT|EXCEPT|ALL|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION|ROWS|RANGE|UNBOUNDED|PRECEDING|CURRENT|ROW|PRIMARY|KEY|FOREIGN|REFERENCES|EXPLAIN|QUERY|PLAN|INDEX|BEGIN|TRANSACTION|COMMIT|ROLLBACK|VIEW)\b/gi;
  esc = esc.replace(kw, '<span class="sql-kw">$1</span>');
  const fn = /\b(COUNT|SUM|AVG|MIN|MAX|ROUND|COALESCE|NULLIF|IFNULL|ISNULL|UPPER|LOWER|TRIM|LENGTH|CHAR_LENGTH|CONCAT|SUBSTR|SUBSTRING|REPLACE|YEAR|MONTH|DAY|DATEDIFF|DATE_FORMAT|STR_TO_DATE|TO_CHAR|CURDATE|NOW|strftime|julianday|RANK|DENSE_RANK|ROW_NUMBER|LAG|LEAD|sqlite_version|VERSION)\b/gi;
  esc = esc.replace(fn, '<span class="sql-fn">$1</span>');
  return esc;
}

function formatSqlBasic(sql) {
  return sql
    .replace(/\s+/g, ' ')
    .replace(/\b(SELECT|FROM|WHERE|INNER JOIN|LEFT JOIN|RIGHT JOIN|JOIN|GROUP BY|HAVING|ORDER BY|LIMIT|UNION ALL|UNION|WITH)\b/gi, '\n$1')
    .replace(/^\n/, '')
    .trim();
}

// ==================== SQL.JS (SQLITE WASM) ENGINE ====================
async function initSqlEngine() {
  const badge = document.getElementById('engine-status-badge');
  try {
    if (typeof initSqlJs !== 'function') throw new Error('sql.js library did not load');
    try {
      SQL_ENGINE = await initSqlJs({
        locateFile: file => `https://cdn.jsdelivr.net/npm/sql.js@1.11.0/dist/${file}`
      });
    } catch (primaryErr) {
      SQL_ENGINE = await initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.11.0/${file}`
      });
    }
    SQL_READY = true;
    const mobBadge = document.getElementById('engine-status-mobile');
    badge.onclick = null;
    badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span>SQLite 3 WASM Ready</span>';
    badge.className = 'hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    if (mobBadge) {
      mobBadge.onclick = null;
      mobBadge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>SQL Ready</span>';
      mobBadge.className = 'xl:hidden inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    }
    getOrCreateDb('shop_db');
    renderCurrentPage();
  } catch (err) {
    SQL_READY = false;
    const mobBadge = document.getElementById('engine-status-mobile');
    badge.onclick = () => initSqlEngine();
    badge.title = 'Click to retry loading SQLite WASM';
    badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-rose-400"></span><span>SQLite WASM Offline (Retry)</span>';
    badge.className = 'hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30 cursor-pointer hover:bg-rose-500/25';
    if (mobBadge) {
      mobBadge.onclick = () => initSqlEngine();
      mobBadge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span><span>Retry</span>';
      mobBadge.className = 'xl:hidden inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30 cursor-pointer';
    }
  }
}

function createFreshDb(dbId) {
  if (!SQL_READY) throw new Error('SQLite WASM engine is still initializing.');
  const db = new SQL_ENGINE.Database();
  db.run('PRAGMA foreign_keys = ON;');
  db.run(DATABASES[dbId].sql);
  return db;
}

function getOrCreateDb(dbId) {
  if (!ACTIVE_DBS[dbId]) ACTIVE_DBS[dbId] = createFreshDb(dbId);
  return ACTIVE_DBS[dbId];
}

function resetDb(dbId) {
  if (ACTIVE_DBS[dbId]) { try { ACTIVE_DBS[dbId].close(); } catch {} }
  ACTIVE_DBS[dbId] = createFreshDb(dbId);
  showToast(`Reset ${DATABASES[dbId].name} to original state`, 'info');
}

function executeSql(dbId, sql, useFresh = false) {
  if (!SQL_READY) return { ok: false, error: 'SQLite WASM engine is still loading. Please wait a second and try again.' };
  const trimmed = (sql || '').trim();
  if (!trimmed) return { ok: false, error: 'Please enter a SQL query first.' };
  const t0 = performance.now();
  let db = null;
  try {
    db = useFresh ? createFreshDb(dbId) : getOrCreateDb(dbId);
    const results = db.exec(trimmed);
    const ms = (performance.now() - t0).toFixed(2);
    if (!results || results.length === 0) {
      return { ok: true, columns: [], rows: [], rowCount: 0, ms, message: 'Statement executed successfully (0 rows returned).' };
    }
    const last = results[results.length - 1];
    return { ok: true, columns: last.columns, rows: last.values, rowCount: last.values.length, ms };
  } catch (err) {
    return { ok: false, error: err.message, ms: (performance.now() - t0).toFixed(2) };
  } finally {
    if (useFresh && db) { try { db.close(); } catch {} }
  }
}

function getDbSchema(dbId) {
  if (!SQL_READY) return [];
  const db = getOrCreateDb(dbId);
  const tablesRes = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid;");
  if (!tablesRes.length) return [];
  return tablesRes[0].values.map(([name]) => {
    const info = db.exec(`PRAGMA table_info("${name}");`);
    const fks = db.exec(`PRAGMA foreign_key_list("${name}");`);
    const cnt = db.exec(`SELECT COUNT(*) FROM "${name}";`);
    const fkMap = {};
    if (fks.length) fks[0].values.forEach(r => { fkMap[r[3]] = `${r[2]}.${r[4]}`; });
    const cols = info.length ? info[0].values.map(r => ({
      name: r[1], type: r[2], notNull: r[3] === 1, pk: r[5] > 0, fk: fkMap[r[1]] || null
    })) : [];
    return { name, rowCount: cnt.length ? cnt[0].values[0][0] : 0, columns: cols };
  });
}

// ==================== AUTOMATIC QUERY EVALUATOR ====================
function normalizeCell(v) {
  if (v === null || v === undefined) return '__NULL__';
  if (typeof v === 'number') return Math.round(v * 100) / 100;
  const num = Number(v);
  if (!Number.isNaN(num) && String(v).trim() !== '') return Math.round(num * 100) / 100;
  return String(v).trim();
}

function evaluateQuery(question, userSql) {
  const userRes = executeSql(question.db, userSql, true);
  if (!userRes.ok) {
    return { status: 'incorrect', score: 0, maxMarks: question.marks || 10, userRes, feedback: [`SQL Error: ${userRes.error}`] };
  }
  const refRes = executeSql(question.db, question.solutionSql, true);
  if (!refRes.ok) {
    return { status: 'incorrect', score: 0, maxMarks: question.marks || 10, userRes, feedback: ['Internal reference query error.'] };
  }

  const maxMarks = question.marks || 10;
  const feedback = [];
  let scoreRatio = 0;

  const uCols = userRes.columns.map(c => c.toLowerCase());
  const rCols = refRes.columns.map(c => c.toLowerCase());
  const uRows = userRes.rows.map(r => r.map(normalizeCell));
  const rRows = refRes.rows.map(r => r.map(normalizeCell));

  const exactOrderMatch = JSON.stringify(uRows) === JSON.stringify(rRows);
  const sortRows = rows => [...rows].map(r => JSON.stringify(r)).sort();
  const unorderedMatch = JSON.stringify(sortRows(uRows)) === JSON.stringify(sortRows(rRows));
  const colsExact = JSON.stringify(uCols) === JSON.stringify(rCols);
  const colCountMatch = uCols.length === rCols.length;
  const rowCountMatch = uRows.length === rRows.length;

  const normalizedSql = userSql.replace(/\s+/g, ' ').trim().toUpperCase();
  const missingKw = (question.requiredKeywords || []).filter(kw => !normalizedSql.includes(kw.toUpperCase()));

  if (exactOrderMatch && colsExact) {
    scoreRatio = 1.0;
    feedback.push('Exact match on all rows, values, ordering, and column names!');
    if (missingKw.length) feedback.push(`Tip: Expected SQL construct(s) also include: ${missingKw.join(', ')}.`);
  } else if (!question.orderMatters && unorderedMatch && colsExact) {
    scoreRatio = 1.0;
    feedback.push('All rows, values, and columns match the expected result!');
    if (missingKw.length) feedback.push(`Tip: Expected SQL construct(s) also include: ${missingKw.join(', ')}.`);
  } else if (exactOrderMatch && colCountMatch) {
    scoreRatio = 0.85;
    feedback.push('Row values and order are 100% correct!');
    feedback.push(`Column alias mismatch: expected [${refRes.columns.join(', ')}], got [${userRes.columns.join(', ')}].`);
  } else if (unorderedMatch && colCountMatch) {
    scoreRatio = question.orderMatters ? 0.75 : 0.85;
    feedback.push('All row values match!');
    if (question.orderMatters) feedback.push('Ordering differs from expected ORDER BY requirement.');
    if (!colsExact) feedback.push(`Expected column names: [${refRes.columns.join(', ')}].`);
  } else if (rowCountMatch && colCountMatch) {
    const refSet = new Set(rRows.map(r => JSON.stringify(r)));
    const matched = uRows.filter(r => refSet.has(JSON.stringify(r))).length;
    if (matched > 0) {
      scoreRatio = Math.max(0.3, (matched / rRows.length) * 0.65);
      feedback.push(`Partial match: ${matched} of ${rRows.length} rows match the expected output.`);
    } else {
      scoreRatio = 0.15;
      feedback.push(`Row count (${uRows.length}) and column count (${uCols.length}) match, but values differ.`);
    }
  } else {
    feedback.push(`Output mismatch: expected ${rRows.length} row(s) × ${rCols.length} col(s), got ${uRows.length} row(s) × ${uCols.length} col(s).`);
    if (!colCountMatch) feedback.push(`Expected columns: [${refRes.columns.join(', ')}].`);
  }

  const score = Math.round(maxMarks * scoreRatio);
  const status = scoreRatio >= 0.99 ? 'correct' : (scoreRatio >= 0.5 ? 'partial' : 'incorrect');
  return { status, score, maxMarks, userRes, refRes, feedback };
}

// ==================== METRICS & SINGLE-SOURCE PROGRESS ENGINE ====================
function computeMetrics() {
  const validIds = new Set(QUESTIONS.map(q => q.id));
  const totalTopics = CURRICULUM.length;
  const completedTopics = (STATE.completedTopics || []).filter(id => CURRICULUM.some(c => c.id === id)).length;
  const totalQuestions = QUESTIONS.length;

  let attempted = 0;
  let correct = 0;
  let partial = 0;
  let incorrect = 0;
  let totalSubmissions = 0;
  let correctSubmissions = 0;

  QUESTIONS.forEach(q => {
    const r = STATE.questionResults?.[q.id];
    if (r) {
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
    }
  });

  const remaining = Math.max(0, totalQuestions - correct);
  const completionPct = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
  const accuracy = totalSubmissions > 0 ? Math.round((correctSubmissions / totalSubmissions) * 100) : 0;

  let skillLevel = 'Beginner – Getting Started';
  if (attempted >= 3 || (STATE.assessments || []).length > 0) {
    const avgAssess = STATE.assessments.length
      ? STATE.assessments.reduce((a, b) => a + b.pct, 0) / STATE.assessments.length
      : accuracy;
    const composite = Math.round((accuracy + avgAssess) / 2);
    skillLevel = classifySkill(composite);
  }

  // Ordered by eligible Learning SQL topics (Levels 1-3)
  const topicStats = {};
  CURRICULUM.filter(m => m.level <= 3).forEach(m => {
    if (!topicStats[m.topicTag]) {
      topicStats[m.topicTag] = {
        level: m.level, levelName: m.levelName, moduleId: m.id,
        total: 0, attempted: 0, correct: 0, solved: 0, remaining: 0,
        partial: 0, incorrect: 0, totalSubmissions: 0, correctSubmissions: 0,
        completionPct: 0, accuracyPct: 0
      };
    }
  });
  QUESTIONS.forEach(q => {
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
    const r = STATE.questionResults?.[q.id];
    if (r) {
      ts.attempted++;
      if (r.status === 'correct') { ts.correct++; ts.solved++; }
      else if (r.status === 'partial') ts.partial++;
      else ts.incorrect++;
      const subCount = Math.max(1, Number(r.attempts || 1));
      const okSub = typeof r.correctSubmissions === 'number'
        ? Math.min(subCount, r.correctSubmissions)
        : (r.status === 'correct' ? 1 : 0);
      ts.totalSubmissions += subCount;
      ts.correctSubmissions += okSub;
    }
  });
  Object.values(topicStats).forEach(ts => {
    ts.remaining = Math.max(0, ts.total - ts.solved);
    ts.completionPct = ts.total > 0 ? Math.round((ts.solved / ts.total) * 100) : 0;
    ts.accuracyPct = ts.totalSubmissions > 0 ? Math.round((ts.correctSubmissions / ts.totalSubmissions) * 100) : 0;
  });

  const domainStats = {};
  QUESTIONS.forEach(q => {
    if (!domainStats[q.domain]) domainStats[q.domain] = { total: 0, attempted: 0, correct: 0, totalSubmissions: 0, correctSubmissions: 0 };
    domainStats[q.domain].total++;
    const r = STATE.questionResults?.[q.id];
    if (r) {
      domainStats[q.domain].attempted++;
      if (r.status === 'correct') domainStats[q.domain].correct++;
      const subCount = Math.max(1, Number(r.attempts || 1));
      const okSub = typeof r.correctSubmissions === 'number' ? Math.min(subCount, r.correctSubmissions) : (r.status === 'correct' ? 1 : 0);
      domainStats[q.domain].totalSubmissions += subCount;
      domainStats[q.domain].correctSubmissions += okSub;
    }
  });

  const difficultyStats = {};
  ['Very Easy', 'Easy', 'Medium', 'Intermediate', 'Hard', 'Advanced'].forEach(d => {
    difficultyStats[d] = { total: 0, attempted: 0, solved: 0, remaining: 0, totalSubmissions: 0, correctSubmissions: 0, completionPct: 0, accuracyPct: 0 };
  });
  QUESTIONS.forEach(q => {
    const d = q.difficulty || 'Medium';
    if (!difficultyStats[d]) difficultyStats[d] = { total: 0, attempted: 0, solved: 0, remaining: 0, totalSubmissions: 0, correctSubmissions: 0, completionPct: 0, accuracyPct: 0 };
    const ds = difficultyStats[d];
    ds.total++;
    const r = STATE.questionResults?.[q.id];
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

  return {
    validIds, totalTopics, completedTopics, totalQuestions, attempted, correct, remaining, partial, incorrect,
    totalSubmissions, correctSubmissions, completionPct, accuracy, skillLevel,
    topicStats, domainStats, difficultyStats, weakTopics, strongTopics
  };
}

// Unified platform integration layer combining SQL & Python progress cleanly
function getPlatformProgress() {
  const sql = computeMetrics();
  const py = getPythonMetrics();

  const totalModules = sql.totalTopics + py.totalTopics;
  const completedModules = sql.completedTopics + py.completedTopics;
  const totalQuestions = sql.totalQuestions + py.totalQuestions;
  const totalAttempted = sql.attempted + py.attempted;
  const totalSolved = sql.correct + py.correct;
  const totalRemaining = Math.max(0, totalQuestions - totalSolved);
  const totalIncorrect = sql.incorrect + py.incorrect;
  const totalSubmissions = sql.totalSubmissions + (py.totalSubmissions || py.attempted || 0);
  const totalCorrectSubmissions = sql.correctSubmissions + (py.correctSubmissions || py.correct || 0);

  // Weighted calculation strictly from eligible questions across active modules
  const combinedCompletionPct = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0;
  const combinedAccuracyPct = totalSubmissions > 0 ? Math.round((totalCorrectSubmissions / totalSubmissions) * 100) : 0;

  return {
    sql,
    python: py,
    totalModules,
    completedModules,
    totalQuestions,
    totalAttempted,
    totalSolved,
    totalRemaining,
    totalIncorrect,
    totalSubmissions,
    totalCorrectSubmissions,
    combinedCompletionPct,
    combinedAccuracyPct
  };
}

function classifySkill(pct) {
  if (pct <= 40) return 'Beginner – Needs Improvement';
  if (pct <= 60) return 'Developing – Basic Knowledge';
  if (pct <= 75) return 'Intermediate – Good Understanding';
  if (pct <= 90) return 'Advanced – Strong SQL Skills';
  return 'Expert – Excellent Performance';
}

function renderResultTable(res, compact = false) {
  if (!res) return '';
  if (!res.ok) {
    return `<div class="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono"><strong>SQL Error:</strong> ${escapeHtml(res.error)}</div>`;
  }
  if (!res.columns || res.columns.length === 0) {
    return `<div class="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">${escapeHtml(res.message || 'Executed successfully.')} <span class="opacity-70">(${res.ms} ms)</span></div>`;
  }
  const pad = compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs';
  return `
    <div class="flex items-center justify-between text-xs text-slate-400 mb-1.5">
      <span class="text-emerald-400 font-medium">✓ ${res.rowCount} row${res.rowCount === 1 ? '' : 's'} returned</span>
      <span>${res.ms} ms • SQLite 3 WASM</span>
    </div>
    <div class="overflow-x-auto rounded-lg border border-slate-700/60">
      <table class="w-full text-left border-collapse">
        <thead><tr class="bg-slate-800/90 text-slate-200 border-b border-slate-700">${res.columns.map(c => `<th class="${pad} font-mono font-semibold whitespace-nowrap">${escapeHtml(c)}</th>`).join('')}</tr></thead>
        <tbody class="divide-y divide-slate-800/70">
          ${res.rows.slice(0, 100).map(row => `<tr class="hover:bg-slate-800/40">${row.map(cell => `<td class="${pad} font-mono whitespace-nowrap">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function renderCodeBlock(sql, label = 'SQL', extraActionsHtml = '') {
  return `<div class="code-block-wrap sql-code-surface">
    <div class="code-block-header">
      <span class="font-mono font-semibold">${escapeHtml(label)}</span>
      <div class="flex items-center gap-1.5">
        ${extraActionsHtml}
        <button onclick="copyFromAttr(this)" data-copy="${escapeAttr(sql)}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium flex items-center gap-1 transition">
          <i data-lucide="copy" class="w-3 h-3"></i> Copy Code
        </button>
      </div>
    </div>
    <pre><code>${highlightSql(sql)}</code></pre>
  </div>`;
}

// ==================== NAVIGATION & SHELL ====================
const COMMON_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home', module: 'home' },
  { id: 'sql', label: 'SQL Practice', icon: 'database', module: 'sql' },
  { id: 'python', label: 'Python Practice', icon: 'code-2', module: 'python' },
  { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', module: 'dashboard' },
  { id: 'settings', label: 'Settings', icon: 'settings', module: 'settings' }
];

const SQL_NAV_ITEMS = [
  { id: 'learn', label: 'Learn SQL', icon: 'book-open' },
  { id: 'playground', label: 'SQL Playground', icon: 'terminal' },
  { id: 'practice', label: 'Practice Questions', icon: 'code-2' },
  { id: 'levels', label: 'Level-Wise Practice', icon: 'layers' },
  { id: 'databases', label: 'Database Explorer', icon: 'database' },
  { id: 'domains', label: 'Domain-Based Practice', icon: 'briefcase' },
  { id: 'challenges', label: 'SQL Business Challenges', icon: 'trophy' },
  { id: 'interview', label: 'Interview Preparation', icon: 'target' },
  { id: 'assessment', label: 'Self Assessment', icon: 'clipboard-check' },
  { id: 'progress', label: 'My Progress', icon: 'bar-chart-3' },
  { id: 'resources', label: 'SQL Resources', icon: 'file-text' }
];

const NAV_ITEMS = [...COMMON_NAV_ITEMS, ...SQL_NAV_ITEMS, ...PYTHON_NAV_ITEMS];

function getActiveModule(pageId = CURRENT_PAGE) {
  if (SQL_NAV_ITEMS.some(n => n.id === pageId)) return 'sql';
  if (PYTHON_NAV_ITEMS.some(n => n.id === pageId)) return 'python';
  if (pageId === 'dashboard') return 'dashboard';
  if (pageId === 'settings') return 'settings';
  return 'home';
}

function pageToHash(pageId) {
  if (SQL_NAV_ITEMS.some(n => n.id === pageId)) return `#sql/${pageId}`;
  if (PYTHON_NAV_ITEMS.some(n => n.id === pageId)) return `#python/${pageId.replace(/^py-/, '')}`;
  return `#${pageId || 'home'}`;
}

function parseHashRoute() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') return 'home';
  if (raw === 'dashboard' || raw === 'settings') return raw;
  if (raw === 'sql') return LAST_SQL_PAGE;
  if (raw === 'python') return LAST_PY_PAGE;
  if (raw.startsWith('sql/')) {
    const sub = raw.slice(4);
    if (SQL_NAV_ITEMS.some(n => n.id === sub)) return sub;
    return LAST_SQL_PAGE;
  }
  if (raw.startsWith('python/')) {
    const sub = 'py-' + raw.slice(7).replace(/^py-/, '');
    if (PYTHON_NAV_ITEMS.some(n => n.id === sub)) return sub;
    return LAST_PY_PAGE;
  }
  if (SQL_NAV_ITEMS.some(n => n.id === raw) || PYTHON_NAV_ITEMS.some(n => n.id === raw)) return raw;
  return 'home';
}

function navigate(pageId, pushHash = true) {
  let target = pageId;
  if (pageId === 'sql') target = LAST_SQL_PAGE || 'practice';
  else if (pageId === 'python') target = LAST_PY_PAGE || 'py-learn';

  if (SQL_NAV_ITEMS.some(n => n.id === target)) LAST_SQL_PAGE = target;
  if (PYTHON_NAV_ITEMS.some(n => n.id === target)) LAST_PY_PAGE = target;

  CURRENT_PAGE = target;
  if (pushHash) {
    const nextHash = pageToHash(target);
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  }
  document.getElementById('mobile-sidebar-backdrop')?.classList.add('hidden');
  document.getElementById('sidebar')?.classList.add('-translate-x-full');
  renderSidebar();
  renderCurrentPage();
  const sc = document.getElementById('main-scroll');
  if (sc) sc.scrollTop = 0;
}

window.addEventListener('hashchange', () => {
  const next = parseHashRoute();
  if (next !== CURRENT_PAGE) navigate(next, false);
});

function renderCommonTopNav() {
  const topNav = document.getElementById('common-topnav');
  if (!topNav) return;
  const activeMod = getActiveModule(CURRENT_PAGE);
  topNav.innerHTML = COMMON_NAV_ITEMS.map(item => {
    const active = item.module === activeMod;
    const isPy = item.id === 'python';
    const activeCls = isPy
      ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
      : 'bg-blue-600 text-white font-semibold shadow-sm';
    return `<button onclick="navigate('${item.id}')" class="px-2.5 lg:px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${active ? activeCls : 'text-slate-300 hover:text-white hover:bg-slate-800/70'}">
      <i data-lucide="${item.icon}" class="w-3.5 h-3.5 shrink-0"></i>
      <span>${item.label}</span>
    </button>`;
  }).join('');
}

function renderSidebar() {
  renderCommonTopNav();
  const nav = document.getElementById('sidebar-nav');
  const mod = getActiveModule(CURRENT_PAGE);
  const subEl = document.getElementById('sidebar-subtitle');
  const footerEl = document.getElementById('sidebar-footer');

  if (subEl) {
    subEl.textContent = mod === 'sql'
      ? 'SQL Practice Lab'
      : mod === 'python'
        ? 'Python Practice Lab'
        : 'Practice & Learning';
    subEl.className = `text-[10px] font-medium truncate ${mod === 'python' ? 'text-amber-400' : 'text-blue-400'}`;
  }

  let html = `
    <div class="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 brand-text">Platform Menu</div>
    ${COMMON_NAV_ITEMS.map(item => {
      const active = item.module === mod;
      const isPy = item.id === 'python';
      const activeCls = active
        ? (isPy ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-blue-600/20 text-blue-300 border border-blue-500/40')
        : 'text-slate-400 hover:text-white hover:bg-slate-800/70 border border-transparent';
      return `<button onclick="navigate('${item.id}')" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${activeCls}">
        <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
        <span class="sidebar-label truncate">${item.label}</span>
      </button>`;
    }).join('')}`;

  if (mod === 'sql') {
    html += `
      <div class="pt-3 mt-2 border-t border-slate-800 px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-blue-400 brand-text">SQL Practice Modules</div>
      ${SQL_NAV_ITEMS.map(item => {
        const active = item.id === CURRENT_PAGE;
        return `<button onclick="navigate('${item.id}')" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${active ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/70'}">
          <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
          <span class="sidebar-label truncate">${item.label}</span>
        </button>`;
      }).join('')}`;
  } else if (mod === 'python') {
    html += `
      <div class="pt-3 mt-2 border-t border-slate-800 px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-amber-400 brand-text">Python Practice Modules</div>
      ${PYTHON_NAV_ITEMS.map(item => {
        const active = item.id === CURRENT_PAGE;
        return `<button onclick="navigate('${item.id}')" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${active ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/70'}">
          <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
          <span class="sidebar-label truncate">${item.label}</span>
        </button>`;
      }).join('')}`;
  }

  nav.innerHTML = html;

  if (footerEl) {
    if (mod === 'sql') {
      footerEl.innerHTML = `<div class="p-2.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-[11px] leading-relaxed text-slate-400">
        <div class="font-semibold text-blue-400 flex items-center gap-1.5"><i data-lucide="cpu" class="w-3.5 h-3.5"></i> Real SQLite WASM Engine</div>
        <div class="mt-0.5">${CURRICULUM.length} Modules • ${Object.keys(DATABASES).length} DBs • ${QUESTIONS.length} Questions</div>
      </div>`;
    } else if (mod === 'python') {
      footerEl.innerHTML = `<div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] leading-relaxed text-slate-400">
        <div class="font-semibold text-amber-400 flex items-center gap-1.5"><i data-lucide="code-2" class="w-3.5 h-3.5"></i> Python Module Ready</div>
        <div class="mt-0.5">Structure created • Content pending</div>
      </div>`;
    } else {
      footerEl.innerHTML = `<div class="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 text-[11px] leading-relaxed text-slate-400">
        <div class="font-semibold text-slate-200 flex items-center gap-1.5"><i data-lucide="layers" class="w-3.5 h-3.5 text-blue-400"></i> KQube Multi-Practice</div>
        <div class="mt-0.5">SQL Live • Python Structure Ready</div>
      </div>`;
    }
  }

  renderMobileBottomNav();
  if (window.lucide) lucide.createIcons();
}

function renderMobileBottomNav() {
  const mobNav = document.getElementById('mobile-bottom-nav');
  if (!mobNav) return;
  const activeMod = getActiveModule(CURRENT_PAGE);
  const quickTabs = [
    { id: 'home', label: 'Home', icon: 'home', module: 'home' },
    { id: 'sql', label: 'SQL', icon: 'database', module: 'sql' },
    { id: 'python', label: 'Python', icon: 'code-2', module: 'python' },
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', module: 'dashboard' },
    { id: 'settings', label: 'Settings', icon: 'settings', module: 'settings' }
  ];
  mobNav.innerHTML = quickTabs.map(t => {
    const active = t.module === activeMod;
    const colorCls = active ? (t.id === 'python' ? 'text-amber-400' : 'text-blue-400') : 'text-slate-400 hover:text-slate-200';
    return `<button onclick="navigate('${t.id}')" class="flex flex-col items-center justify-center py-1 px-1 rounded-lg transition ${colorCls}">
      <i data-lucide="${t.icon}" class="w-4 h-4"></i>
      <span class="text-[10px] font-medium mt-0.5 truncate">${t.label}</span>
    </button>`;
  }).join('');
}

function toggleTheme() {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
  renderCurrentPage();
}

function applyTheme() {
  document.documentElement.classList.toggle('light-mode', STATE.theme === 'light');
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.innerHTML = STATE.theme === 'dark'
      ? '<i data-lucide="sun" class="w-4 h-4"></i>'
      : '<i data-lucide="moon" class="w-4 h-4"></i>';
    if (window.lucide) lucide.createIcons();
  }
}

function toggleSidebarCollapse() {
  document.getElementById('sidebar').classList.toggle('sidebar-collapsed');
}

function toggleMobileSidebar(forceOpen) {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('mobile-sidebar-backdrop');
  if (!sb || !bd) return;
  const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : sb.classList.contains('-translate-x-full');
  sb.classList.toggle('-translate-x-full', !shouldOpen);
  bd.classList.toggle('hidden', !shouldOpen);
}

function destroyCharts() {
  Object.values(CHARTS).forEach(ch => { try { ch.destroy(); } catch {} });
  CHARTS = {};
}

function renderCurrentPage() {
  destroyCharts();
  const mod = getActiveModule(CURRENT_PAGE);
  const titleObj = NAV_ITEMS.find(n => n.id === CURRENT_PAGE);
  const topTitle = document.getElementById('topbar-title');
  const topSub = document.getElementById('topbar-subtitle');
  if (topTitle) {
    if (CURRENT_PAGE === 'home') topTitle.textContent = 'KQube — Practice & Learning Platform';
    else if (mod === 'python') topTitle.textContent = `Python • ${titleObj ? titleObj.label : 'Python Practice'}`;
    else if (mod === 'sql') topTitle.textContent = `SQL • ${titleObj ? titleObj.label : 'SQL Practice'}`;
    else topTitle.textContent = titleObj ? titleObj.label : 'KQube Platform';
  }
  if (topSub) {
    topSub.textContent = mod === 'sql'
      ? 'SQL Practice Lab • Learn SQL. Practice Queries. Solve Business Problems. Crack Interviews.'
      : mod === 'python'
        ? 'Python Practice Module • Independent Practice Environment (Content Coming Soon)'
        : 'Learn. Practice. Improve. Master Your Skills.';
  }
  document.getElementById('topbar-user-name').textContent = USERS[CURRENT_USER]?.name || 'Learner';
  const main = document.getElementById('page-content');
  const renderers = {
    home: renderHome,
    dashboard: renderDashboard,
    learn: renderLearnSql,
    playground: renderPlayground,
    practice: renderPractice,
    levels: renderLevels,
    databases: renderDatabases,
    domains: renderDomains,
    challenges: renderChallenges,
    interview: renderInterview,
    assessment: renderAssessment,
    progress: renderProgress,
    resources: renderResources,
    'py-learn': renderPythonLearn,
    'py-playground': renderPythonPlayground,
    'py-practice': renderPythonPractice,
    'py-levels': renderPythonLevels,
    'py-datasets': renderPythonDatasets,
    'py-domains': renderPythonDomains,
    'py-challenges': renderPythonChallenges,
    'py-interview': renderPythonInterview,
    'py-assessment': renderPythonAssessment,
    'py-progress': renderPythonProgress,
    'py-resources': renderPythonResources,
    settings: renderSettings
  };

  // Inject mobile quick-subnav bar on SQL / Python views for < lg devices
  const mobileSubnavHtml = (mod === 'sql' || mod === 'python')
    ? `<div class="lg:hidden mb-3 -mx-1 px-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        ${(mod === 'sql' ? SQL_NAV_ITEMS : PYTHON_NAV_ITEMS).map(item => {
          const active = item.id === CURRENT_PAGE;
          const actCls = mod === 'python'
            ? 'bg-amber-500 text-slate-950 border-amber-400 font-semibold'
            : 'bg-blue-600 text-white border-blue-500 font-semibold';
          return `<button onclick="navigate('${item.id}')" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] border transition ${active ? actCls : 'bg-slate-900/70 border-slate-700/70 text-slate-300'}">${escapeHtml(item.label)}</button>`;
        }).join('')}
      </div>`
    : '';

  const pageBody = document.createElement('div');
  main.innerHTML = mobileSubnavHtml;
  main.appendChild(pageBody);
  (renderers[CURRENT_PAGE] || renderHome)(pageBody);
  if (window.lucide) lucide.createIcons();
}

// ==================== PAGE 0: PLATFORM HOMEPAGE (ENVIRONMENT SELECTION ONLY) ====================
function renderHome(el) {
  el.innerHTML = `
    <div class="space-y-6 py-1 sm:py-2">
      <!-- Platform Hero -->
      <section class="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-blue-600/20 via-indigo-600/15 to-amber-500/10 border border-blue-500/25">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="flex items-start gap-4 max-w-2xl">
            <img src="logo.svg" alt="KQube Logo" class="w-14 h-14 sm:w-16 sm:h-16 shrink-0 drop-shadow-xl" />
            <div class="space-y-1.5">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-[11px] font-semibold text-blue-300">
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Welcome, ${escapeHtml(USERS[CURRENT_USER]?.name || 'Learner')}
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">KQube – Practice &amp; Learning Platform</h2>
              <p class="text-sm sm:text-base text-slate-300 font-medium">Learn. Practice. Improve. Master Your Skills.</p>
              <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">Select a practice environment below to start learning concepts, writing code in an interactive workspace, and solving practical challenges.</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 shrink-0">
            <button onclick="navigate('dashboard')" class="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-2 transition">
              <i data-lucide="layout-dashboard" class="w-4 h-4 text-blue-400"></i> Dashboard
            </button>
            <button onclick="navigate('settings')" class="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-2 transition">
              <i data-lucide="settings" class="w-4 h-4 text-purple-400"></i> Settings
            </button>
          </div>
        </div>
      </section>

      <!-- Two Main Practice Environment Cards -->
      <section class="space-y-3">
        <div class="px-1">
          <h3 class="text-base sm:text-lg font-bold">Choose Your Practice Environment</h3>
          <p class="text-xs text-slate-400">Open either independent learning track below to get started.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <!-- Option 1: SQL Practice -->
          <div class="kqube-home-card card-surface rounded-2xl p-6 border border-blue-500/30 hover:border-blue-400/70 flex flex-col justify-between gap-6">
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-3">
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600/25 to-indigo-600/25 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0">
                  <i data-lucide="database" class="w-7 h-7"></i>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">Interactive SQLite Engine</span>
              </div>
              <div>
                <h4 class="text-xl font-bold tracking-tight">SQL Practice</h4>
                <p class="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">Learn SQL step by step, run live queries in the SQL Playground, explore multi-table databases, solve topic-wise &amp; database-wise practice problems, and prepare for SQL interviews.</p>
              </div>
              <div class="flex flex-wrap gap-1.5 text-[11px] text-slate-300">
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">Learn SQL</span>
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">SQL Playground</span>
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">Practice Questions</span>
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">9 Live Databases</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-800/80">
              <button onclick="navigate('sql')" class="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition">
                <span>Explore SQL</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <button onclick="navigate('learn')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Learn SQL</button>
              <button onclick="navigate('playground')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Playground</button>
            </div>
          </div>

          <!-- Option 2: Python Practice -->
          <div class="kqube-home-card card-surface rounded-2xl p-6 border border-amber-500/30 hover:border-amber-400/70 flex flex-col justify-between gap-6">
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-3">
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-sky-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                  ${pythonIconSvg('w-8 h-8')}
                </div>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">Interactive Pyodide Engine</span>
              </div>
              <div>
                <h4 class="text-xl font-bold tracking-tight">Python Practice</h4>
                <p class="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">Master Python fundamentals, NumPy, pandas, data cleaning, and Matplotlib charts with 11 structured PPT lessons, live sandbox execution, and 100 topic-wise questions.</p>
              </div>
              <div class="flex flex-wrap gap-1.5 text-[11px] text-slate-300">
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">Learn Python</span>
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">Python Playground</span>
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">100 Practice Qs</span>
                <span class="px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">NumPy, pandas &amp; Charts</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-800/80">
              <button onclick="navigate('python')" class="flex-1 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition">
                <span>Explore Python</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <button onclick="navigate('py-playground')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Playground</button>
              <button onclick="navigate('py-practice')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Practice</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Common Platform Navigation Strip -->
      <section class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button onclick="navigate('dashboard')" class="card-surface rounded-xl p-4 text-left hover:border-blue-500/50 transition flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0"><i data-lucide="layout-dashboard" class="w-5 h-5"></i></div>
            <div>
              <div class="text-sm font-bold">Open Learning Dashboard</div>
              <div class="text-xs text-slate-400">View your combined SQL &amp; Python progress report, charts, and activity.</div>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 shrink-0"></i>
        </button>
        <button onclick="navigate('settings')" class="card-surface rounded-xl p-4 text-left hover:border-purple-500/50 transition flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center shrink-0"><i data-lucide="settings" class="w-5 h-5"></i></div>
            <div>
              <div class="text-sm font-bold">Platform Settings &amp; Profiles</div>
              <div class="text-xs text-slate-400">Switch learner profiles, change Dark/Light mode, or export backups.</div>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 shrink-0"></i>
        </button>
      </section>
    </div>`;
}

// ==================== PAGE 1: COMMON PLATFORM DASHBOARD (6-SECTION REPORT) ====================
function getRealCompletedTimeline() {
  const countsByDate = {};
  Object.values(STATE.questionResults || {}).forEach(r => {
    const dt = r.firstSolvedAt || (r.status === 'correct' ? r.updatedAt : null);
    if (r.status === 'correct' && dt) {
      const d = dt.slice(0, 10);
      countsByDate[d] = countsByDate[d] || { sql: 0, python: 0 };
      countsByDate[d].sql++;
    }
  });
  Object.values(STATE.pythonQuestionResults || {}).forEach(r => {
    const dt = r.firstSolvedAt || (r.status === 'correct' ? r.updatedAt : null);
    if (r.status === 'correct' && dt) {
      const d = dt.slice(0, 10);
      countsByDate[d] = countsByDate[d] || { sql: 0, python: 0 };
      countsByDate[d].python++;
    }
  });
  const dates = Object.keys(countsByDate).sort();
  return { dates, countsByDate };
}

function getRealActivityTimeline() {
  const countsByDate = {};
  if (STATE.dailyStats) {
    Object.entries(STATE.dailyStats).forEach(([d, v]) => {
      countsByDate[d] = (countsByDate[d] || 0) + (v.activities || 0);
    });
  }
  (STATE.activities || []).forEach(a => {
    const d = a.date || STATE.lastActiveDate;
    if (d && !STATE.dailyStats?.[d]) {
      countsByDate[d] = (countsByDate[d] || 0) + 1;
    }
  });
  [...Object.values(STATE.questionResults || {}), ...Object.values(STATE.pythonQuestionResults || {})].forEach(r => {
    if (r.updatedAt) {
      const d = r.updatedAt.slice(0, 10);
      if (!countsByDate[d]) countsByDate[d] = Number(r.attempts || 1);
    }
  });
  const dates = Object.keys(countsByDate).sort();
  return { dates, countsByDate };
}

function renderDashboard(el) {
  const p = getPlatformProgress();
  const m = p.sql;
  const pm = p.python;
  const nextTopic = CURRICULUM.find(t => !STATE.completedTopics.includes(t.id)) || CURRICULUM[0];
  const nextQ = QUESTIONS.find(q => !STATE.questionResults[q.id] || STATE.questionResults[q.id].status !== 'correct') || QUESTIONS[0];

  const pyCompletionPct = pm.totalQuestions > 0 ? Math.round((pm.correct / pm.totalQuestions) * 100) : 0;
  const completedTimeline = getRealCompletedTimeline();
  const activityTimeline = getRealActivityTimeline();

  el.innerHTML = `
    <div class="space-y-6">
      <!-- Platform Dashboard Banner -->
      <div class="rounded-2xl p-4 sm:p-6 bg-gradient-to-r from-blue-600/20 via-purple-600/15 to-amber-500/10 border border-blue-500/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="flex items-start gap-3 sm:gap-3.5">
          <img src="logo.svg" alt="KQube Logo" class="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-lg mt-0.5" />
          <div class="min-w-0">
            <div class="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
              <i data-lucide="layout-dashboard" class="w-3.5 h-3.5"></i> KQube Common Dashboard • ${escapeHtml(USERS[CURRENT_USER].name)}
            </div>
            <h2 class="text-xl sm:text-2xl font-bold tracking-tight">Complete Learning &amp; Practice Progress Report</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">Combined real-time tracking across SQL Practice and Python Practice. Skill Level: <strong>${m.skillLevel}</strong></p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 shrink-0">
          <button onclick="openTopic('${nextTopic.id}')" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5"><i data-lucide="database" class="w-4 h-4"></i> Continue SQL</button>
          <button onclick="openQuestion('${nextQ.id}')" class="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1.5"><i data-lucide="play" class="w-4 h-4"></i> Solve Next SQL</button>
          <button onclick="navigate('python')" class="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5"><i data-lucide="code-2" class="w-4 h-4"></i> Python Module</button>
        </div>
      </div>

      <!-- SECTION 1: OVERALL OVERVIEW -->
      <section class="space-y-3">
        <div class="flex items-center justify-between px-1">
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-blue-500"></span> 1. Overall Learning Overview</h3>
          <span class="text-xs text-slate-400">${p.completedModules}/${p.totalModules} modules completed • ${STATE.sessions} sessions • ${STATE.streakDays}d streak</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          ${kpiCard('Total Learning Modules', `${p.completedModules}/${p.totalModules}`, 'book-open', 'blue')}
          ${kpiCard('Total Available Questions', p.totalQuestions, 'list-checks', 'purple')}
          ${kpiCard('Questions Attempted', p.totalAttempted, 'edit-3', 'amber')}
          ${kpiCard('Questions Solved', p.totalSolved, 'check-circle-2', 'emerald')}
          ${kpiCard('Overall Completion', `${p.combinedCompletionPct}%`, 'trending-up', 'blue')}
          ${kpiCard('Overall Accuracy', p.totalSubmissions ? `${p.combinedAccuracyPct}%` : '—', 'target', 'purple')}
        </div>
      </section>

      <!-- SECTION 2: COMBINED PROGRESS (SQL vs PYTHON) -->
      <section class="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm sm:text-base font-bold">2. Combined Learning Progress (Weighted Across Modules)</h3>
            <p class="text-xs text-slate-400">Weighted directly by solved vs total eligible questions across active KQube environments.</p>
          </div>
          <div class="flex items-center gap-3 text-xs">
            <span>Completed: <strong class="text-emerald-400">${p.totalSolved}</strong></span>
            <span>Remaining: <strong class="text-amber-400">${p.totalRemaining}</strong></span>
            <span>Combined: <strong class="text-blue-400">${p.combinedCompletionPct}%</strong></span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div class="lg:col-span-7 space-y-3.5">
            <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-blue-300">Combined Platform Progress (${p.totalSolved} / ${p.totalQuestions} questions)</span>
                <span class="font-mono font-bold text-blue-400">${p.combinedCompletionPct}%</span>
              </div>
              <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all" style="width:${p.combinedCompletionPct}%"></div></div>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-emerald-300">SQL Practice (${m.correct} / ${m.totalQuestions} solved)</span>
                <span class="font-mono font-bold text-emerald-400">${m.completionPct}%</span>
              </div>
              <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-emerald-500 transition-all" style="width:${m.completionPct}%"></div></div>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-amber-300">Python Practice ${pm.hasContent ? `(${pm.correct} / ${pm.totalQuestions} solved)` : '— Content Pending'}</span>
                <span class="font-mono font-bold text-amber-300">${pm.hasContent ? `${pyCompletionPct}%` : 'Not Started'}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-amber-400 transition-all" style="width:${pyCompletionPct}%"></div></div>
            </div>
          </div>

          <div class="lg:col-span-5 relative h-52 min-w-0">
            <canvas id="dash-chart-combined"></canvas>
          </div>
        </div>
      </section>

      <!-- SECTION 3: SQL PROGRESS REPORT -->
      <section class="card-surface rounded-2xl p-4 sm:p-5 space-y-4 border border-blue-500/25">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[11px] font-semibold uppercase tracking-wider text-blue-400">3. SQL Progress Report</div>
            <h3 class="text-base sm:text-lg font-bold">SQL Practice Detailed Breakdown</h3>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="navigate('progress')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Open SQL My Progress</button>
            <button onclick="navigate('practice')" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Practice SQL →</button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Topics</div><div class="text-sm font-bold text-blue-400">${m.completedTopics}/${m.totalTopics}</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Total Qs</div><div class="text-sm font-bold">${m.totalQuestions}</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Attempted</div><div class="text-sm font-bold text-purple-400">${m.attempted}</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Solved</div><div class="text-sm font-bold text-emerald-400">${m.correct}</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Remaining</div><div class="text-sm font-bold text-amber-400">${m.remaining}</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Correct / Wrong</div><div class="text-sm font-bold">${m.correct} / ${m.incorrect + m.partial}</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Completion</div><div class="text-sm font-bold text-emerald-400">${m.completionPct}%</div></div>
          <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Accuracy</div><div class="text-sm font-bold text-blue-400">${m.totalSubmissions ? m.accuracy + '%' : '—'}</div></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 min-w-0">
            <h4 class="text-xs font-bold mb-2">SQL Topic-Wise Completion &amp; Accuracy (%)</h4>
            <div class="relative h-56"><canvas id="dash-chart-sql-topics"></canvas></div>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 min-w-0">
            <h4 class="text-xs font-bold mb-2">SQL Assessment Scores Over Time</h4>
            <div class="relative h-56"><canvas id="dash-chart-assess"></canvas></div>
          </div>
        </div>
      </section>

      <!-- SECTION 4: PYTHON PROGRESS REPORT -->
      <section class="card-surface rounded-2xl p-4 sm:p-5 space-y-3 border border-amber-500/25">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-lg bg-amber-500/15 flex items-center justify-center shrink-0">${pythonIconSvg('w-6 h-6')}</div>
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-400">4. Python Progress Report</div>
              <h3 class="text-base sm:text-lg font-bold">${pm.hasContent ? 'Python Practice Detailed Breakdown' : 'Python Progress – Not Started'}</h3>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="navigate('py-progress')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Open Python My Progress</button>
            <button onclick="navigate('python')" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Practice Python →</button>
          </div>
        </div>
        ${pm.hasContent ? `
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Topics</div><div class="text-sm font-bold text-amber-400">${pm.completedTopics}/${pm.totalTopics}</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Total Qs</div><div class="text-sm font-bold">${pm.totalQuestions}</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Attempted</div><div class="text-sm font-bold text-purple-400">${pm.attempted}</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Solved</div><div class="text-sm font-bold text-emerald-400">${pm.correct}</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Remaining</div><div class="text-sm font-bold text-amber-400">${pm.remaining}</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Correct / Wrong</div><div class="text-sm font-bold">${pm.correct} / ${pm.incorrect + pm.partial}</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Completion</div><div class="text-sm font-bold text-emerald-400">${pyCompletionPct}%</div></div>
            <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"><div class="text-[10px] text-slate-400">Accuracy</div><div class="text-sm font-bold text-sky-400">${pm.totalSubmissions ? pm.accuracy + '%' : '—'}</div></div>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
            <div class="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 min-w-0">
              <h4 class="text-xs font-bold mb-2">Python Topic-Wise Completion &amp; Accuracy (%)</h4>
              <div class="relative h-56"><canvas id="dash-chart-py-topics"></canvas></div>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 min-w-0">
              <h4 class="text-xs font-bold mb-2">Python Difficulty-Wise Progress (Solved vs Total)</h4>
              <div class="relative h-56"><canvas id="dash-chart-py-diff"></canvas></div>
            </div>
          </div>` : `
          <div class="p-4 rounded-xl bg-slate-900/50 border border-dashed border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="text-xs font-semibold text-amber-300">Python Progress – Not Started (Content Pending)</div>
              <p class="text-xs text-slate-400">No Python topics or questions have been added yet. Once Python content is uploaded, topic progress, solved counts, and Python performance charts will render automatically in this section.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 text-[11px] font-semibold shrink-0">0 Topics • 0 Questions</span>
          </div>`}
      </section>

      <!-- SECTION 5: LEARNING ACTIVITY -->
      <section class="space-y-3">
        <div class="px-1"><h3 class="text-sm sm:text-base font-bold">5. Learning Activity</h3></div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div class="card-surface rounded-xl p-4 min-w-0 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h4 class="text-xs sm:text-sm font-semibold">Daily Learning Activity</h4>
              <span class="text-[10px] text-slate-400">${STATE.activities.length} actions logged</span>
            </div>
            ${activityTimeline.dates.length
              ? `<div class="relative h-52"><canvas id="dash-chart-activity"></canvas></div>`
              : `<div class="h-52 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-900/50 border border-dashed border-slate-800 space-y-1.5">
                  <i data-lucide="activity" class="w-6 h-6 text-slate-500"></i>
                  <div class="text-xs font-semibold text-slate-300">No Activity Logged Yet</div>
                  <p class="text-[11px] text-slate-400">Run queries, complete lessons, or submit answers to plot real daily activity.</p>
                </div>`}
          </div>

          <div class="card-surface rounded-xl p-4 min-w-0 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h4 class="text-xs sm:text-sm font-semibold">Questions Solved Over Time</h4>
              <span class="text-[10px] text-slate-400">${p.totalSolved} total solved</span>
            </div>
            ${completedTimeline.dates.length
              ? `<div class="relative h-52"><canvas id="dash-chart-completed"></canvas></div>`
              : `<div class="h-52 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-900/50 border border-dashed border-slate-800 space-y-1.5">
                  <i data-lucide="check-circle-2" class="w-6 h-6 text-slate-500"></i>
                  <div class="text-xs font-semibold text-slate-300">No Solved Questions Yet</div>
                  <p class="text-[11px] text-slate-400">Submit a correct SQL solution to record and plot completions by date.</p>
                </div>`}
          </div>

          <div class="card-surface rounded-xl p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="text-xs sm:text-sm font-semibold flex items-center gap-1.5"><i data-lucide="clock" class="w-4 h-4 text-emerald-400"></i> Recent Learning Activity</h4>
              <span class="text-[10px] text-slate-400">Live log</span>
            </div>
            <div class="space-y-2 max-h-52 overflow-y-auto">
              ${STATE.activities.length ? STATE.activities.slice(0, 8).map(a => `
                <div class="flex items-start justify-between gap-2 text-xs p-2 rounded-lg bg-slate-800/40">
                  <div class="min-w-0">
                    <div class="font-medium truncate">${escapeHtml(a.label)}</div>
                    <div class="text-slate-400 truncate">${escapeHtml(a.detail)}</div>
                  </div>
                  <span class="text-slate-500 shrink-0">${escapeHtml(a.time)}</span>
                </div>`).join('') : '<p class="text-xs text-slate-400">No recent actions recorded yet.</p>'}
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 6: PERFORMANCE ANALYTICS -->
      <section class="space-y-3">
        <div class="px-1"><h3 class="text-sm sm:text-base font-bold">6. Performance Analytics</h3></div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div class="card-surface rounded-xl p-4 min-w-0 space-y-2">
            <h4 class="text-xs sm:text-sm font-semibold">Difficulty-Wise Progress (Solved vs Total)</h4>
            <div class="relative h-52"><canvas id="dash-chart-difficulty"></canvas></div>
          </div>

          <div class="card-surface rounded-xl p-4 min-w-0 space-y-2">
            <h4 class="text-xs sm:text-sm font-semibold">Module Comparison (SQL vs Python)</h4>
            <div class="relative h-52"><canvas id="dash-chart-comparison"></canvas></div>
          </div>

          <div class="card-surface rounded-xl p-4 space-y-3">
            <h4 class="text-xs sm:text-sm font-semibold flex items-center gap-2"><i data-lucide="alert-triangle" class="w-4 h-4 text-amber-400"></i> Focus Areas &amp; Recent Submissions</h4>
            ${[...m.weakTopics.map(w => ({ ...w, mod: 'SQL' })), ...(pm.weakTopics || []).map(w => ({ ...w, mod: 'Python' }))].map(w => `
              <div class="flex items-center justify-between p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <span class="text-xs font-medium">[${w.mod}] ${escapeHtml(w.topic)}</span>
                <span class="text-xs font-mono text-amber-400">${w.acc}%</span>
              </div>`).join('') || '<p class="text-xs text-slate-400">No weak topics flagged across SQL or Python yet.</p>'}
            <div class="pt-2 border-t border-slate-800 space-y-1.5">
              <div class="text-xs font-semibold text-slate-400">Recently Attempted Questions</div>
              ${[
                ...Object.entries(STATE.questionResults || {}).filter(([qid]) => m.validIds.has(qid)).map(([qid, r]) => ({ mod: 'SQL', q: QUESTIONS.find(x => x.id === qid), qid, r })),
                ...Object.entries(STATE.pythonQuestionResults || {}).map(([qid, r]) => ({ mod: 'Python', q: (typeof PYTHON_QUESTIONS !== 'undefined' ? PYTHON_QUESTIONS : []).find(x => x.id === qid), qid, r }))
              ].filter(x => x.q).sort((a, b) => String(b.r.updatedAt || '').localeCompare(String(a.r.updatedAt || ''))).slice(0, 4).map(({ mod, q, qid, r }) => `
                <button onclick="${mod === 'SQL' ? `openQuestion('${qid}')` : `openPythonQuestion('${qid}')`}" class="w-full flex items-center justify-between py-1 text-xs hover:text-blue-400">
                  <span class="truncate pr-2"><span class="text-[10px] font-mono ${mod === 'SQL' ? 'text-blue-400' : 'text-amber-400'} mr-1">[${mod}]</span>${escapeHtml(q.title)}</span>
                  <span class="${r.status === 'correct' ? 'text-emerald-400' : r.status === 'partial' ? 'text-amber-400' : 'text-rose-400'} font-mono">${r.score}/${r.maxMarks}</span>
                </button>`).join('') || '<p class="text-xs text-slate-500">No questions submitted yet.</p>'}
            </div>
          </div>
        </div>
      </section>
    </div>`;

  if (window.Chart) {
    const textColor = STATE.theme === 'light' ? '#334155' : '#94a3b8';
    const gridColor = STATE.theme === 'light' ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.12)';

    // Combined Progress Doughnut
    CHARTS.p1 = new Chart(document.getElementById('dash-chart-combined'), {
      type: 'doughnut',
      data: {
        labels: ['SQL Solved', 'SQL Remaining', 'Python Solved', 'Python Remaining'],
        datasets: [{
          data: [m.correct, m.remaining, pm.correct, Math.max(0, pm.totalQuestions - pm.correct)],
          backgroundColor: ['#10b981', '#1e293b', '#f59e0b', '#334155'],
          borderWidth: 0
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, font: { size: 11 } } } } }
    });

    // SQL Topic-Wise Completion % & Accuracy %
    const tLabels = Object.keys(m.topicStats);
    const tComp = tLabels.map(t => m.topicStats[t].completionPct);
    const tAcc = tLabels.map(t => m.topicStats[t].accuracyPct);
    CHARTS.p2 = new Chart(document.getElementById('dash-chart-sql-topics'), {
      type: 'bar',
      data: {
        labels: tLabels,
        datasets: [
          { label: 'Completion %', data: tComp, backgroundColor: '#10b981', borderRadius: 5 },
          { label: 'Accuracy %', data: tAcc, backgroundColor: '#8b5cf6', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 9 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, font: { size: 10 } } } } }
    });

    // SQL Assessment Scores Over Time
    const aLabels = STATE.assessments.length ? STATE.assessments.map((a, i) => `#${i + 1} ${a.category.slice(0, 10)}`) : ['No assessments yet'];
    const aData = STATE.assessments.length ? STATE.assessments.map(a => a.pct) : [0];
    CHARTS.p3 = new Chart(document.getElementById('dash-chart-assess'), {
      type: 'line',
      data: { labels: aLabels, datasets: [{ label: 'Score %', data: aData, borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.15)', fill: true, tension: 0.35 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { display: false } } }
    });

    // Daily Learning Activity
    if (activityTimeline.dates.length) {
      const aDates = activityTimeline.dates.slice(-10);
      CHARTS.p4 = new Chart(document.getElementById('dash-chart-activity'), {
        type: 'bar',
        data: { labels: aDates, datasets: [{ label: 'Activity Events', data: aDates.map(d => activityTimeline.countsByDate[d]), backgroundColor: '#8b5cf6', borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0, color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { display: false } } }
      });
    }

    // Questions Solved Over Time
    if (completedTimeline.dates.length) {
      const cDates = completedTimeline.dates.slice(-14);
      CHARTS.p5 = new Chart(document.getElementById('dash-chart-completed'), {
        type: 'line',
        data: {
          labels: cDates,
          datasets: [
            { label: 'SQL Solved', data: cDates.map(d => completedTimeline.countsByDate[d].sql), borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.15)', fill: true, tension: 0.3 },
            { label: 'Python Solved', data: cDates.map(d => completedTimeline.countsByDate[d].python), borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.12)', fill: true, tension: 0.3 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0, color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor } } } }
      });
    }

    // Combined Difficulty-Wise Progress (Very Easy -> Advanced across SQL + Python)
    const dLabels = Object.keys(m.difficultyStats);
    const dSolved = dLabels.map(d => (m.difficultyStats[d]?.solved || 0) + (pm.difficultyStats?.[d]?.solved || 0));
    const dTotal = dLabels.map(d => (m.difficultyStats[d]?.total || 0) + (pm.difficultyStats?.[d]?.total || 0));
    CHARTS.p6 = new Chart(document.getElementById('dash-chart-difficulty'), {
      type: 'bar',
      data: {
        labels: dLabels,
        datasets: [
          { label: 'Solved (SQL+Py)', data: dSolved, backgroundColor: '#10b981', borderRadius: 5 },
          { label: 'Total (SQL+Py)', data: dTotal, backgroundColor: 'rgba(59,130,246,0.28)', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0, color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, font: { size: 10 } } } } }
    });

    // Module Comparison (SQL vs Python)
    CHARTS.p7 = new Chart(document.getElementById('dash-chart-comparison'), {
      type: 'bar',
      data: {
        labels: ['Modules', 'Total Qs', 'Solved Qs', 'Accuracy %'],
        datasets: [
          { label: 'SQL Practice', data: [m.totalTopics, m.totalQuestions, m.correct, m.accuracy], backgroundColor: '#3b82f6', borderRadius: 5 },
          { label: pm.hasContent ? 'Python Practice' : 'Python (Not Started)', data: [pm.totalTopics, pm.totalQuestions, pm.correct, pm.accuracy], backgroundColor: '#f59e0b', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0, color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, font: { size: 10 } } } } }
    });

    // Python Charts inside Section 4 (when content active)
    if (pm.hasContent && document.getElementById('dash-chart-py-topics')) {
      const pyTLabels = Object.keys(pm.topicStats);
      CHARTS.p8 = new Chart(document.getElementById('dash-chart-py-topics'), {
        type: 'bar',
        data: {
          labels: pyTLabels.map(t => t.length > 16 ? t.slice(0, 15) + '…' : t),
          datasets: [
            { label: 'Completion %', data: pyTLabels.map(t => pm.topicStats[t].completionPct), backgroundColor: '#f59e0b', borderRadius: 5 },
            { label: 'Accuracy %', data: pyTLabels.map(t => pm.topicStats[t].accuracyPct), backgroundColor: '#38bdf8', borderRadius: 5 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 9 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, font: { size: 10 } } } } }
      });
      const pyDLabels = Object.keys(pm.difficultyStats);
      CHARTS.p9 = new Chart(document.getElementById('dash-chart-py-diff'), {
        type: 'bar',
        data: {
          labels: pyDLabels,
          datasets: [
            { label: 'Solved', data: pyDLabels.map(d => pm.difficultyStats[d].solved), backgroundColor: '#10b981', borderRadius: 5 },
            { label: 'Total', data: pyDLabels.map(d => pm.difficultyStats[d].total), backgroundColor: 'rgba(245,158,11,0.28)', borderRadius: 5 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0, color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 10, font: { size: 10 } } } } }
      });
    }
  }
}

function kpiCard(label, value, icon, color) {
  const cMap = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
  };
  return `<div class="card-surface rounded-xl p-3.5 flex items-center gap-3">
    <div class="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${cMap[color]}"><i data-lucide="${icon}" class="w-4 h-4"></i></div>
    <div class="min-w-0"><div class="text-[11px] text-slate-400 leading-tight">${label}</div><div class="text-lg font-bold tracking-tight mt-0.5">${value}</div></div>
  </div>`;
}

// ==================== PAGE 2: COMPREHENSIVE LEARN SQL SECTION ====================
function openTopic(id) { LEARN_SELECTED_ID = id; navigate('learn'); }

const LEARN_LEVEL_META = [
  { id: 'all', label: 'All Levels', badge: 'All' },
  { id: 1, label: '1. Beginner', desc: 'Terminology, CREATE, INSERT, SELECT, WHERE, ORDER BY' },
  { id: 2, label: '2. Intermediate', desc: 'Aggregates, GROUP BY, HAVING, ETL, Multi-Table Joins' },
  { id: 3, label: '3. Advanced', desc: 'Subqueries, CTEs, CASE, COALESCE, Set Operations' },
  { id: 4, label: '4. Expert', desc: 'Window Functions, Recursive CTEs, Optimization, Normalization' },
  { id: 5, label: '5. Interview Prep', desc: 'Patterns, Traps & Technical Interview Walkthroughs' }
];

function renderLearnSql(el) {
  const filtered = CURRICULUM.filter(t => {
    if (LEARN_LEVEL_FILTER !== 'all' && Number(t.level) !== Number(LEARN_LEVEL_FILTER)) return false;
    if (LEARN_FILTER === 'pptx' && t.sourceType !== 'PPTX Course Material') return false;
    if (LEARN_FILTER === 'supp' && t.sourceType === 'PPTX Course Material') return false;
    if (LEARN_SEARCH) {
      const s = LEARN_SEARCH.toLowerCase();
      return t.title.toLowerCase().includes(s) ||
        t.module.toLowerCase().includes(s) ||
        t.topicTag.toLowerCase().includes(s) ||
        t.intro.toLowerCase().includes(s) ||
        (t.definition?.formal || '').toLowerCase().includes(s);
    }
    return true;
  });

  const topic = filtered.find(t => t.id === LEARN_SELECTED_ID) || CURRICULUM.find(t => t.id === LEARN_SELECTED_ID) || filtered[0] || CURRICULUM[0];
  const idx = CURRICULUM.findIndex(t => t.id === topic.id);
  const isDone = STATE.completedTopics.includes(topic.id);
  const isBookmarked = STATE.bookmarkedTopics.includes(topic.id);
  const completedPct = Math.round((STATE.completedTopics.length / CURRICULUM.length) * 100);

  // Group filtered topics by level 1..5
  const levelGroups = [1, 2, 3, 4, 5].map(lvl => ({
    lvl,
    meta: LEARN_LEVEL_META.find(m => m.id === lvl),
    items: filtered.filter(t => t.level === lvl)
  })).filter(g => g.items.length > 0);

  const lvlBadgeColors = {
    1: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    2: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    3: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    4: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    5: 'bg-rose-500/15 text-rose-400 border-rose-500/30'
  };

  el.innerHTML = `
    <div class="space-y-4">
      <!-- Structured Learning Progression Banner -->
      <div class="card-surface rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-blue-400">Structured Learning Path • Beginner to Interview Mastery</div>
            <h2 class="text-lg sm:text-xl font-bold mt-0.5">Comprehensive SQL Learning Curriculum</h2>
            <p class="text-xs text-slate-400 mt-0.5">Every topic teaches the Definition, Step-by-Step Explanation with Analogies, Practical Code & Live Execution, Common Mistakes, and Interview Takeaways.</p>
          </div>
          <div class="min-w-[200px] space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-400">Curriculum Progress</span>
              <span class="font-semibold text-emerald-400">${STATE.completedTopics.length}/${CURRICULUM.length} (${completedPct}%)</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-300" style="width:${completedPct}%"></div>
            </div>
          </div>
        </div>

        <!-- Level Sequence Filter Pills -->
        <div class="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pt-1 pb-0.5">
          ${LEARN_LEVEL_META.map(m => {
            const active = String(LEARN_LEVEL_FILTER) === String(m.id);
            const cnt = m.id === 'all' ? CURRICULUM.length : CURRICULUM.filter(t => t.level === m.id).length;
            return `<button onclick="LEARN_LEVEL_FILTER='${m.id}';renderCurrentPage()" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${active ? 'bg-blue-600 text-white border-blue-500 shadow-sm' : 'bg-slate-900/60 border-slate-700/70 text-slate-300 hover:border-slate-500'}">${m.label} <span class="opacity-70">(${cnt})</span></button>`;
          }).join('')}
        </div>
      </div>

      <!-- Mobile Topic Switcher Button -->
      <div class="lg:hidden">
        <button onclick="LEARN_MOBILE_TOPICS_OPEN=!LEARN_MOBILE_TOPICS_OPEN;renderCurrentPage()" class="w-full card-surface rounded-xl px-4 py-3 flex items-center justify-between gap-2 text-left">
          <div class="min-w-0">
            <div class="text-[10px] font-bold uppercase tracking-wider text-blue-400">Browse Curriculum (${filtered.length} topics)</div>
            <div class="text-xs font-semibold truncate mt-0.5">${escapeHtml(topic.title)}</div>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-blue-600/20 text-blue-400 text-xs font-semibold shrink-0">${LEARN_MOBILE_TOPICS_OPEN ? 'Hide List' : 'Change Topic'}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Left Topic Navigation Sidebar -->
        <div class="lg:col-span-4 min-w-0 space-y-3 ${LEARN_MOBILE_TOPICS_OPEN ? '' : 'hidden lg:block'}">
          <div class="card-surface rounded-xl p-3 space-y-2.5">
            <div class="relative">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
              <input id="learn-search-inp" value="${escapeHtml(LEARN_SEARCH)}" oninput="LEARN_SEARCH=this.value;renderCurrentPage()" placeholder="Search topics, terms, SQL..." class="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-slate-900/70 border border-slate-700 focus:border-blue-500 outline-none" />
            </div>
            <div class="flex gap-1.5 text-xs">
              <button onclick="LEARN_FILTER='all';renderCurrentPage()" class="flex-1 py-1.5 rounded-md font-medium ${LEARN_FILTER === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-800/70 text-slate-400'}">All Sources</button>
              <button onclick="LEARN_FILTER='pptx';renderCurrentPage()" class="flex-1 py-1.5 rounded-md font-medium ${LEARN_FILTER === 'pptx' ? 'bg-blue-600 text-white' : 'bg-slate-800/70 text-slate-400'}">PPTX Course</button>
              <button onclick="LEARN_FILTER='supp';renderCurrentPage()" class="flex-1 py-1.5 rounded-md font-medium ${LEARN_FILTER === 'supp' ? 'bg-purple-600 text-white' : 'bg-slate-800/70 text-slate-400'}">Supplementary</button>
            </div>
          </div>

          <div class="space-y-4 max-h-[55vh] lg:max-h-[72vh] overflow-y-auto pr-1">
            ${levelGroups.length ? levelGroups.map(g => `
              <div class="space-y-2">
                <div class="px-1 flex items-center justify-between">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">${g.meta.label}</span>
                  <span class="text-[10px] text-slate-500">${g.items.filter(i => STATE.completedTopics.includes(i.id)).length}/${g.items.length} done</span>
                </div>
                ${g.items.map(t => {
                  const done = STATE.completedTopics.includes(t.id);
                  const active = t.id === topic.id;
                  return `<button onclick="LEARN_SELECTED_ID='${t.id}';LEARN_MOBILE_TOPICS_OPEN=false;renderCurrentPage()" class="w-full text-left p-3 rounded-xl border transition ${active ? 'bg-blue-600/15 border-blue-500/70' : 'card-surface hover:border-slate-600'}">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${t.sourceType === 'PPTX Course Material' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-purple-500/15 text-purple-400'}">${t.sourceType === 'PPTX Course Material' ? t.sourceFile.replace('.pptx', '') : 'Supplementary'}</span>
                      ${done ? '<span class="text-emerald-400 text-xs font-semibold">✓ Done</span>' : `<span class="text-[11px] text-slate-500">${escapeHtml(t.slides)}</span>`}
                    </div>
                    <div class="text-sm font-semibold leading-snug">${escapeHtml(t.title)}</div>
                    <div class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(t.topicTag)}</div>
                  </button>`;
                }).join('')}
              </div>`).join('') : '<div class="card-surface rounded-xl p-4 text-xs text-slate-400">No topics match your current filter. <button onclick="LEARN_SEARCH=\'\';LEARN_FILTER=\'all\';LEARN_LEVEL_FILTER=\'all\';renderCurrentPage()" class="text-blue-400 underline ml-1">Reset filters</button></div>'}
          </div>
        </div>

        <!-- Right Detailed Lesson View (Sections A, B, C, D) -->
        <div class="lg:col-span-8 min-w-0 space-y-4">
          <div class="card-surface rounded-2xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-1 rounded-full text-xs font-semibold border ${lvlBadgeColors[topic.level]}">Level ${topic.level}: ${escapeHtml(topic.levelName || 'Core')}</span>
                <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${topic.sourceType === 'PPTX Course Material' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-purple-500/15 text-purple-400 border border-purple-500/30'}">${topic.sourceType}</span>
                <span class="px-2.5 py-1 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700">${escapeHtml(topic.sourceFile)} • ${escapeHtml(topic.slides)}</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="toggleBookmarkTopic('${topic.id}')" class="px-3 py-1.5 rounded-lg text-xs font-medium border ${isBookmarked ? 'bg-amber-500/15 text-amber-400 border-amber-500/40' : 'bg-slate-800 text-slate-300 border-slate-700'}"><i data-lucide="bookmark" class="w-3.5 h-3.5 inline mr-1"></i>${isBookmarked ? 'Bookmarked' : 'Bookmark'}</button>
                <button onclick="toggleCompleteTopic('${topic.id}')" class="px-3 py-1.5 rounded-lg text-xs font-medium ${isDone ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}">${isDone ? '✓ Completed' : 'Mark Completed'}</button>
              </div>
            </div>

            <div>
              <div class="text-xs font-semibold text-blue-400 uppercase tracking-wider">${escapeHtml(topic.module)}</div>
              <h2 class="text-2xl font-bold mt-1">${escapeHtml(topic.title)}</h2>
              <p class="text-sm text-slate-300 mt-2 leading-relaxed">${escapeHtml(topic.intro)}</p>
            </div>

            <!-- Action Bar + Quick Jump + Expand/Collapse -->
            <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
              <div class="flex flex-wrap gap-2">
                ${topic.level <= 3
                  ? `<button onclick="practiceTopic('${escapeAttr(topic.topicTag)}')" class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5"><i data-lucide="code-2" class="w-4 h-4"></i> Practice This Topic (${QUESTIONS.filter(q => q.topic === topic.topicTag).length})</button>`
                  : topic.level === 5
                    ? `<button onclick="navigate('interview')" class="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1.5"><i data-lucide="briefcase" class="w-4 h-4"></i> Open Interview Prep</button>`
                    : `<span class="px-3.5 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-400 text-xs font-medium flex items-center gap-1.5"><i data-lucide="book-open" class="w-4 h-4"></i> Study-Only Reference Topic</span>`
                }
                <button onclick="tryInPlayground(CURRICULUM[${idx}].executionExample, 'shop_db')" class="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium flex items-center gap-1.5"><i data-lucide="terminal" class="w-4 h-4"></i> Open in Playground</button>
              </div>
              <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                <button onclick="setLearnExpandAll(true)" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300">Expand All</button>
                <button onclick="setLearnExpandAll(false)" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300">Collapse All</button>
              </div>
            </div>

            <div class="flex flex-wrap gap-1.5 text-[11px]">
              <span class="text-slate-500 py-1 pr-1">Jump to:</span>
              <a href="#sec-a-${topic.id}" onclick="scrollToLearnSection('sec-a-${topic.id}');return false;" class="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 hover:bg-blue-500/20">A. Topic Definition</a>
              <a href="#sec-b-${topic.id}" onclick="scrollToLearnSection('sec-b-${topic.id}');return false;" class="px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-400 hover:bg-purple-500/20">B. Detailed Explanation</a>
              <a href="#sec-c-${topic.id}" onclick="scrollToLearnSection('sec-c-${topic.id}');return false;" class="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20">C. Practical Examples</a>
              <a href="#sec-d-${topic.id}" onclick="scrollToLearnSection('sec-d-${topic.id}');return false;" class="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 hover:bg-amber-500/20">D. Key Takeaways & Interview</a>
            </div>
          </div>

          <!-- A. TOPIC DEFINITION -->
          <div id="sec-a-${topic.id}">
            ${collapsibleSection('A. Topic Definition — What It Is, Simple Meaning & Why It Matters', LEARN_EXPAND_ALL, renderSectionA(topic))}
          </div>

          <!-- B. DETAILED CONCEPT EXPLANATION -->
          <div id="sec-b-${topic.id}">
            ${collapsibleSection('B. Detailed Concept Explanation — Step-by-Step Breakdown & Analogies', LEARN_EXPAND_ALL, renderSectionB(topic))}
          </div>

          <!-- C. PRACTICAL EXAMPLES & MISTAKES -->
          <div id="sec-c-${topic.id}">
            ${collapsibleSection('C. Practical Examples, Code Walkthrough & Common Mistakes', LEARN_EXPAND_ALL, renderSectionC(topic, idx))}
          </div>

          <!-- D. KEY TAKEAWAYS & INTERVIEW PREP -->
          <div id="sec-d-${topic.id}">
            ${collapsibleSection('D. Key Takeaways, Commonly Confused Concepts & Interview Prep', LEARN_EXPAND_ALL, renderSectionD(topic))}
          </div>

          <!-- Prev / Next Navigation -->
          <div class="flex items-center justify-between pt-2">
            <button ${idx <= 0 ? 'disabled' : ''} onclick="LEARN_SELECTED_ID='${idx > 0 ? CURRICULUM[idx - 1].id : topic.id}';renderCurrentPage();document.getElementById('main-scroll').scrollTop=0;" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-medium">← Previous Topic</button>
            <span class="text-xs text-slate-500">Module ${idx + 1} of ${CURRICULUM.length}</span>
            <button ${idx >= CURRICULUM.length - 1 ? 'disabled' : ''} onclick="LEARN_SELECTED_ID='${idx < CURRICULUM.length - 1 ? CURRICULUM[idx + 1].id : topic.id}';renderCurrentPage();document.getElementById('main-scroll').scrollTop=0;" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-medium">Next Topic →</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderSectionA(topic) {
  const def = topic.definition || {};
  return `<div class="space-y-3 pt-2">
    <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 space-y-1.5">
      <div class="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5"><i data-lucide="book-marked" class="w-3.5 h-3.5"></i> Technical Definition</div>
      <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(def.formal || topic.intro)}</p>
    </div>
    <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5"><i data-lucide="smile" class="w-3.5 h-3.5"></i> In Simple Words (Beginner-Friendly)</div>
      <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(def.simple || topic.intro)}</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
        <div class="text-xs font-bold text-purple-400 flex items-center gap-1.5"><i data-lucide="zap" class="w-3.5 h-3.5"></i> Why This Concept Matters</div>
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(def.whyItMatters || '')}</p>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
        <div class="text-xs font-bold text-amber-400 flex items-center gap-1.5"><i data-lucide="briefcase" class="w-3.5 h-3.5"></i> Where & When It Is Used</div>
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(def.whenUsed || topic.realWorld)}</p>
      </div>
    </div>
  </div>`;
}

function renderSectionB(topic) {
  const sections = topic.detailedSections || [];
  return `<div class="space-y-4 pt-2">
    ${sections.map((s, i) => `
      <div class="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2.5">
        <div class="flex items-center gap-2">
          <span class="learn-step-badge bg-blue-600/20 text-blue-400 border border-blue-500/30">${i + 1}</span>
          <h4 class="text-sm font-bold text-slate-100">${escapeHtml(s.heading.replace(/^\d+\.\s*/, ''))}</h4>
        </div>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(s.explanation)}</p>
        ${s.analogy ? `<div class="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200 leading-relaxed">
          <strong class="text-amber-400">Real-World Analogy:</strong> ${escapeHtml(s.analogy)}
        </div>` : ''}
        ${(s.keyTerms && s.keyTerms.length) ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          ${s.keyTerms.map(kt => `<div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
            <span class="text-[11px] font-bold text-blue-400">${escapeHtml(kt.term)}:</span>
            <span class="text-[11px] text-slate-300 ml-1">${escapeHtml(kt.desc)}</span>
          </div>`).join('')}
        </div>` : ''}
      </div>`).join('')}

    ${(topic.definitions && topic.definitions.length) ? `
      <div class="space-y-2 pt-1">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Key Terminology Glossary</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${topic.definitions.map(d => `<div class="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
            <div class="text-xs font-bold text-blue-400">${escapeHtml(d.term)}</div>
            <div class="text-xs text-slate-300 mt-1 leading-relaxed">${escapeHtml(d.desc)}</div>
          </div>`).join('')}
        </div>
      </div>` : ''}
  </div>`;
}

function renderSectionC(topic, topicIdx) {
  return `<div class="space-y-4 pt-2">
    <!-- Core Syntax & Breakdown -->
    <div class="space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-blue-400">Standard Syntax Pattern</div>
      ${renderCodeBlock(topic.syntax, 'SQL Syntax')}
      <p class="text-xs text-slate-300 leading-relaxed"><strong>How It Works:</strong> ${escapeHtml(topic.syntaxExplanation)}</p>
      ${(topic.syntaxBreakdown && topic.syntaxBreakdown.length) ? `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          ${topic.syntaxBreakdown.map(b => `<div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <div class="font-mono text-[11px] font-semibold text-purple-300">${escapeHtml(b.part)}</div>
            <div class="text-[11px] text-slate-300 mt-1">${escapeHtml(b.meaning)}</div>
          </div>`).join('')}
        </div>` : ''}
    </div>

    <!-- Practical Examples with Live Run -->
    <div class="space-y-3">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">Practical Examples & Step-by-Step Execution</div>
      ${(topic.examples || []).map((ex, exIdx) => {
        const liveBtn = `<button onclick="runLearnExample(${topicIdx}, ${exIdx})" class="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold flex items-center gap-1 transition"><i data-lucide="play" class="w-3 h-3"></i> Run Live</button>
          <button onclick="tryInPlayground(CURRICULUM[${topicIdx}].examples[${exIdx}].sqliteSql || CURRICULUM[${topicIdx}].examples[${exIdx}].sql, 'shop_db')" class="px-2.5 py-1 rounded bg-blue-600/25 hover:bg-blue-600/45 text-blue-300 text-[11px]">Playground →</button>`;
        return `<div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-blue-300">${escapeHtml(ex.title)}</span>
            ${ex.sampleInputNote ? `<span class="text-[11px] text-slate-400">Input: ${escapeHtml(ex.sampleInputNote)}</span>` : ''}
          </div>
          ${renderCodeBlock(ex.sql, 'SQL Example', liveBtn)}
          ${ex.stepByStep ? `<div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300">
            <strong class="text-purple-400">Step-by-Step Execution:</strong> ${escapeHtml(ex.stepByStep)}
          </div>` : ''}
          <div class="text-xs text-slate-400">${escapeHtml(ex.note)}</div>
          <div id="learn-ex-out-${topicIdx}-${exIdx}"></div>
        </div>`;
      }).join('')}
    </div>

    <!-- Sample Input / Expected Output Verification -->
    <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-bold text-emerald-400">Expected Output Preview (on shop_db)</span>
        <button onclick="runLearnMainExample(${topicIdx})" class="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold">Verify Live in SQLite WASM</button>
      </div>
      ${renderCodeBlock(topic.executionExample, 'Execution Query')}
      ${renderResultTable({ ok: true, columns: topic.expectedOutput.columns, rows: topic.expectedOutput.rows, rowCount: topic.expectedOutput.rows.length, ms: 'Expected' }, true)}
      <div id="learn-main-out-${topicIdx}"></div>
    </div>

    <!-- Common Mistakes: Wrong vs Fixed -->
    <div class="space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-400">Common Mistakes & How to Avoid Them</div>
      ${(topic.mistakesComparison || []).map(mc => `
        <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-rose-300">Mistake: ${escapeHtml(mc.mistake)}</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div class="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30">
              <div class="text-[10px] font-bold uppercase text-rose-400 mb-1">✗ Wrong SQL</div>
              <pre class="font-mono text-[11px] text-rose-200 whitespace-pre-wrap">${escapeHtml(mc.wrongSql)}</pre>
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
              <div class="text-[10px] font-bold uppercase text-emerald-400 mb-1">✓ Correct SQL</div>
              <pre class="font-mono text-[11px] text-emerald-200 whitespace-pre-wrap">${escapeHtml(mc.fixedSql)}</pre>
            </div>
          </div>
          <div class="text-xs text-slate-300"><strong>Why:</strong> ${escapeHtml(mc.why)}</div>
        </div>`).join('')}
      ${(topic.commonMistakes && topic.commonMistakes.length) ? `<ul class="list-disc pl-5 text-xs text-slate-300 space-y-1 pt-1">${topic.commonMistakes.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>` : ''}
    </div>
  </div>`;
}

function renderSectionD(topic) {
  return `<div class="space-y-4 pt-2">
    ${(topic.takeaways && topic.takeaways.length) ? `
      <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-2">
        <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">Important Points to Remember</div>
        <ul class="space-y-1.5 text-xs text-slate-200">
          ${topic.takeaways.map(tk => `<li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">✓</span><span>${escapeHtml(tk)}</span></li>`).join('')}
        </ul>
      </div>` : ''}

    ${(topic.confusedConcepts && topic.confusedConcepts.length) ? `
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
      <strong class="text-blue-400">Practical Industry Applications:</strong> ${escapeHtml(topic.realWorld)}
    </div>

    <div class="space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Important Interview Questions</div>
      ${(topic.interviewQuestions || []).map(iq => `
        <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-purple-300">Q: ${escapeHtml(iq.q)}</div>
          <div class="text-xs text-slate-300 leading-relaxed"><strong>Answer:</strong> ${escapeHtml(iq.a)}</div>
          ${iq.sql ? renderCodeBlock(iq.sql, 'Interview SQL Snippet') : ''}
        </div>`).join('')}
    </div>

    ${(topic.relatedQuestionIds && topic.relatedQuestionIds.length) ? `
      <div class="pt-2 border-t border-slate-800 space-y-2">
        <div class="text-xs font-semibold text-slate-400">Put This Lesson into Practice:</div>
        <div class="flex flex-wrap gap-2">
          ${topic.relatedQuestionIds.map(qid => {
            const q = QUESTIONS.find(x => x.id === qid);
            return q ? `<button onclick="openQuestion('${qid}')" class="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/35 border border-blue-500/30 text-blue-300 text-xs font-medium">${escapeHtml(q.title)} →</button>` : '';
          }).join('')}
        </div>
      </div>` : ''}
  </div>`;
}

function runLearnExample(topicIdx, exIdx) {
  const ex = CURRICULUM[topicIdx]?.examples?.[exIdx];
  if (!ex) return;
  const sql = ex.sqliteSql || ex.sql;
  const res = executeSql('shop_db', sql, true);
  const out = document.getElementById(`learn-ex-out-${topicIdx}-${exIdx}`);
  if (out) out.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">` + renderResultTable(res, true) + `</div>`;
}

function runLearnMainExample(topicIdx) {
  const topic = CURRICULUM[topicIdx];
  if (!topic) return;
  const res = executeSql('shop_db', topic.executionExample, true);
  const out = document.getElementById(`learn-main-out-${topicIdx}`);
  if (out) out.innerHTML = `<div class="mt-2 p-2.5 rounded-lg bg-slate-950/70 border border-emerald-500/30"><div class="text-[11px] font-semibold text-emerald-400 mb-1">Live SQLite WASM Execution Result:</div>` + renderResultTable(res, true) + `</div>`;
}

function setLearnExpandAll(expand) {
  LEARN_EXPAND_ALL = expand;
  document.querySelectorAll('#page-content details').forEach(d => { d.open = expand; });
}

function scrollToLearnSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const det = el.querySelector('details');
  if (det) det.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function collapsibleSection(title, openDefault, innerHtml) {
  return `<details ${openDefault ? 'open' : ''} class="card-surface rounded-xl overflow-hidden group">
    <summary class="px-5 py-3.5 cursor-pointer font-semibold text-sm flex items-center justify-between select-none hover:bg-slate-800/40">
      <span>${title}</span>
      <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180"></i>
    </summary>
    <div class="px-5 pb-5 pt-2 border-t border-slate-800/70">${innerHtml}</div>
  </details>`;
}

function toggleCompleteTopic(id) {
  const i = STATE.completedTopics.indexOf(id);
  const t = CURRICULUM.find(x => x.id === id);
  if (i >= 0) STATE.completedTopics.splice(i, 1);
  else { STATE.completedTopics.push(id); logActivity('learn', 'Completed Topic', t.title); showToast(`Completed: ${t.title}`, 'success'); }
  saveState();
  renderCurrentPage();
}

function toggleBookmarkTopic(id) {
  const i = STATE.bookmarkedTopics.indexOf(id);
  if (i >= 0) STATE.bookmarkedTopics.splice(i, 1); else STATE.bookmarkedTopics.push(id);
  saveState();
  renderCurrentPage();
}

function practiceTopic(topicTag) {
  PRAC_VIEW = 'all';
  PRAC_FILTERS = { level: 'all', topic: topicTag, difficulty: 'all', db: 'all', domain: 'all', status: 'all', search: '' };
  ACTIVE_QUESTION_ID = null;
  navigate('practice');
}

function tryInPlayground(sql, dbId = 'shop_db') {
  PG_DB = dbId;
  PG_DIALECT = 'sqlite';
  navigate('playground');
  setTimeout(() => {
    const ed = document.getElementById('pg-editor');
    if (ed) { ed.value = sql; updateLineNumbers('pg-editor', 'pg-lines'); runPlaygroundQuery(); }
  }, 50);
}

// ==================== PAGE 3: SQL PLAYGROUND ====================
function renderPlayground(el) {
  const schema = getDbSchema(PG_DB);
  const dbMeta = DATABASES[PG_DB];
  const isLiveDialect = PG_DIALECT === 'sqlite';

  el.innerHTML = `
    <div class="space-y-4">
      <div class="card-surface rounded-xl p-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-3">
        <div class="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2">
          <select onchange="PG_DB=this.value;PG_PREVIEW_TABLE=null;renderCurrentPage()" class="w-full sm:w-auto px-3 py-2 sm:py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium">
            ${Object.values(DATABASES).map(d => `<option value="${d.id}" ${d.id === PG_DB ? 'selected' : ''}>DB: ${escapeHtml(d.name)}</option>`).join('')}
          </select>
          <select onchange="PG_DIALECT=this.value;renderCurrentPage()" class="w-full sm:w-auto px-3 py-2 sm:py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium">
            <option value="sqlite" ${PG_DIALECT === 'sqlite' ? 'selected' : ''}>Engine: SQLite 3 (Live WASM)</option>
            <option value="mysql" ${PG_DIALECT === 'mysql' ? 'selected' : ''}>Dialect: MySQL 8.0 (Reference Only)</option>
            <option value="postgres" ${PG_DIALECT === 'postgres' ? 'selected' : ''}>Dialect: PostgreSQL 16 (Reference Only)</option>
            <option value="sqlserver" ${PG_DIALECT === 'sqlserver' ? 'selected' : ''}>Dialect: SQL Server (Reference Only)</option>
          </select>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button onclick="runPlaygroundQuery()" ${!isLiveDialect ? 'disabled' : ''} class="flex-1 sm:flex-none justify-center px-3.5 py-2 sm:py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5"><i data-lucide="play" class="w-3.5 h-3.5"></i> Run Query</button>
          <button onclick="explainPlaygroundQuery()" ${!isLiveDialect ? 'disabled' : ''} class="px-3 py-2 sm:py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/35 text-purple-300 border border-purple-500/30 disabled:opacity-40 text-xs font-medium">EXPLAIN</button>
          <button onclick="formatEditor('pg-editor','pg-lines')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Format</button>
          <button onclick="copyText(document.getElementById('pg-editor').value)" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Copy</button>
          <button onclick="loadSamplePlaygroundQuery()" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Sample</button>
          <button onclick="resetDb('${PG_DB}');renderCurrentPage()" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Reset</button>
          <button onclick="document.getElementById('pg-editor').value='';updateLineNumbers('pg-editor','pg-lines')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Clear</button>
        </div>
      </div>

      ${!isLiveDialect ? `<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span><strong>Engine Notice:</strong> Live ${PG_DIALECT.toUpperCase()} execution is unavailable in the browser. Switch engine back to <strong>SQLite 3 (Live WASM)</strong> to execute queries live, or use the Database Explorer to compare dialect syntax.</span>
        <button onclick="PG_DIALECT='sqlite';renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white shrink-0 font-semibold">Switch to SQLite WASM</button>
      </div>` : ''}

      <!-- Mobile Schema Toggle -->
      <div class="lg:hidden">
        <button onclick="PG_MOBILE_SCHEMA_OPEN=!PG_MOBILE_SCHEMA_OPEN;renderCurrentPage()" class="w-full card-surface rounded-xl px-4 py-2.5 flex items-center justify-between text-xs font-semibold">
          <span class="flex items-center gap-2"><i data-lucide="database" class="w-4 h-4 text-blue-400"></i> ${escapeHtml(dbMeta.name)} Schema (${schema.length} tables)</span>
          <span class="text-blue-400">${PG_MOBILE_SCHEMA_OPEN ? 'Hide' : 'Show Tables'}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-4 min-w-0 card-surface rounded-xl p-4 space-y-3 max-h-[55vh] lg:max-h-[75vh] overflow-y-auto ${PG_MOBILE_SCHEMA_OPEN ? '' : 'hidden lg:block'}">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-semibold flex items-center gap-1.5"><i data-lucide="database" class="w-4 h-4 text-blue-400"></i> ${escapeHtml(dbMeta.name)}</h3>
            <span class="text-[11px] text-slate-400">${schema.length} tables</span>
          </div>
          <p class="text-xs text-slate-400">${escapeHtml(dbMeta.description)}</p>
          <div class="space-y-2">
            ${schema.map(t => `
              <div class="rounded-lg border border-slate-800 bg-slate-900/50 overflow-hidden">
                <div class="px-3 py-2 flex items-center justify-between bg-slate-800/50">
                  <span class="font-mono text-xs font-semibold text-blue-300">${escapeHtml(t.name)} <span class="text-slate-500 font-normal">(${t.rowCount})</span></span>
                  <button onclick="previewPlaygroundTable('${t.name}')" class="text-[11px] text-emerald-400 hover:underline">Preview</button>
                </div>
                <div class="p-2.5 space-y-1">
                  ${t.columns.map(c => `<div class="flex items-center justify-between text-[11px] font-mono">
                    <span class="text-slate-300">${escapeHtml(c.name)} ${c.pk ? '<span class="px-1 rounded bg-blue-500/20 text-blue-400 text-[9px]">PK</span>' : ''} ${c.fk ? `<span class="px-1 rounded bg-purple-500/20 text-purple-300 text-[9px]" title="FK → ${c.fk}">FK</span>` : ''}</span>
                    <span class="text-slate-500">${escapeHtml(c.type)}</span>
                  </div>`).join('')}
                </div>
              </div>`).join('')}
          </div>
        </div>

        <div class="lg:col-span-8 min-w-0 space-y-4">
          <div class="card-surface rounded-xl overflow-hidden">
            <div class="px-3 py-2 bg-slate-900/70 border-b border-slate-800 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
              <span class="text-xs font-mono text-slate-400">SQL Editor (Ctrl+Enter to Run)</span>
              <div class="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pb-0.5">
                ${['SELECT * FROM ', 'WHERE ', 'GROUP BY ', 'INNER JOIN ', 'LEFT JOIN ', 'WITH cte AS ()', 'OVER (PARTITION BY )'].map(snip => `<button onclick="insertSnippet('pg-editor','pg-lines','${snip}')" class="shrink-0 px-2.5 py-1 sm:py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[11px] sm:text-[10px] font-mono text-blue-300">${snip.trim()}</button>`).join('')}
              </div>
            </div>
            <div class="flex bg-slate-950 font-mono text-[13px] sm:text-xs">
              <div id="pg-lines" class="py-3 px-2.5 text-right text-slate-600 select-none border-r border-slate-800 leading-6 min-w-[2.5rem]">1</div>
              <textarea id="pg-editor" rows="9" spellcheck="false" oninput="updateLineNumbers('pg-editor','pg-lines')" onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();runPlaygroundQuery();}" class="w-full bg-transparent text-slate-100 p-3 leading-6 outline-none resize-y" placeholder="-- Write standard SQLite SQL here and click Run Query...">SELECT c.name, COUNT(o.order_id) AS order_count
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.name
ORDER BY order_count DESC;</textarea>
            </div>
          </div>

          <div id="pg-results" class="card-surface rounded-xl p-4 min-h-[180px]">
            <div class="text-xs text-slate-400">Click <strong>Run Query</strong> (or press Ctrl+Enter) to execute live SQL against <strong>${escapeHtml(dbMeta.name)}</strong> in SQLite 3 WASM.</div>
          </div>
        </div>
      </div>
    </div>`;
  updateLineNumbers('pg-editor', 'pg-lines');
}

function updateLineNumbers(editorId, linesId) {
  const ed = document.getElementById(editorId);
  const ln = document.getElementById(linesId);
  if (!ed || !ln) return;
  const count = Math.max(1, ed.value.split('\n').length);
  ln.innerHTML = Array.from({ length: count }, (_, i) => i + 1).join('<br>');
}

function insertSnippet(editorId, linesId, snippet) {
  const ed = document.getElementById(editorId);
  if (!ed) return;
  const start = ed.selectionStart || ed.value.length;
  ed.value = ed.value.slice(0, start) + snippet + ed.value.slice(ed.selectionEnd || start);
  ed.focus();
  updateLineNumbers(editorId, linesId);
}

function formatEditor(editorId, linesId) {
  const ed = document.getElementById(editorId);
  if (!ed) return;
  ed.value = formatSqlBasic(ed.value);
  updateLineNumbers(editorId, linesId);
}

function loadSamplePlaygroundQuery() {
  const q = QUESTIONS.find(x => x.db === PG_DB) || QUESTIONS[0];
  const ed = document.getElementById('pg-editor');
  if (ed) { ed.value = q.solutionSql; updateLineNumbers('pg-editor', 'pg-lines'); runPlaygroundQuery(); }
}

function previewPlaygroundTable(tableName) {
  const ed = document.getElementById('pg-editor');
  if (ed) { ed.value = `SELECT * FROM ${tableName} LIMIT 20;`; updateLineNumbers('pg-editor', 'pg-lines'); runPlaygroundQuery(); }
}

function runPlaygroundQuery() {
  const ed = document.getElementById('pg-editor');
  const out = document.getElementById('pg-results');
  if (!ed || !out) return;
  const res = executeSql(PG_DB, ed.value, false);
  out.innerHTML = renderResultTable(res);
  if (res.ok) logActivity('playground', 'Ran Playground Query', `${DATABASES[PG_DB].name} (${res.rowCount} rows)`);
}

function explainPlaygroundQuery() {
  const ed = document.getElementById('pg-editor');
  const out = document.getElementById('pg-results');
  if (!ed || !out) return;
  const res = executeSql(PG_DB, 'EXPLAIN QUERY PLAN ' + ed.value.replace(/^EXPLAIN QUERY PLAN\s+/i, ''), false);
  out.innerHTML = `<div class="text-xs font-semibold text-purple-400 mb-2">SQLite Execution Plan</div>` + renderResultTable(res);
}

// ==================== PAGE 4: PRACTICE QUESTIONS & ANSWER PAD ====================
const DIFFICULTY_LEVELS = ['Very Easy', 'Easy', 'Medium', 'Intermediate', 'Hard', 'Advanced'];
const DIFFICULTY_BADGE_MAP = {
  'Very Easy': 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  'Easy': 'bg-teal-500/15 text-teal-300 border border-teal-500/30',
  'Medium': 'bg-sky-500/15 text-sky-300 border border-sky-500/30',
  'Intermediate': 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  'Hard': 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  'Advanced': 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
};
const LEVEL_BADGE_MAP = {
  1: 'bg-emerald-500/15 text-emerald-400',
  2: 'bg-blue-500/15 text-blue-400',
  3: 'bg-purple-500/15 text-purple-400'
};

function getEligiblePracticeTopics() {
  const seen = new Set();
  const list = [];
  CURRICULUM.filter(m => m.level <= 3).forEach(m => {
    if (!seen.has(m.topicTag)) {
      seen.add(m.topicTag);
      list.push({
        topicTag: m.topicTag,
        level: m.level,
        levelName: m.levelName,
        moduleId: m.id,
        moduleTitle: m.title
      });
    }
  });
  return list;
}

function getTopicProgressStats(topicTag) {
  const m = computeMetrics();
  const s = m.topicStats[topicTag] || { total: 0, attempted: 0, solved: 0, remaining: 0, incorrect: 0, partial: 0, completionPct: 0, accuracyPct: 0 };
  const tQs = QUESTIONS.filter(q => q.topic === topicTag).sort((a, b) => (a.difficultyOrder || 9) - (b.difficultyOrder || 9));
  return {
    questions: tQs,
    total: s.total,
    solved: s.solved,
    remaining: s.remaining,
    attempted: s.attempted,
    incorrect: s.incorrect,
    partial: s.partial,
    completionPct: s.completionPct,
    accuracyPct: s.accuracyPct
  };
}

function resetPracticeFilters() {
  PRAC_FILTERS = { level: 'all', topic: 'all', difficulty: 'all', db: 'all', domain: 'all', status: 'all', search: '' };
  renderCurrentPage();
}

function selectPracticeTopic(topicTag, openFirstUnsolved = false) {
  const qs = QUESTIONS.filter(q => q.topic === topicTag).sort((a, b) => (a.difficultyOrder || 9) - (b.difficultyOrder || 9));
  if (openFirstUnsolved && qs.length) {
    const nextQ = qs.find(q => STATE.questionResults[q.id]?.status !== 'correct') || qs[0];
    PRAC_VIEW = 'all';
    PRAC_FILTERS = { level: 'all', topic: topicTag, difficulty: 'all', db: 'all', domain: 'all', status: 'all', search: '' };
    openQuestion(nextQ.id);
    return;
  }
  PRAC_VIEW = 'all';
  PRAC_FILTERS = { level: 'all', topic: topicTag, difficulty: 'all', db: 'all', domain: 'all', status: 'all', search: '' };
  ACTIVE_QUESTION_ID = null;
  renderCurrentPage();
}

function selectPracticeDb(dbId) {
  PRAC_DB = dbId;
  PRAC_DB_PREVIEW_TABLE = null;
  PRAC_VIEW = 'databases';
  ACTIVE_QUESTION_ID = null;
  renderCurrentPage();
}

function openQuestion(id) { ACTIVE_QUESTION_ID = id; navigate('practice'); }

function renderPractice(el) {
  if (ACTIVE_QUESTION_ID) { renderQuestionPad(el, ACTIVE_QUESTION_ID); return; }

  const tabs = [
    { id: 'all', label: 'All Questions', icon: 'list-checks', count: QUESTIONS.length },
    { id: 'topics', label: 'Topic-Wise Practice', icon: 'layers', count: getEligiblePracticeTopics().length },
    { id: 'databases', label: 'Database-Wise Practice', icon: 'database', count: Object.keys(DATABASES).length },
    { id: 'progress', label: 'My Progress', icon: 'bar-chart-3', count: null }
  ];

  const solvedTotal = QUESTIONS.filter(q => STATE.questionResults[q.id]?.status === 'correct').length;

  let bodyHtml = '';
  if (PRAC_VIEW === 'topics') bodyHtml = renderPracticeTopicsHtml();
  else if (PRAC_VIEW === 'databases') bodyHtml = renderPracticeDatabasesHtml();
  else if (PRAC_VIEW === 'progress') bodyHtml = renderPracticeProgressHtml();
  else bodyHtml = renderPracticeAllHtml();

  el.innerHTML = `
    <div class="space-y-4">
      <div class="card-surface rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div class="text-xs font-semibold text-blue-400 uppercase tracking-wider">SQL Practice Question Bank • Levels 1–3</div>
          <h2 class="text-lg sm:text-xl font-bold mt-0.5">Practice SQL Queries Across ${Object.keys(DATABASES).length} Live Databases</h2>
          <p class="text-xs text-slate-400 mt-0.5">${QUESTIONS.length} progressive questions (Very Easy → Advanced) synchronized with ${getEligiblePracticeTopics().length} Learning SQL topics • <strong>${solvedTotal}/${QUESTIONS.length}</strong> solved</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map(t => {
            const active = PRAC_VIEW === t.id;
            return `<button onclick="PRAC_VIEW='${t.id}';renderCurrentPage()" class="px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${active ? 'bg-blue-600 text-white border-blue-500 shadow-sm' : 'bg-slate-900/70 border-slate-700/70 text-slate-300 hover:border-slate-500'}">
              <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i>
              <span>${t.label}</span>
              ${t.count !== null ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] ${active ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}">${t.count}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>`;
}

function renderPracticeAllHtml() {
  const eligibleTopics = getEligiblePracticeTopics();
  const topicOrderMap = Object.fromEntries(eligibleTopics.map((t, i) => [t.topicTag, i]));
  const dbIds = Object.keys(DATABASES);

  const filtered = QUESTIONS.filter(q => {
    if (PRAC_FILTERS.level !== 'all' && String(q.level) !== String(PRAC_FILTERS.level)) return false;
    if (PRAC_FILTERS.difficulty !== 'all' && q.difficulty !== PRAC_FILTERS.difficulty) return false;
    if (PRAC_FILTERS.topic !== 'all' && q.topic !== PRAC_FILTERS.topic) return false;
    if (PRAC_FILTERS.db !== 'all' && q.db !== PRAC_FILTERS.db) return false;
    if (PRAC_FILTERS.status === 'solved' && STATE.questionResults[q.id]?.status !== 'correct') return false;
    if (PRAC_FILTERS.status === 'unsolved' && STATE.questionResults[q.id]?.status === 'correct') return false;
    if (PRAC_FILTERS.status === 'bookmarked' && !STATE.bookmarkedQuestions.includes(q.id)) return false;
    if (PRAC_FILTERS.search) {
      const s = PRAC_FILTERS.search.toLowerCase();
      return q.id.toLowerCase().includes(s) || q.title.toLowerCase().includes(s) || q.statement.toLowerCase().includes(s) || q.topic.toLowerCase().includes(s) || DATABASES[q.db].name.toLowerCase().includes(s);
    }
    return true;
  }).sort((a, b) => {
    if (PRAC_FILTERS.topic !== 'all') {
      return (a.difficultyOrder || 9) - (b.difficultyOrder || 9);
    }
    const ta = topicOrderMap[a.topic] ?? 99;
    const tb = topicOrderMap[b.topic] ?? 99;
    if (ta !== tb) return ta - tb;
    return (a.difficultyOrder || 9) - (b.difficultyOrder || 9);
  });

  const hasActiveFilter = PRAC_FILTERS.level !== 'all' || PRAC_FILTERS.difficulty !== 'all' || PRAC_FILTERS.topic !== 'all' || PRAC_FILTERS.db !== 'all' || PRAC_FILTERS.status !== 'all' || PRAC_FILTERS.search;

  return `
    <div class="space-y-4">
      <div class="card-surface rounded-xl p-3 sm:p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-2.5">
        <input value="${escapeHtml(PRAC_FILTERS.search)}" oninput="PRAC_FILTERS.search=this.value;renderCurrentPage()" placeholder="Search ID, title, SQL keyword..." class="col-span-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs outline-none focus:border-blue-500" />
        <select onchange="PRAC_FILTERS.topic=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Topics (${eligibleTopics.length})</option>
          ${eligibleTopics.map(t => `<option value="${escapeHtml(t.topicTag)}" ${PRAC_FILTERS.topic === t.topicTag ? 'selected' : ''}>${escapeHtml(t.topicTag)}</option>`).join('')}
        </select>
        <select onchange="PRAC_FILTERS.difficulty=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Difficulties</option>
          ${DIFFICULTY_LEVELS.map(d => `<option value="${d}" ${PRAC_FILTERS.difficulty === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
        <select onchange="PRAC_FILTERS.db=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Databases (${dbIds.length})</option>
          ${dbIds.map(id => `<option value="${id}" ${PRAC_FILTERS.db === id ? 'selected' : ''}>${escapeHtml(DATABASES[id].name)}</option>`).join('')}
        </select>
        <select onchange="PRAC_FILTERS.level=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Levels (1–3)</option>
          <option value="1" ${PRAC_FILTERS.level == '1' ? 'selected' : ''}>L1: Beginner</option>
          <option value="2" ${PRAC_FILTERS.level == '2' ? 'selected' : ''}>L2: Intermediate</option>
          <option value="3" ${PRAC_FILTERS.level == '3' ? 'selected' : ''}>L3: Advanced</option>
        </select>
        <select onchange="PRAC_FILTERS.status=this.value;renderCurrentPage()" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
          <option value="all">All Status</option>
          <option value="unsolved" ${PRAC_FILTERS.status === 'unsolved' ? 'selected' : ''}>Unsolved</option>
          <option value="solved" ${PRAC_FILTERS.status === 'solved' ? 'selected' : ''}>Solved</option>
          <option value="bookmarked" ${PRAC_FILTERS.status === 'bookmarked' ? 'selected' : ''}>Bookmarked</option>
        </select>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div>Showing <strong>${filtered.length}</strong> of ${QUESTIONS.length} practice questions ${PRAC_FILTERS.topic !== 'all' ? `in <strong>${escapeHtml(PRAC_FILTERS.topic)}</strong> (ordered Very Easy → Advanced)` : ''}</div>
        ${hasActiveFilter ? `<button onclick="resetPracticeFilters()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 font-medium">Reset Filters ✕</button>` : ''}
      </div>

      ${filtered.length ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${filtered.map(q => renderQuestionCardHtml(q)).join('')}
        </div>` : `
        <div class="card-surface rounded-xl p-8 text-center space-y-2">
          <div class="text-sm font-semibold">No practice questions match your current filters.</div>
          <p class="text-xs text-slate-400">Try broadening your search keyword, database, or difficulty selection.</p>
          <button onclick="resetPracticeFilters()" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium mt-1">Reset All Filters</button>
        </div>`}
    </div>`;
}

function renderQuestionCardHtml(q) {
  const r = STATE.questionResults[q.id];
  const diffCls = DIFFICULTY_BADGE_MAP[q.difficulty] || 'bg-slate-800 text-slate-300';
  const lvlCls = LEVEL_BADGE_MAP[q.level] || 'bg-slate-800 text-slate-300';
  return `<div class="card-surface rounded-xl p-4 hover:border-blue-500/50 transition flex flex-col justify-between gap-3">
    <div>
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">${q.id.toUpperCase()}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${diffCls}">${escapeHtml(q.difficulty)}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${lvlCls}">L${q.level} ${escapeHtml(q.levelName)}</span>
          <span class="text-[10px] px-2 py-0.5 rounded bg-slate-800/90 text-slate-300">${escapeHtml(DATABASES[q.db].name)}</span>
        </div>
        ${r ? `<span class="text-xs font-semibold shrink-0 ${r.status === 'correct' ? 'text-emerald-400' : r.status === 'partial' ? 'text-amber-400' : 'text-rose-400'}">${r.status === 'correct' ? '✓' : r.status === 'partial' ? '◐' : '✗'} ${r.score}/${r.maxMarks}</span>` : `<span class="text-xs text-slate-500 shrink-0">${q.marks} pts</span>`}
      </div>
      <h3 class="font-semibold text-sm">${escapeHtml(q.title)}</h3>
      <p class="text-xs text-slate-400 mt-1 line-clamp-2">${escapeHtml(q.statement)}</p>
    </div>
    <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
      <button onclick="openTopic('${q.topicModuleId}')" class="text-[11px] text-slate-400 hover:text-blue-400 truncate text-left" title="Review Learning SQL Lesson">📘 ${escapeHtml(q.topic)}</button>
      <button onclick="openQuestion('${q.id}')" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shrink-0">${r?.status === 'correct' ? 'Review →' : 'Solve →'}</button>
    </div>
  </div>`;
}

function renderPracticeTopicsHtml() {
  const topics = getEligiblePracticeTopics();
  const groups = [
    { level: 1, label: 'Level 1 — Beginner Topics', barCls: 'bg-emerald-500', badgeCls: 'bg-emerald-500/15 text-emerald-400' },
    { level: 2, label: 'Level 2 — Intermediate Topics', barCls: 'bg-blue-500', badgeCls: 'bg-blue-500/15 text-blue-400' },
    { level: 3, label: 'Level 3 — Advanced Topics', barCls: 'bg-purple-500', badgeCls: 'bg-purple-500/15 text-purple-400' }
  ];

  return `
    <div class="space-y-5">
      <div class="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
        <span>All <strong>${topics.length} Topic-Wise Practice</strong> categories match the exact Beginner, Intermediate & Advanced modules in <strong>Learn SQL</strong>. Each topic orders questions from <strong>Very Easy → Advanced</strong>.</span>
        <button onclick="navigate('learn')" class="text-blue-400 font-semibold hover:underline shrink-0">Browse Learn SQL →</button>
      </div>

      ${groups.map(g => {
        const gTopics = topics.filter(t => t.level === g.level);
        return `<div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h3 class="text-sm font-bold flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${g.badgeCls}">L${g.level}</span>
              <span>${g.label}</span>
            </h3>
            <span class="text-xs text-slate-400">${gTopics.length} topics</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            ${gTopics.map(t => {
              const st = getTopicProgressStats(t.topicTag);
              return `<div class="card-surface rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-blue-500/50 transition">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${g.badgeCls}">L${t.level} ${escapeHtml(t.levelName)}</span>
                    <span class="text-xs font-mono font-semibold text-slate-300">${st.completionPct}% done</span>
                  </div>
                  <div>
                    <h4 class="text-sm font-bold">${escapeHtml(t.topicTag)}</h4>
                    <p class="text-[11px] text-slate-400 mt-0.5 line-clamp-1">${escapeHtml(t.moduleTitle)}</p>
                    ${t.moduleId === 'supp-m1' ? '<div class="text-[10px] text-purple-300 mt-1">Focus: CASE WHEN, COALESCE & NULLIF</div>' : ''}
                  </div>
                  <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div class="h-full ${g.barCls} transition-all" style="width:${st.completionPct}%"></div>
                  </div>
                  <div class="grid grid-cols-4 gap-1.5 text-center pt-1">
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-slate-400">Total</div><div class="text-xs font-bold">${st.total}</div></div>
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-emerald-400">Solved</div><div class="text-xs font-bold text-emerald-400">${st.solved}</div></div>
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-amber-400">Left</div><div class="text-xs font-bold">${st.remaining}</div></div>
                    <div class="p-1.5 rounded-lg bg-slate-900/70"><div class="text-[10px] text-blue-400">Accuracy</div><div class="text-xs font-bold">${st.attempted ? st.accuracyPct + '%' : '—'}</div></div>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-2 border-t border-slate-800/70">
                  <button onclick="selectPracticeTopic('${escapeAttr(t.topicTag)}', false)" class="flex-1 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Start Practice →</button>
                  <button onclick="openTopic('${t.moduleId}')" class="px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium" title="Study lesson first">Lesson</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}
    </div>`;
}

function renderPracticeDatabasesHtml() {
  const dbIds = Object.keys(DATABASES);
  if (!DATABASES[PRAC_DB]) PRAC_DB = dbIds[0];
  const dbMeta = DATABASES[PRAC_DB];
  const schema = getDbSchema(PRAC_DB);
  if (!PRAC_DB_PREVIEW_TABLE && schema.length) PRAC_DB_PREVIEW_TABLE = schema[0].name;
  const previewRes = PRAC_DB_PREVIEW_TABLE ? executeSql(PRAC_DB, `SELECT * FROM "${PRAC_DB_PREVIEW_TABLE}" LIMIT 5;`, false) : null;
  const dbQuestions = QUESTIONS.filter(q => q.db === PRAC_DB).sort((a, b) => a.level - b.level || (a.difficultyOrder || 9) - (b.difficultyOrder || 9));

  return `
    <div class="space-y-4">
      <!-- Database Switcher Cards -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        ${dbIds.map(id => {
          const meta = DATABASES[id];
          const qList = QUESTIONS.filter(q => q.db === id);
          const solved = qList.filter(q => STATE.questionResults[q.id]?.status === 'correct').length;
          const active = id === PRAC_DB;
          return `<button onclick="selectPracticeDb('${id}')" class="text-left p-3 rounded-xl border transition ${active ? 'bg-blue-600/15 border-blue-500' : 'card-surface hover:border-slate-600'}">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[10px] font-mono uppercase text-blue-400 font-semibold">${id}</span>
              <span class="text-[10px] font-mono ${solved === qList.length && qList.length ? 'text-emerald-400' : 'text-slate-400'}">${solved}/${qList.length}</span>
            </div>
            <div class="text-xs font-bold mt-1 truncate">${escapeHtml(meta.name)}</div>
            <div class="text-[10px] text-slate-400 truncate mt-0.5">${escapeHtml(meta.domain)}</div>
          </button>`;
        }).join('')}
      </div>

      <!-- Selected Database Schema & Live Sample Records -->
      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-[11px] font-mono font-semibold">${PRAC_DB}</span>
              <span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 text-[11px]">${escapeHtml(dbMeta.domain)}</span>
              <span class="text-xs text-slate-400">${schema.length} tables</span>
            </div>
            <h3 class="text-base sm:text-lg font-bold mt-1">${escapeHtml(dbMeta.name)}</h3>
            <p class="text-xs text-slate-300 mt-0.5">${escapeHtml(dbMeta.description)}</p>
            <p class="text-[11px] text-slate-400 mt-1"><strong>Relationships:</strong> ${escapeHtml(dbMeta.relationships)}</p>
          </div>
          <button onclick="PG_DB='${PRAC_DB}';navigate('playground')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium shrink-0">Open DB in Playground →</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${schema.map(t => `
            <div class="p-3 rounded-xl bg-slate-900/60 border ${PRAC_DB_PREVIEW_TABLE === t.name ? 'border-blue-500/70' : 'border-slate-800'} flex flex-col justify-between gap-2">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="font-mono text-xs font-bold text-slate-200">${t.name} <span class="text-slate-500 font-normal">(${t.rowCount} rows)</span></span>
                  <button onclick="PRAC_DB_PREVIEW_TABLE='${t.name}';renderCurrentPage()" class="text-[11px] text-blue-400 hover:underline font-medium">Sample Rows</button>
                </div>
                <div class="space-y-1">
                  ${t.columns.map(c => `
                    <div class="flex items-center justify-between text-[11px] font-mono">
                      <span class="text-slate-300 truncate">${c.name} ${c.pk ? '<span class="px-1 rounded bg-amber-500/20 text-amber-300 text-[9px]">PK</span>' : ''}${c.fk ? `<span class="px-1 rounded bg-purple-500/20 text-purple-300 text-[9px]" title="FK -> ${c.fk}">FK</span>` : ''}</span>
                      <span class="text-slate-500 shrink-0 ml-2">${c.type || 'TEXT'}</span>
                    </div>`).join('')}
                </div>
              </div>
            </div>`).join('')}
        </div>

        ${previewRes ? `
          <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-blue-400">Sample Records: <span class="font-mono">${PRAC_DB_PREVIEW_TABLE}</span> (Top 5 rows)</span>
              <div class="flex flex-wrap gap-1.5">
                ${schema.map(t => `<button onclick="PRAC_DB_PREVIEW_TABLE='${t.name}';renderCurrentPage()" class="px-2 py-0.5 rounded text-[11px] font-mono ${PRAC_DB_PREVIEW_TABLE === t.name ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">${t.name}</button>`).join('')}
              </div>
            </div>
            ${renderResultTable(previewRes, true)}
          </div>` : ''}
      </div>

      <!-- Questions for Selected Database -->
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Practice Questions for ${escapeHtml(dbMeta.name)} (${dbQuestions.length})</h3>
          <span class="text-xs text-slate-400">Ordered L1 Beginner → L3 Advanced</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${dbQuestions.map(q => renderQuestionCardHtml(q)).join('')}
        </div>
      </div>
    </div>`;
}

function renderPracticeProgressHtml() {
  const m = computeMetrics();
  const topics = getEligiblePracticeTopics();
  const dbIds = Object.keys(DATABASES);

  return `
    <div class="space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        ${kpiCard('Total Questions', m.totalQuestions, 'list-checks', 'blue')}
        ${kpiCard('Solved', m.correct, 'check-circle-2', 'emerald')}
        ${kpiCard('Incorrect', m.incorrect + (m.partial ? ` (+${m.partial}◐)` : ''), 'x-circle', 'rose')}
        ${kpiCard('Remaining', m.remaining, 'clock', 'amber')}
        ${kpiCard('Completion', `${m.completionPct}%`, 'trending-up', 'purple')}
        ${kpiCard('Accuracy', m.totalSubmissions ? `${m.accuracy}%` : '—', 'target', 'blue')}
      </div>

      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-bold">Topic-Wise Mastery Breakdown</h3>
            <p class="text-xs text-slate-400">Track solved, remaining, completion %, and submission accuracy across every Learning SQL topic.</p>
          </div>
          <span class="text-xs font-mono font-bold text-emerald-400">${m.correct}/${m.totalQuestions} (${m.completionPct}%)</span>
        </div>
        <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all" style="width:${m.completionPct}%"></div>
        </div>
        <div class="divide-y divide-slate-800/80 pt-1">
          ${topics.map(t => {
            const st = getTopicProgressStats(t.topicTag);
            const lvlCls = LEVEL_BADGE_MAP[t.level] || 'bg-slate-800 text-slate-300';
            return `<div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${lvlCls}">L${t.level} ${t.levelName}</span>
                  <span class="text-xs sm:text-sm font-semibold">${escapeHtml(t.topicTag)}</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div class="h-full bg-emerald-500" style="width:${st.completionPct}%"></div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-3 text-xs shrink-0">
                <span class="text-slate-400">Solved: <strong class="text-emerald-400">${st.solved}/${st.total}</strong></span>
                <span class="text-slate-400">Left: <strong>${st.remaining}</strong></span>
                <span class="text-slate-400">Acc: <strong class="text-blue-400">${st.attempted ? st.accuracyPct + '%' : '—'}</strong></span>
                <button onclick="selectPracticeTopic('${escapeAttr(t.topicTag)}', true)" class="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-medium">Practice →</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
        <h3 class="text-sm font-bold">Database-Wise Completion</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${dbIds.map(id => {
            const qList = QUESTIONS.filter(q => q.db === id);
            const solved = qList.filter(q => STATE.questionResults[q.id]?.status === 'correct').length;
            const pct = qList.length ? Math.round((solved / qList.length) * 100) : 0;
            return `<div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold">${escapeHtml(DATABASES[id].name)}</span>
                <span class="text-xs font-mono text-emerald-400">${solved}/${qList.length}</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-blue-500" style="width:${pct}%"></div></div>
              <button onclick="selectPracticeDb('${id}')" class="text-[11px] text-blue-400 hover:underline">Practice on ${id} →</button>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

function renderQuestionPad(el, qId) {
  const q = QUESTIONS.find(x => x.id === qId) || QUESTIONS[0];
  const idx = QUESTIONS.findIndex(x => x.id === q.id);
  const prevRes = STATE.questionResults[q.id];
  const isBm = STATE.bookmarkedQuestions.includes(q.id);
  const schema = getDbSchema(q.db).filter(t => !q.tables.length || q.tables.includes(t.name));
  const diffCls = DIFFICULTY_BADGE_MAP[q.difficulty] || 'bg-slate-800 text-slate-300';
  const lvlCls = LEVEL_BADGE_MAP[q.level] || 'bg-slate-800 text-slate-300';

  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button onclick="ACTIVE_QUESTION_ID=null;renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium">← Back to Question Bank</button>
        <div class="flex items-center gap-2">
          <button onclick="toggleBookmarkQ('${q.id}')" class="px-3 py-1.5 rounded-lg text-xs border ${isBm ? 'bg-amber-500/15 text-amber-400 border-amber-500/40' : 'bg-slate-800 border-slate-700'}">${isBm ? '★ Bookmarked' : '☆ Bookmark'}</button>
          <button ${idx <= 0 ? 'disabled' : ''} onclick="openQuestion('${idx > 0 ? QUESTIONS[idx - 1].id : q.id}')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs">← Prev</button>
          <button ${idx >= QUESTIONS.length - 1 ? 'disabled' : ''} onclick="openQuestion('${idx < QUESTIONS.length - 1 ? QUESTIONS[idx + 1].id : q.id}')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs">Next →</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 min-w-0 space-y-3">
          <div class="card-surface rounded-xl p-5 space-y-3">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded bg-slate-800 font-mono text-[11px] text-slate-300 font-semibold">${q.id.toUpperCase()}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${diffCls}">${escapeHtml(q.difficulty)}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${lvlCls}">Level ${q.level}: ${q.levelName}</span>
              <button onclick="openTopic('${q.topicModuleId}')" class="px-2 py-0.5 rounded bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 text-[11px] font-medium transition" title="Open corresponding Learning SQL lesson">📘 ${escapeHtml(q.topic)} ↗</button>
              <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[11px] font-semibold">${q.marks} Marks</span>
              <span id="q-pad-status" class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${prevRes?.status === 'correct' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : prevRes ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : 'bg-slate-800 text-slate-400'}">${prevRes?.status === 'correct' ? '✓ Solved' : prevRes ? 'Attempted' : 'Not Solved'}</span>
            </div>
            <h2 class="text-lg font-bold">${escapeHtml(q.title)}</h2>
            <div class="text-[11px] text-slate-400">Database: <strong>${escapeHtml(DATABASES[q.db].name)}</strong> (<span class="font-mono">${q.db}</span>) • Source: ${escapeHtml(q.sourceRef)}</div>
            <div class="p-3 rounded-lg bg-slate-900/70 border border-slate-800 text-sm leading-relaxed">${escapeHtml(q.statement)}</div>
            <div class="text-xs text-slate-300"><strong>Business Scenario:</strong> ${escapeHtml(q.context)}</div>
            <div class="text-xs text-amber-300/90"><strong>Expected Output Criteria:</strong> ${escapeHtml(q.constraints)}</div>
            ${q.tables.length ? `<div class="text-[11px] text-slate-400"><strong>Relevant Tables:</strong> ${q.tables.map(t => `<span class="font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 mr-1">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
          </div>

          <div class="card-surface rounded-xl p-4 space-y-2.5">
            <div class="text-xs font-semibold text-blue-400">Required Tables & Schema (${escapeHtml(q.db)})</div>
            ${q.tables.length && schema.length ? schema.map(t => `
              <div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <div class="flex items-center justify-between mb-1">
                  <span class="font-mono text-xs font-semibold text-slate-200">${t.name} <span class="text-slate-500">(${t.rowCount} rows)</span></span>
                  <button onclick="previewQuestionTable('${q.db}','${t.name}')" class="text-[11px] text-blue-400 hover:underline">Preview Rows</button>
                </div>
                <div class="text-[11px] font-mono text-slate-400">${t.columns.map(c => `${c.name}${c.pk ? ' [PK]' : ''}${c.fk ? ' [FK]' : ''}`).join(', ')}</div>
              </div>`).join('') : '<div class="text-xs text-slate-400">This task inspects catalog metadata or creates/queries a new table in your session sandbox.</div>'}
          </div>

          <div class="card-surface rounded-xl p-4 space-y-2">
            <div class="text-xs font-semibold text-emerald-400">Expected Output (${q.expectedPreview.totalRows} row${q.expectedPreview.totalRows === 1 ? '' : 's'})</div>
            ${renderResultTable({ ok: true, columns: q.expectedPreview.columns, rows: q.expectedPreview.rows, rowCount: q.expectedPreview.totalRows, ms: 'Ref' }, true)}
          </div>
        </div>

        <div class="lg:col-span-7 min-w-0 space-y-4">
          <div class="card-surface rounded-xl overflow-hidden">
            <div class="px-3 sm:px-4 py-2.5 bg-slate-900/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-mono text-slate-400">SQL Answer Pad • ${escapeHtml(q.db)} (SQLite 3 WASM)</span>
              <div class="flex flex-wrap gap-1.5 w-full sm:w-auto">
                <button onclick="runQuestionSql('${q.id}')" class="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-medium">Run Query</button>
                <button onclick="submitQuestionSql('${q.id}')" class="flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Submit Answer</button>
                <button onclick="document.getElementById('q-editor').value='';updateLineNumbers('q-editor','q-lines')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Reset Query</button>
                <button onclick="document.getElementById('q-hint-box').classList.toggle('hidden')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-amber-500/15 text-amber-300 text-xs">Show Hint</button>
                <button onclick="document.getElementById('q-exp-box').classList.toggle('hidden')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-blue-500/15 text-blue-300 text-xs">Explanation</button>
                <button onclick="document.getElementById('q-sol-box').classList.toggle('hidden')" class="px-2.5 py-2 sm:py-1.5 rounded-lg bg-purple-500/15 text-purple-300 text-xs">Show Solution</button>
              </div>
            </div>
            <div class="flex bg-slate-950 font-mono text-[13px] sm:text-xs">
              <div id="q-lines" class="py-3 px-2.5 text-right text-slate-600 select-none border-r border-slate-800 leading-6 min-w-[2.5rem]">1</div>
              <textarea id="q-editor" rows="10" spellcheck="false" oninput="updateLineNumbers('q-editor','q-lines')" onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();runQuestionSql('${q.id}');}" class="w-full bg-transparent text-slate-100 p-3 leading-6 outline-none resize-y" placeholder="-- Write your SQL solution here...">${escapeHtml(prevRes?.lastSql || '')}</textarea>
            </div>
          </div>

          <div id="q-hint-box" class="hidden p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
            <strong>Hint:</strong> ${escapeHtml(q.hint)}
          </div>

          <div id="q-exp-box" class="hidden p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs text-blue-200 leading-relaxed">
            <strong>Explanation:</strong> ${escapeHtml(q.explanation || q.hint)}
          </div>

          <div id="q-sol-box" class="hidden card-surface rounded-xl p-4 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-purple-400">Reference Solution (SQLite 3)</span>
              <div class="flex gap-2">
                <button onclick="copyFromAttr(this)" data-copy="${escapeAttr(q.solutionSql)}" class="text-xs text-slate-300 hover:text-white">Copy SQL</button>
                <button onclick="document.getElementById('q-editor').value=this.getAttribute('data-sql');updateLineNumbers('q-editor','q-lines')" data-sql="${escapeAttr(q.solutionSql)}" class="text-xs text-blue-400 hover:underline">Load into Editor</button>
              </div>
            </div>
            <pre class="p-3 rounded-lg bg-slate-950 font-mono text-xs overflow-x-auto">${highlightSql(q.solutionSql)}</pre>
            ${q.explanation ? `<p class="text-xs text-slate-400 leading-relaxed"><strong>How it works:</strong> ${escapeHtml(q.explanation)}</p>` : ''}
          </div>

          <div id="q-eval-output" class="card-surface rounded-xl p-4 min-h-[160px]">
            ${prevRes ? `<div class="text-xs text-slate-400">Previous submission: <strong class="${prevRes.status === 'correct' ? 'text-emerald-400' : 'text-amber-400'}">${prevRes.status.toUpperCase()} (${prevRes.score}/${prevRes.maxMarks})</strong>. Run or submit to re-evaluate live.</div>` : '<div class="text-xs text-slate-400">Write your query above and click <strong>Run Query</strong> to inspect output or <strong>Submit Answer</strong> for automatic grading.</div>'}
          </div>
        </div>
      </div>
    </div>`;
  updateLineNumbers('q-editor', 'q-lines');
}

function toggleBookmarkQ(id) {
  const i = STATE.bookmarkedQuestions.indexOf(id);
  if (i >= 0) STATE.bookmarkedQuestions.splice(i, 1); else STATE.bookmarkedQuestions.push(id);
  saveState();
  renderCurrentPage();
}

function previewQuestionTable(dbId, tableName) {
  const out = document.getElementById('q-eval-output');
  const res = executeSql(dbId, `SELECT * FROM "${tableName}" LIMIT 10;`, true);
  out.innerHTML = `<div class="text-xs font-semibold text-blue-400 mb-2">Table Preview: ${tableName}</div>` + renderResultTable(res, true);
}

function runQuestionSql(qId) {
  const q = QUESTIONS.find(x => x.id === qId);
  const sql = document.getElementById('q-editor').value;
  const res = executeSql(q.db, sql, true);
  document.getElementById('q-eval-output').innerHTML = renderResultTable(res);
}

function recordQuestionSubmission(q, ev, sql) {
  syncLatestUserProgress();
  const prev = STATE.questionResults[q.id] || { attempts: 0, correctSubmissions: 0, firstSolvedAt: null };
  const nowIso = new Date().toISOString();
  const today = nowIso.slice(0, 10);
  const isCorrect = ev.status === 'correct';
  const prevOkSub = typeof prev.correctSubmissions === 'number'
    ? prev.correctSubmissions
    : (prev.status === 'correct' ? 1 : 0);

  STATE.questionResults[q.id] = {
    status: ev.status,
    score: ev.score,
    maxMarks: ev.maxMarks,
    attempts: (prev.attempts || 0) + 1,
    correctSubmissions: prevOkSub + (isCorrect ? 1 : 0),
    lastSql: sql,
    updatedAt: nowIso,
    firstSolvedAt: prev.firstSolvedAt || (isCorrect ? nowIso : null)
  };

  STATE.dailyStats = STATE.dailyStats || {};
  const dEntry = STATE.dailyStats[today] || { activities: 0, sqlSolved: 0, pythonSolved: 0 };
  if (isCorrect && !prev.firstSolvedAt) dEntry.sqlSolved = (dEntry.sqlSolved || 0) + 1;
  STATE.dailyStats[today] = dEntry;
}

function submitQuestionSql(qId) {
  const q = QUESTIONS.find(x => x.id === qId);
  const sql = document.getElementById('q-editor').value;
  if (!SQL_READY) {
    showToast('SQLite WASM engine is still loading — please wait a second.', 'warn');
    return;
  }
  if (!sql.trim()) {
    showToast('Please enter a SQL query before submitting.', 'warn');
    return;
  }
  const ev = evaluateQuery(q, sql);
  recordQuestionSubmission(q, ev, sql);
  logActivity('practice', `Submitted ${q.id.toUpperCase()}: ${ev.status.toUpperCase()}`, `${q.title} (${ev.score}/${ev.maxMarks})`, 'sql');
  saveState();

  const statusBadge = document.getElementById('q-pad-status');
  if (statusBadge) {
    statusBadge.textContent = ev.status === 'correct' ? '✓ Solved' : 'Attempted';
    statusBadge.className = `px-2 py-0.5 rounded-full text-[11px] font-semibold ${ev.status === 'correct' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'}`;
  }

  const bannerCls = ev.status === 'correct'
    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
    : ev.status === 'partial'
      ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
      : 'bg-rose-500/15 border-rose-500/40 text-rose-300';

  document.getElementById('q-eval-output').innerHTML = `
    <div class="p-3.5 rounded-xl border ${bannerCls} mb-3">
      <div class="flex items-center justify-between font-bold text-sm">
        <span>${ev.status === 'correct' ? '✓ Accepted — Correct!' : ev.status === 'partial' ? '◐ Partially Correct' : '✗ Incorrect Output'}</span>
        <span>Score: ${ev.score} / ${ev.maxMarks}</span>
      </div>
      <ul class="mt-2 text-xs space-y-1 list-disc pl-4">${ev.feedback.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
    </div>
    ${renderResultTable(ev.userRes, true)}`;

  showToast(ev.status === 'correct' ? `Correct! +${ev.score} pts` : `Evaluated: ${ev.score}/${ev.maxMarks} pts`, ev.status === 'correct' ? 'success' : 'warn');
}

// ==================== PAGE 5: LEVEL-WISE PRACTICE ====================
function openLevel(lvl) { ACTIVE_LEVEL = [1, 2, 3].includes(lvl) ? lvl : 1; navigate('levels'); }

function renderLevels(el) {
  if (![1, 2, 3].includes(ACTIVE_LEVEL)) ACTIVE_LEVEL = 1;
  const LEVELS = [
    { id: 1, name: 'Level 1 — Beginner', desc: 'Database fundamentals, CREATE, INSERT, SELECT, WHERE, DISTINCT, ORDER BY, UPDATE, ALTER.', textCls: 'text-emerald-400', barCls: 'bg-emerald-500' },
    { id: 2, name: 'Level 2 — Intermediate', desc: 'Aggregations, GROUP BY, HAVING, String/Date/ETL functions, INNER/LEFT Joins, multi-table queries.', textCls: 'text-blue-400', barCls: 'bg-blue-500' },
    { id: 3, name: 'Level 3 — Advanced', desc: 'Scalar, list & correlated subqueries, single & multi-step CTEs (WITH), CASE, COALESCE & NULLIF.', textCls: 'text-purple-400', barCls: 'bg-purple-500' }
  ];
  const qs = QUESTIONS.filter(q => q.level === ACTIVE_LEVEL).sort((a, b) => (a.difficultyOrder || 9) - (b.difficultyOrder || 9));

  el.innerHTML = `
    <div class="space-y-5">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        ${LEVELS.map(l => {
          const lQs = QUESTIONS.filter(q => q.level === l.id);
          const solved = lQs.filter(q => STATE.questionResults[q.id]?.status === 'correct').length;
          const pct = lQs.length ? Math.round((solved / lQs.length) * 100) : 0;
          const active = l.id === ACTIVE_LEVEL;
          return `<button onclick="ACTIVE_LEVEL=${l.id};renderCurrentPage()" class="text-left p-4 rounded-xl border transition ${active ? 'bg-blue-600/15 border-blue-500' : 'card-surface hover:border-slate-600'}">
            <div class="text-xs font-bold ${l.textCls}">LEVEL ${l.id}</div>
            <div class="text-sm font-semibold mt-0.5">${l.name.split('—')[1].trim()}</div>
            <div class="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden"><div class="h-full ${l.barCls}" style="width:${pct}%"></div></div>
            <div class="text-[11px] text-slate-400 mt-1.5">${solved}/${lQs.length} solved (${pct}%)</div>
          </button>`;
        }).join('')}
      </div>

      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-lg font-bold">${LEVELS[ACTIVE_LEVEL - 1].name}</h2>
            <p class="text-xs text-slate-400 mt-0.5">${LEVELS[ACTIVE_LEVEL - 1].desc}</p>
          </div>
          <div class="flex gap-2">
            <button onclick="LEARN_LEVEL_FILTER=${ACTIVE_LEVEL};navigate('learn')" class="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Study Level ${ACTIVE_LEVEL} Theory</button>
            <button onclick="startAssessmentByLevel(${ACTIVE_LEVEL})" class="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold">Take Level ${ACTIVE_LEVEL} Assessment →</button>
          </div>
        </div>
        <div class="divide-y divide-slate-800">
          ${qs.map(q => {
            const r = STATE.questionResults[q.id];
            return `<div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-mono text-xs text-slate-500">${q.id.toUpperCase()}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${DIFFICULTY_BADGE_MAP[q.difficulty] || 'bg-slate-800 text-slate-300'}">${escapeHtml(q.difficulty)}</span>
                  <span class="font-medium text-sm">${escapeHtml(q.title)}</span>
                  ${r?.status === 'correct' ? '<span class="text-xs text-emerald-400 font-semibold">✓ Solved</span>' : ''}
                </div>
                <div class="text-xs text-slate-400 mt-0.5">${escapeHtml(q.topic)} • ${escapeHtml(DATABASES[q.db].name)} • ${q.marks} pts</div>
              </div>
              <button onclick="openQuestion('${q.id}')" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium self-start sm:self-center">Solve Question</button>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

// ==================== PAGE 6: DATABASE EXPLORER & MULTI-DBMS DIALECTS ====================
function renderDatabases(el) {
  const dbMeta = DATABASES[EXP_DB];
  const schema = getDbSchema(EXP_DB);
  if (!EXP_TABLE && schema.length) EXP_TABLE = schema[0].name;
  const preview = EXP_TABLE ? executeSql(EXP_DB, `SELECT * FROM "${EXP_TABLE}" LIMIT 15;`, false) : null;

  const engines = [
    { id: 'sqlite', name: 'SQLite 3 (WASM)', live: true, note: 'Live in-browser SQL execution engine powered by sql.js 1.11.0.' },
    { id: 'mysql', name: 'MySQL 8.0', live: false, note: 'Course PPTX reference dialect. Live MySQL server execution is unavailable in browser.' },
    { id: 'postgres', name: 'PostgreSQL 16', live: false, note: 'Enterprise ANSI-compliant dialect reference. Live execution unavailable in browser.' },
    { id: 'sqlserver', name: 'Microsoft SQL Server', live: false, note: 'T-SQL enterprise dialect reference. Live execution unavailable in browser.' }
  ];

  el.innerHTML = `
    <div class="space-y-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${engines.map(eng => `
          <button onclick="EXP_DIALECT='${eng.id}';renderCurrentPage()" class="text-left p-4 rounded-xl border transition ${EXP_DIALECT === eng.id ? 'bg-blue-600/15 border-blue-500' : 'card-surface hover:border-slate-600'}">
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-sm">${eng.name}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${eng.live ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}">${eng.live ? '● Live Engine' : 'Reference Only'}</span>
            </div>
            <p class="text-xs text-slate-400 mt-1.5">${eng.note}</p>
          </button>`).join('')}
      </div>

      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold">Practice Database:</span>
            <select onchange="EXP_DB=this.value;EXP_TABLE=null;renderCurrentPage()" class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium">
              ${Object.values(DATABASES).map(d => `<option value="${d.id}" ${d.id === EXP_DB ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}
            </select>
          </div>
          <button onclick="PG_DB='${EXP_DB}';PG_DIALECT='sqlite';navigate('playground')" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium">Open in SQL Playground →</button>
        </div>

        <div class="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
          <strong>Relationships:</strong> ${dbMeta.relationships.join('  •  ')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-4 min-w-0 space-y-2">
            ${schema.map(t => `
              <button onclick="EXP_TABLE='${t.name}';renderCurrentPage()" class="w-full text-left p-3 rounded-lg border transition ${EXP_TABLE === t.name ? 'bg-blue-600/15 border-blue-500' : 'bg-slate-900/50 border-slate-800 hover:border-slate-600'}">
                <div class="flex items-center justify-between font-mono text-xs font-semibold"><span>${t.name}</span><span class="text-slate-400">${t.rowCount} rows</span></div>
                <div class="text-[11px] font-mono text-slate-400 mt-1">${t.columns.map(c => `${c.name}${c.pk ? ' [PK]' : ''}${c.fk ? ' [FK]' : ''}`).join(', ')}</div>
              </button>`).join('')}
          </div>
          <div class="lg:col-span-8 min-w-0 space-y-3">
            <div class="text-xs font-semibold text-blue-400">Live Table Preview: <span class="font-mono">${escapeHtml(EXP_TABLE || '')}</span></div>
            ${preview ? renderResultTable(preview, true) : '<div class="text-xs text-slate-400">Select a table to preview live records.</div>'}
          </div>
        </div>
      </div>

      <div class="card-surface rounded-xl p-5 space-y-3">
        <h3 class="text-sm font-semibold">Cross-Database SQL Syntax Comparison (MySQL vs PostgreSQL vs SQL Server vs SQLite)</h3>
        <div class="overflow-x-auto rounded-lg border border-slate-800">
          <table class="w-full text-left border-collapse text-xs">
            <thead><tr class="bg-slate-800/80 text-slate-200 border-b border-slate-700">
              <th class="p-2.5">Task</th><th class="p-2.5 text-emerald-400">SQLite 3 (Live)</th><th class="p-2.5 text-blue-400">MySQL 8.0</th><th class="p-2.5 text-purple-400">PostgreSQL 16</th><th class="p-2.5 text-amber-400">SQL Server</th>
            </tr></thead>
            <tbody class="divide-y divide-slate-800 font-mono text-[11px]">
              ${DIALECT_MATRIX.map(r => `<tr class="hover:bg-slate-800/40">
                <td class="p-2.5 font-sans font-medium text-slate-200">${r.task}</td>
                <td class="p-2.5 text-emerald-300">${escapeHtml(r.sqlite)}</td>
                <td class="p-2.5 text-blue-300">${escapeHtml(r.mysql)}</td>
                <td class="p-2.5 text-purple-300">${escapeHtml(r.postgres)}</td>
                <td class="p-2.5 text-amber-300">${escapeHtml(r.sqlserver)}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

// ==================== PAGE 7: DOMAIN-BASED PRACTICE ====================
function renderDomains(el) {
  const domainList = Object.values(DATABASES);
  const currentDb = DATABASES[ACTIVE_DOMAIN_DB] || domainList[0];
  const domainQs = QUESTIONS.filter(q => q.db === currentDb.id);
  const schema = getDbSchema(currentDb.id);

  el.innerHTML = `
    <div class="space-y-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${domainList.map(d => {
          const dQs = QUESTIONS.filter(q => q.db === d.id);
          const solved = dQs.filter(q => STATE.questionResults[q.id]?.status === 'correct').length;
          const active = d.id === ACTIVE_DOMAIN_DB;
          return `<button onclick="ACTIVE_DOMAIN_DB='${d.id}';renderCurrentPage()" class="text-left p-4 rounded-xl border transition ${active ? 'bg-blue-600/15 border-blue-500' : 'card-surface hover:border-slate-600'}">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2"><i data-lucide="${d.icon}" class="w-4 h-4 text-blue-400"></i><span class="font-semibold text-sm">${escapeHtml(d.name)}</span></div>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">${d.badge}</span>
            </div>
            <p class="text-xs text-slate-400 mt-1.5 line-clamp-2">${escapeHtml(d.description)}</p>
            <div class="text-[11px] text-emerald-400 mt-2 font-medium">${solved}/${dQs.length} questions solved</div>
          </button>`;
        }).join('')}
      </div>

      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-bold">${escapeHtml(currentDb.name)}</h2>
            <p class="text-xs text-slate-400 mt-0.5">${escapeHtml(currentDb.description)}</p>
          </div>
          <div class="flex gap-2">
            <button onclick="PG_DB='${currentDb.id}';PG_DIALECT='sqlite';navigate('playground')" class="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Explore in Playground</button>
            <button onclick="startAssessmentByDomain('${currentDb.id}')" class="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold">Domain Assessment →</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          ${schema.map(t => `<span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-blue-300">${t.name} <span class="text-slate-500">(${t.rowCount})</span></span>`).join('')}
        </div>
        <div class="divide-y divide-slate-800">
          ${domainQs.map(q => {
            const r = STATE.questionResults[q.id];
            return `<div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div class="text-sm font-medium">${escapeHtml(q.title)} <span class="text-xs text-slate-400">• L${q.level} ${q.levelName}</span> ${r?.status === 'correct' ? '<span class="text-xs text-emerald-400 ml-1">✓</span>' : ''}</div>
                <div class="text-xs text-slate-400 mt-0.5">${escapeHtml(q.statement)}</div>
              </div>
              <button onclick="openQuestion('${q.id}')" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shrink-0">Solve →</button>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

// ==================== PAGE 8: SQL BUSINESS CHALLENGES ====================
function openChallenge(chId) {
  ACTIVE_CHALLENGE_ID = chId;
  const ch = CHALLENGES.find(c => c.id === chId) || CHALLENGES[0];
  ACTIVE_CHALLENGE_TASK_ID = ch.tasks[0].id;
  navigate('challenges');
}

function renderChallenges(el) {
  const ch = CHALLENGES.find(c => c.id === ACTIVE_CHALLENGE_ID) || CHALLENGES[0];
  const task = ch.tasks.find(t => t.id === ACTIVE_CHALLENGE_TASK_ID) || ch.tasks[0];
  const key = `${ch.id}:${task.id}`;
  const savedTask = STATE.challengeTasks[key];
  const savedInsight = STATE.challengeInsights[ch.id] || '';
  const completedCount = ch.tasks.filter(t => STATE.challengeTasks[`${ch.id}:${t.id}`]?.passed).length;

  el.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-4 min-w-0 space-y-2.5">
        <div class="text-xs font-semibold text-slate-400 uppercase px-1">8 Real-World Business Scenarios</div>
        <div class="flex overflow-x-auto no-scrollbar gap-2.5 pb-1 lg:block lg:space-y-2.5">
        ${CHALLENGES.map(c => {
          const done = c.tasks.filter(t => STATE.challengeTasks[`${c.id}:${t.id}`]?.passed).length;
          const active = c.id === ch.id;
          return `<button onclick="ACTIVE_CHALLENGE_ID='${c.id}';ACTIVE_CHALLENGE_TASK_ID='${c.tasks[0].id}';renderCurrentPage()" class="min-w-[235px] sm:min-w-[260px] lg:min-w-0 lg:w-full shrink-0 text-left p-3.5 rounded-xl border transition ${active ? 'bg-blue-600/15 border-blue-500' : 'card-surface hover:border-slate-600'}">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-blue-400 font-semibold">${escapeHtml(c.domain)}</span>
              <span class="text-emerald-400 font-mono">${done}/${c.tasks.length} tasks</span>
            </div>
            <div class="text-sm font-semibold mt-1">${escapeHtml(c.title)}</div>
          </button>`;
        }).join('')}
        </div>
      </div>

      <div class="lg:col-span-8 min-w-0 space-y-4">
        <div class="card-surface rounded-xl p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 text-xs font-semibold">${escapeHtml(ch.domain)} • ${ch.difficulty}</span>
            <span class="text-xs font-semibold text-emerald-400">${completedCount} / ${ch.tasks.length} Tasks Completed</span>
          </div>
          <h2 class="text-xl font-bold">${escapeHtml(ch.title)}</h2>
          <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(ch.background)}</p>
          <div class="flex flex-wrap gap-1.5 pt-2">
            ${ch.tasks.map(t => {
              const p = STATE.challengeTasks[`${ch.id}:${t.id}`]?.passed;
              const act = t.id === task.id;
              return `<button onclick="ACTIVE_CHALLENGE_TASK_ID='${t.id}';renderCurrentPage()" class="px-3 py-1.5 rounded-lg text-xs font-medium border ${act ? 'bg-blue-600 text-white border-blue-500' : p ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-slate-900 border-slate-700 text-slate-300'}">${p ? '✓ ' : ''}${escapeHtml(t.title)}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="card-surface rounded-xl p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-blue-300">${escapeHtml(task.title)}</h3>
            <button onclick="EXP_DB='${ch.db}';EXP_TABLE=null;navigate('databases')" class="text-xs text-slate-400 hover:text-blue-400">Inspect ${ch.db} Schema ↗</button>
          </div>
          <p class="text-xs text-slate-300">${escapeHtml(task.prompt)}</p>
          <div class="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <div class="px-3 py-2 bg-slate-900/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span class="text-[11px] font-mono text-slate-400">SQLite 3 WASM • ${ch.db}</span>
              <div class="flex flex-wrap gap-1.5">
                <button onclick="runChallengeTask('${ch.id}','${task.id}', false)" class="px-3 py-1.5 sm:py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-xs">Run</button>
                <button onclick="runChallengeTask('${ch.id}','${task.id}', true)" class="px-3 py-1.5 sm:py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Check Task</button>
                <button onclick="document.getElementById('ch-sol').classList.toggle('hidden')" class="px-2.5 py-1.5 sm:py-1 rounded bg-purple-500/15 text-purple-300 text-xs">Solution</button>
              </div>
            </div>
            <textarea id="ch-editor" rows="7" spellcheck="false" class="w-full bg-transparent text-slate-100 font-mono text-[13px] sm:text-xs p-3 outline-none resize-y" placeholder="-- Write SQL for this business task...">${escapeHtml(savedTask?.sql || '')}</textarea>
          </div>
          <div id="ch-sol" class="hidden">${renderCodeBlock(task.solutionSql, 'Reference Solution')}</div>
          <div id="ch-output"></div>
        </div>

        <div class="card-surface rounded-xl p-5 space-y-2.5">
          <h3 class="text-sm font-semibold flex items-center gap-2"><i data-lucide="lightbulb" class="w-4 h-4 text-amber-400"></i> Business Insights Reflection</h3>
          <p class="text-xs text-slate-400">${escapeHtml(ch.insightPrompt)}</p>
          <textarea id="ch-insight-input" rows="3" class="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 text-xs outline-none focus:border-blue-500" placeholder="Summarize the key business insights from your query results...">${escapeHtml(savedInsight)}</textarea>
          <button onclick="saveChallengeInsight('${ch.id}')" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium">Save Insights</button>
        </div>
      </div>
    </div>`;
}

function runChallengeTask(chId, taskId, evaluate) {
  const ch = CHALLENGES.find(c => c.id === chId);
  const task = ch.tasks.find(t => t.id === taskId);
  const sql = document.getElementById('ch-editor').value;
  const out = document.getElementById('ch-output');
  if (!evaluate) {
    out.innerHTML = renderResultTable(executeSql(ch.db, sql, true), true);
    return;
  }
  const ev = evaluateQuery({ db: ch.db, solutionSql: task.solutionSql, marks: 10, orderMatters: false }, sql);
  const passed = ev.status === 'correct';
  STATE.challengeTasks[`${chId}:${taskId}`] = { passed, sql };
  if (passed) logActivity('challenge', `Solved Challenge Task`, `${ch.title} — ${task.title}`);
  saveState();
  out.innerHTML = `<div class="p-3 rounded-lg mb-2 text-xs font-medium border ${passed ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/15 border-rose-500/30 text-rose-300'}">${passed ? '✓ Task Verified! Results match expected business output.' : ev.feedback.join(' ')}</div>` + renderResultTable(ev.userRes, true);
  if (passed) showToast('Business task verified!', 'success');
}

function saveChallengeInsight(chId) {
  STATE.challengeInsights[chId] = document.getElementById('ch-insight-input').value;
  logActivity('challenge', 'Saved Business Insight', CHALLENGES.find(c => c.id === chId).title);
  saveState();
  showToast('Business insights saved!', 'success');
}

// ==================== PAGE 9: INTERVIEW PREPARATION ====================
function renderInterview(el) {
  const interviewQs = QUESTIONS.filter(q => q.isInterview);
  const cats = [
    'A. Entry-Level SQL Interview Questions',
    'B. Intermediate SQL Interview Questions',
    'C. Advanced SQL Interview Questions',
    'D. Real-World Business Case Studies',
    'E. Company-Style SQL Challenges'
  ];
  const faqLevels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  if (!faqLevels.includes(INTERVIEW_FAQ_LEVEL)) INTERVIEW_FAQ_LEVEL = 'All';
  const faqs = INTERVIEW_FAQ.filter(f => INTERVIEW_FAQ_LEVEL === 'All' || f.level === INTERVIEW_FAQ_LEVEL);

  el.innerHTML = `
    <div class="space-y-5">
      <div class="rounded-2xl p-5 bg-gradient-to-r from-rose-600/20 via-purple-600/15 to-slate-900 border border-rose-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="text-xs font-semibold text-rose-400 uppercase">Career Readiness • Interview Prep</div>
          <h2 class="text-xl font-bold mt-0.5">SQL Interview Preparation Hub</h2>
          <p class="text-xs text-slate-300 mt-1">Study conceptual interview questions with code examples (Beginner → Advanced), solve coding challenges across 9 databases, and take timed mock rounds.</p>
        </div>
        <div class="flex flex-wrap gap-2 shrink-0">
          <button onclick="openTopic('int-m1')" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold">Read Interview Playbook</button>
          <button onclick="startAssessment('SQL Interview Assessment')" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold">F. Timed Interview Test →</button>
        </div>
      </div>

      <!-- Conceptual Interview Q&A Bank -->
      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-bold text-purple-300">Frequently Asked SQL Interview Questions (With Clear Answers & Runnable Examples)</h3>
            <p class="text-xs text-slate-400 mt-0.5">Filter by difficulty to review the core concepts interviewers ask most often.</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${faqLevels.map(lv => `<button onclick="INTERVIEW_FAQ_LEVEL='${lv}';renderCurrentPage()" class="px-2.5 py-1 rounded-lg text-xs font-medium border ${INTERVIEW_FAQ_LEVEL === lv ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-900 border-slate-700 text-slate-300'}">${lv}</button>`).join('')}
          </div>
        </div>
        <div class="space-y-3">
          ${faqs.map((item, i) => `
            <details ${i < 2 ? 'open' : ''} class="rounded-xl bg-slate-900/60 border border-slate-800 overflow-hidden group">
              <summary class="px-4 py-3 cursor-pointer text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 hover:bg-slate-800/40 select-none">
                <span class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/15 text-purple-300">${item.level}</span>
                  <span>${escapeHtml(item.q)}</span>
                </span>
                <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 shrink-0 transition-transform group-open:rotate-180"></i>
              </summary>
              <div class="px-4 pb-4 pt-2 border-t border-slate-800/70 space-y-2.5">
                <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(item.a)}</p>
                ${item.sql ? renderCodeBlock(item.sql, 'SQLite Example', `<button onclick="tryInPlayground(this.getAttribute('data-sql'), 'shop_db')" data-sql="${escapeAttr(item.sql)}" class="px-2.5 py-1 rounded bg-blue-600/25 hover:bg-blue-600/45 text-blue-300 text-[11px]">Run in Playground →</button>`) : ''}
              </div>
            </details>`).join('')}
        </div>
      </div>

      ${cats.map(cat => {
        const list = interviewQs.filter(q => q.interviewCat === cat);
        return `<div class="card-surface rounded-xl p-5 space-y-3">
          <h3 class="text-sm font-bold text-blue-300">${cat}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${list.map(q => {
              const r = STATE.questionResults[q.id];
              return `<div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-2.5">
                <div>
                  <div class="flex items-center justify-between text-[11px] mb-1">
                    <span class="text-purple-400 font-medium">${escapeHtml(q.domain)}</span>
                    ${r?.status === 'correct' ? '<span class="text-emerald-400 font-semibold">✓ Solved</span>' : `<span class="text-slate-500">${q.marks} pts</span>`}
                  </div>
                  <div class="font-semibold text-sm">${escapeHtml(q.title)}</div>
                  <p class="text-xs text-slate-400 mt-1">${escapeHtml(q.context)}</p>
                </div>
                <button onclick="openQuestion('${q.id}')" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium self-start">Solve Interview Problem →</button>
              </div>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}
    </div>`;
}

// ==================== PAGE 10: INTELLIGENT SELF ASSESSMENT ====================
function startAssessmentByLevel(lvl) {
  const names = { 1: 'Beginner Assessment', 2: 'Intermediate Assessment', 3: 'Advanced Assessment' };
  startAssessment(names[lvl] || 'Beginner Assessment');
}
function startAssessmentByDomain(dbId) {
  startAssessment(`Domain Assessment: ${DATABASES[dbId].name}`, dbId);
}

function startAssessment(category, domainDb = null) {
  let pool = [];
  if (category === 'Beginner Assessment') pool = QUESTIONS.filter(q => q.level === 1).slice(0, 5);
  else if (category === 'Intermediate Assessment') pool = QUESTIONS.filter(q => q.level === 2).slice(0, 5);
  else if (category === 'Advanced Assessment') pool = QUESTIONS.filter(q => q.level === 3).slice(0, 5);
  else if (category === 'SQL Interview Assessment') pool = QUESTIONS.filter(q => q.isInterview).slice(0, 5);
  else if (category === 'Business Query Assessment') pool = QUESTIONS.filter(q => q.level >= 2 && q.db !== 'shop_db').slice(0, 5);
  else if (domainDb) pool = QUESTIONS.filter(q => q.db === domainDb).slice(0, 5);
  else pool = [
    ...QUESTIONS.filter(q => q.level === 1).slice(0, 3),
    ...QUESTIONS.filter(q => q.level === 2).slice(0, 3),
    ...QUESTIONS.filter(q => q.level === 3).slice(0, 2)
  ];

  if (ASSESS_SESSION?.timerInt) clearInterval(ASSESS_SESSION.timerInt);
  ASSESS_SESSION = {
    category, questions: pool, idx: 0, answers: {}, startTime: Date.now(),
    durationSec: pool.length * 180, finishedReport: null, timerInt: null
  };
  ASSESS_SESSION.timerInt = setInterval(() => {
    const tEl = document.getElementById('assess-timer');
    if (!tEl || !ASSESS_SESSION || ASSESS_SESSION.finishedReport) { clearInterval(ASSESS_SESSION?.timerInt); return; }
    const elapsed = Math.floor((Date.now() - ASSESS_SESSION.startTime) / 1000);
    const left = Math.max(0, ASSESS_SESSION.durationSec - elapsed);
    const mins = String(Math.floor(left / 60)).padStart(2, '0');
    const secs = String(left % 60).padStart(2, '0');
    tEl.textContent = `${mins}:${secs}`;
    if (left === 0) finishAssessment();
  }, 1000);
  navigate('assessment');
}

function renderAssessment(el) {
  if (ASSESS_SESSION && ASSESS_SESSION.finishedReport) {
    renderAssessmentReport(el, ASSESS_SESSION.finishedReport);
    return;
  }
  if (ASSESS_SESSION) {
    renderAssessmentRunner(el);
    return;
  }

  const categories = [
    { name: 'Beginner Assessment', desc: '5 questions • Level 1 Fundamentals, CREATE, SELECT, WHERE, ORDER BY', badge: '15 min' },
    { name: 'Intermediate Assessment', desc: '5 questions • Level 2 GROUP BY, HAVING, String/Date/ETL, Joins', badge: '15 min' },
    { name: 'Advanced Assessment', desc: '5 questions • Level 3 Subqueries, CTEs, CASE & COALESCE', badge: '15 min' },
    { name: 'SQL Interview Assessment', desc: '5 questions • Real-world interview problems across domains', badge: '15 min' },
    { name: 'Business Query Assessment', desc: '5 questions • Multi-domain executive KPIs', badge: '15 min' },
    { name: 'Full SQL Mock Test', desc: '8 questions • Comprehensive Level 1 → Level 3 evaluation', badge: '24 min' }
  ];

  el.innerHTML = `
    <div class="space-y-5">
      <div class="card-surface rounded-xl p-5">
        <h2 class="text-lg font-bold">Intelligent SQL Self-Assessment</h2>
        <p class="text-xs text-slate-400 mt-1">Write and execute real SQL queries under timed conditions. Your answers are auto-evaluated against SQLite 3 WASM to generate a verified skill classification and personalized study plan.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          ${categories.map(c => `
            <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between"><span class="font-semibold text-sm">${c.name}</span><span class="text-[10px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-400">${c.badge}</span></div>
                <p class="text-xs text-slate-400 mt-1">${c.desc}</p>
              </div>
              <button onclick="startAssessment('${c.name}')" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Start Assessment</button>
            </div>`).join('')}
        </div>
      </div>

      ${STATE.assessments.length ? `
        <div class="card-surface rounded-xl p-5 space-y-3">
          <h3 class="text-sm font-semibold">Past Assessment Reports</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead><tr class="border-b border-slate-800 text-slate-400"><th class="py-2">Assessment</th><th class="py-2">Date</th><th class="py-2">Score</th><th class="py-2">Accuracy</th><th class="py-2">Skill Level</th></tr></thead>
              <tbody class="divide-y divide-slate-800">
                ${STATE.assessments.slice().reverse().map(a => `<tr>
                  <td class="py-2.5 font-medium">${escapeHtml(a.category)}</td>
                  <td class="py-2.5 text-slate-400">${a.date}</td>
                  <td class="py-2.5 font-mono">${a.score}/${a.maxMarks}</td>
                  <td class="py-2.5 font-mono font-semibold ${a.pct >= 75 ? 'text-emerald-400' : a.pct >= 50 ? 'text-amber-400' : 'text-rose-400'}">${a.pct}%</td>
                  <td class="py-2.5">${a.skillLabel}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>` : ''}
    </div>`;
}

function renderAssessmentRunner(el) {
  const s = ASSESS_SESSION;
  const q = s.questions[s.idx];
  const savedSql = s.answers[q.id]?.sql || '';
  const elapsed = Math.floor((Date.now() - s.startTime) / 1000);
  const left = Math.max(0, s.durationSec - elapsed);
  const timeStr = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;

  el.innerHTML = `
    <div class="space-y-4">
      <div class="card-surface rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-xs text-purple-400 font-semibold">${escapeHtml(s.category)}</div>
          <div class="text-sm font-bold">Question ${s.idx + 1} of ${s.questions.length}: ${escapeHtml(q.title)}</div>
        </div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-sm text-amber-400" id="assess-timer">${timeStr}</span>
          <button onclick="openConfirmModal('Finish Assessment?','Submit all your answers now and generate your performance report?', finishAssessment)" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Finish & Grade</button>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5">
        ${s.questions.map((item, i) => `<button onclick="saveCurrentAssessSql();ASSESS_SESSION.idx=${i};renderCurrentPage()" class="w-8 h-8 rounded-lg text-xs font-semibold border ${i === s.idx ? 'bg-blue-600 text-white border-blue-500' : s.answers[item.id]?.sql ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 border-slate-700 text-slate-400'}">${i + 1}</button>`).join('')}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 min-w-0 card-surface rounded-xl p-4 space-y-2.5">
          <div class="text-xs text-slate-400">DB: <strong>${escapeHtml(DATABASES[q.db].name)}</strong> • Topic: ${escapeHtml(q.topic)} • ${q.marks} Marks</div>
          <div class="p-3 rounded-lg bg-slate-900/70 border border-slate-800 text-sm">${escapeHtml(q.statement)}</div>
          <div class="text-xs text-slate-400"><strong>Tables:</strong> ${q.tables.join(', ') || 'None'}</div>
          <div class="text-xs text-amber-300/90"><strong>Constraints:</strong> ${escapeHtml(q.constraints)}</div>
        </div>
        <div class="lg:col-span-7 min-w-0 space-y-3">
          <div class="card-surface rounded-xl overflow-hidden">
            <div class="px-3 py-2 bg-slate-900/70 border-b border-slate-800 flex items-center justify-between">
              <span class="text-xs font-mono text-slate-400">SQLite 3 WASM Editor</span>
              <button onclick="runAssessPreview()" class="px-3 py-1.5 sm:py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium">Test Run</button>
            </div>
            <textarea id="assess-editor" rows="8" spellcheck="false" class="w-full bg-slate-950 text-slate-100 font-mono text-[13px] sm:text-xs p-3 outline-none resize-y" placeholder="-- Write your SQL query...">${escapeHtml(savedSql)}</textarea>
          </div>
          <div id="assess-run-out"></div>
          <div class="flex justify-between">
            <button ${s.idx === 0 ? 'disabled' : ''} onclick="saveCurrentAssessSql();ASSESS_SESSION.idx--;renderCurrentPage()" class="px-4 py-2 rounded-lg bg-slate-800 disabled:opacity-40 text-xs">← Previous</button>
            ${s.idx < s.questions.length - 1
              ? `<button onclick="saveCurrentAssessSql();ASSESS_SESSION.idx++;renderCurrentPage()" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Save & Next →</button>`
              : `<button onclick="finishAssessment()" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">Submit Full Assessment ✓</button>`}
          </div>
        </div>
      </div>
    </div>`;
}

function saveCurrentAssessSql() {
  if (!ASSESS_SESSION) return;
  const ed = document.getElementById('assess-editor');
  if (!ed) return;
  const q = ASSESS_SESSION.questions[ASSESS_SESSION.idx];
  ASSESS_SESSION.answers[q.id] = { sql: ed.value };
}

function runAssessPreview() {
  saveCurrentAssessSql();
  const q = ASSESS_SESSION.questions[ASSESS_SESSION.idx];
  const res = executeSql(q.db, ASSESS_SESSION.answers[q.id].sql, true);
  document.getElementById('assess-run-out').innerHTML = renderResultTable(res, true);
}

function finishAssessment() {
  saveCurrentAssessSql();
  if (ASSESS_SESSION.timerInt) clearInterval(ASSESS_SESSION.timerInt);
  const s = ASSESS_SESSION;
  let totalMarks = 0, obtained = 0, attempted = 0, correct = 0, incorrect = 0;
  const topicPerf = {};
  const details = s.questions.map(q => {
    totalMarks += q.marks;
    const sql = (s.answers[q.id]?.sql || '').trim();
    let ev = { status: 'unanswered', score: 0, maxMarks: q.marks, feedback: ['Unanswered'] };
    if (sql) {
      attempted++;
      ev = evaluateQuery(q, sql);
      recordQuestionSubmission(q, ev, sql);
      if (ev.status === 'correct') correct++; else incorrect++;
      obtained += ev.score;
    }
    if (!topicPerf[q.topic]) topicPerf[q.topic] = { score: 0, max: 0 };
    topicPerf[q.topic].score += ev.score;
    topicPerf[q.topic].max += q.marks;
    return { q, sql, ev };
  });

  const pct = totalMarks ? Math.round((obtained / totalMarks) * 100) : 0;
  const skillLabel = classifySkill(pct);
  const timeSec = Math.max(1, Math.floor((Date.now() - s.startTime) / 1000));
  const weakTopics = Object.entries(topicPerf).filter(([, v]) => (v.score / v.max) < 0.7).map(([k]) => k);
  const strongTopics = Object.entries(topicPerf).filter(([, v]) => (v.score / v.max) >= 0.75).map(([k]) => k);
  const feedbackMsg = weakTopics.length
    ? `Your performance in ${strongTopics.length ? strongTopics.join(', ') : 'attempted topics'} shows progress, while ${weakTopics.join(', ')} needs targeted practice. Review the matching Learn SQL modules and complete those topic practice sets before retaking.`
    : `Excellent work! Your accuracy across ${Object.keys(topicPerf).join(', ')} is strong. You are ready to advance to the next difficulty level or business case challenges.`;

  const storedReport = {
    id: 'asm_' + Date.now(), category: s.category, date: new Date().toLocaleDateString(),
    totalQuestions: s.questions.length, attempted, correct, incorrect, unanswered: s.questions.length - attempted,
    score: obtained, maxMarks: totalMarks, pct, timeSec, skillLabel, topicPerf, weakTopics, feedbackMsg,
    details: details.map(d => ({
      q: { id: d.q.id, title: d.q.title },
      ev: { status: d.ev.status, score: d.ev.score, maxMarks: d.ev.maxMarks, feedback: d.ev.feedback }
    }))
  };
  const report = { ...storedReport, details };
  STATE.assessments.push(storedReport);
  logActivity('assessment', `Completed ${s.category}`, `Score: ${pct}% (${obtained}/${totalMarks})`);
  saveState();
  ASSESS_SESSION.finishedReport = report;
  renderCurrentPage();
}

function renderAssessmentReport(el, r) {
  el.innerHTML = `
    <div class="space-y-5">
      <div class="card-surface rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-xs text-blue-400 font-semibold uppercase">Assessment Report</div>
            <h2 class="text-2xl font-bold mt-0.5">${escapeHtml(r.category)}</h2>
          </div>
          <button onclick="ASSESS_SESSION=null;renderCurrentPage()" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Back to Assessments</button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${kpiCard('Accuracy', `${r.pct}%`, 'percent', r.pct >= 75 ? 'emerald' : 'amber')}
          ${kpiCard('Marks Obtained', `${r.score}/${r.maxMarks}`, 'award', 'blue')}
          ${kpiCard('Correct / Wrong', `${r.correct} / ${r.incorrect}`, 'check-circle-2', 'purple')}
          ${kpiCard('Time Taken', `${Math.floor(r.timeSec / 60)}m ${r.timeSec % 60}s`, 'clock', 'rose')}
        </div>
        <div class="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-1">
          <div class="text-sm font-bold text-purple-300">Skill Classification: ${r.skillLabel}</div>
          <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(r.feedbackMsg)}</p>
        </div>
      </div>

      <div class="card-surface rounded-xl p-5 space-y-3">
        <h3 class="text-sm font-semibold">Question-by-Question Evaluation</h3>
        <div class="space-y-2.5">
          ${r.details.map((d, i) => `
            <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
              <div class="flex items-center justify-between text-xs font-semibold">
                <span>${i + 1}. ${escapeHtml(d.q.title)}</span>
                <span class="${d.ev.status === 'correct' ? 'text-emerald-400' : d.ev.status === 'partial' ? 'text-amber-400' : 'text-rose-400'}">${d.ev.status.toUpperCase()} (${d.ev.score}/${d.ev.maxMarks})</span>
              </div>
              <div class="text-xs text-slate-400">${escapeHtml(d.ev.feedback.join(' '))}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

// ==================== PAGE 11: MY SQL PROGRESS ====================
function renderProgress(el) {
  const m = computeMetrics();
  const mins = Math.max(1, Math.round(STATE.secondsSpent / 60));

  el.innerHTML = `
    <div class="space-y-5">
      <div class="card-surface rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-[11px] font-semibold uppercase tracking-wider text-blue-400">SQL Practice Progress Report</div>
          <h2 class="text-lg sm:text-xl font-bold mt-0.5">My SQL Mastery &amp; Completion Tracking</h2>
          <p class="text-xs text-slate-400 mt-0.5">Synchronized with the Common Dashboard and Topic-Wise Practice • Skill: <strong>${m.skillLevel}</strong></p>
        </div>
        <button onclick="navigate('dashboard')" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Open Common Dashboard →</button>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        ${kpiCard('Topics Completed', `${m.completedTopics}/${m.totalTopics}`, 'book-open', 'blue')}
        ${kpiCard('Questions Solved', `${m.correct}/${m.totalQuestions}`, 'check-circle-2', 'emerald')}
        ${kpiCard('Attempted / Left', `${m.attempted} / ${m.remaining}`, 'clock', 'amber')}
        ${kpiCard('Completion %', `${m.completionPct}%`, 'trending-up', 'purple')}
        ${kpiCard('SQL Accuracy', m.totalSubmissions ? `${m.accuracy}%` : '—', 'target', 'blue')}
        ${kpiCard('Learning Time', `${mins} min`, 'activity', 'rose')}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="card-surface rounded-xl p-4">
          <h3 class="text-sm font-semibold mb-3">SQL Topic-Wise Completion &amp; Accuracy (%)</h3>
          <div class="relative h-60"><canvas id="prog-chart-topic"></canvas></div>
        </div>
        <div class="card-surface rounded-xl p-4">
          <h3 class="text-sm font-semibold mb-3">SQL Domain-Wise Submission Accuracy (%)</h3>
          <div class="relative h-60"><canvas id="prog-chart-domain"></canvas></div>
        </div>
      </div>

      <div class="card-surface rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Topic-Wise SQL Completion Breakdown</h3>
          <span class="text-xs font-mono text-emerald-400">${m.correct}/${m.totalQuestions} solved (${m.completionPct}%)</span>
        </div>
        <div class="divide-y divide-slate-800/80">
          ${Object.entries(m.topicStats).map(([topic, s]) => `
            <div class="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div class="flex-1 min-w-0 space-y-1">
                <div class="flex items-center justify-between text-xs font-semibold">
                  <span>L${s.level} • ${escapeHtml(topic)}</span>
                  <span class="font-mono text-emerald-400">${s.completionPct}%</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${s.completionPct}%"></div></div>
              </div>
              <div class="flex items-center gap-3 text-xs shrink-0">
                <span class="text-slate-400">Solved: <strong class="text-emerald-400">${s.solved}/${s.total}</strong></span>
                <span class="text-slate-400">Left: <strong>${s.remaining}</strong></span>
                <span class="text-slate-400">Acc: <strong class="text-blue-400">${s.totalSubmissions ? s.accuracyPct + '%' : '—'}</strong></span>
                <button onclick="selectPracticeTopic('${escapeAttr(topic)}', true)" class="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-medium">Practice →</button>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="card-surface rounded-xl p-4 space-y-2">
          <h3 class="text-sm font-semibold text-emerald-400">My Strong Areas</h3>
          ${m.strongTopics.length ? m.strongTopics.map(s => `<div class="flex justify-between text-xs p-2 rounded bg-emerald-500/10"><span>${escapeHtml(s.topic)}</span><span class="font-mono text-emerald-400">${s.acc}%</span></div>`).join('') : '<p class="text-xs text-slate-400">Solve questions with ≥75% accuracy to unlock Strong Areas.</p>'}
        </div>
        <div class="card-surface rounded-xl p-4 space-y-2">
          <h3 class="text-sm font-semibold text-amber-400">My Weak Areas</h3>
          ${m.weakTopics.length ? m.weakTopics.map(w => `<div class="flex justify-between text-xs p-2 rounded bg-amber-500/10"><span>${escapeHtml(w.topic)}</span><span class="font-mono text-amber-400">${w.acc}%</span></div>`).join('') : '<p class="text-xs text-slate-400">No weak areas detected yet.</p>'}
        </div>
        <div class="card-surface rounded-xl p-4 space-y-2">
          <h3 class="text-sm font-semibold text-blue-400">Bookmarked Questions (${STATE.bookmarkedQuestions.length})</h3>
          ${STATE.bookmarkedQuestions.length ? STATE.bookmarkedQuestions.map(qid => {
            const q = QUESTIONS.find(x => x.id === qid);
            return q ? `<button onclick="openQuestion('${qid}')" class="w-full text-left text-xs p-2 rounded bg-slate-900/60 hover:bg-slate-800 block">${escapeHtml(q.title)} →</button>` : '';
          }).join('') : '<p class="text-xs text-slate-400">Bookmark tricky questions from the Practice Pad to review them here.</p>'}
        </div>
      </div>
    </div>`;

  if (window.Chart) {
    const textColor = STATE.theme === 'light' ? '#334155' : '#94a3b8';
    const gridColor = STATE.theme === 'light' ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.12)';
    const dLabels = Object.keys(m.domainStats);
    const dVals = dLabels.map(d => m.domainStats[d].totalSubmissions ? Math.round((m.domainStats[d].correctSubmissions / m.domainStats[d].totalSubmissions) * 100) : 0);
    CHARTS.pr1 = new Chart(document.getElementById('prog-chart-domain'), {
      type: 'bar', data: { labels: dLabels, datasets: [{ label: 'Accuracy %', data: dVals, backgroundColor: '#3b82f6', borderRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { display: false } } }
    });
    const tLabels = Object.keys(m.topicStats);
    const tComp = tLabels.map(t => m.topicStats[t].completionPct);
    const tAcc = tLabels.map(t => m.topicStats[t].accuracyPct);
    CHARTS.pr2 = new Chart(document.getElementById('prog-chart-topic'), {
      type: 'bar',
      data: {
        labels: tLabels,
        datasets: [
          { label: 'Completion %', data: tComp, backgroundColor: '#10b981', borderRadius: 5 },
          { label: 'Accuracy %', data: tAcc, backgroundColor: '#8b5cf6', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor } }, x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: textColor } } } }
    });
  }
}

// ==================== PAGE 12: SQL RESOURCES ====================
function downloadFile(filename, content, mime = 'text/plain') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Downloaded ${filename}`, 'success');
}

function downloadPptResource(encodedPath, downloadName) {
  const a = document.createElement('a');
  a.href = encodedPath;
  a.download = downloadName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast(`Downloading ${downloadName}`, 'success');
}

function renderResources(el) {
  const pptDecks = [
    {
      f: 'Data _Analysis_Day1.pptx',
      path: 'sql%20resources/Data%20_Analysis_Day1.pptx',
      cheatTitle: 'SQL Day 1 Cheat Sheet (PPTX)',
      cheatFile: 'SQL_Day1_Cheat_Sheet.pptx',
      s: '43 Slides',
      t: 'Intro, CREATE, INSERT, SELECT',
      id: 'day1-m1'
    },
    {
      f: 'Data_Analysis_Day2.pptx',
      path: 'sql%20resources/Data_Analysis_Day2.pptx',
      cheatTitle: 'SQL Day 2 Cheat Sheet (PPTX)',
      cheatFile: 'SQL_Day2_Cheat_Sheet.pptx',
      s: '46 Slides',
      t: 'WHERE, ORDER BY, UPDATE, ALTER',
      id: 'day2-m1'
    },
    {
      f: 'Data_Analysis_Day3.pptx',
      path: 'sql%20resources/Data_Analysis_Day3.pptx',
      cheatTitle: 'SQL Day 3 Cheat Sheet (PPTX)',
      cheatFile: 'SQL_Day3_Cheat_Sheet.pptx',
      s: '49 Slides',
      t: 'Aggregates, Strings, Dates, ETL',
      id: 'day3-m1'
    },
    {
      f: 'Data_Analysis_Day4.pptx',
      path: 'sql%20resources/Data_Analysis_Day4.pptx',
      cheatTitle: 'SQL Day 4 Cheat Sheet (PPTX)',
      cheatFile: 'SQL_Day4_Cheat_Sheet.pptx',
      s: '39 Slides',
      t: 'INNER, LEFT, RIGHT & Multi Joins',
      id: 'day4-m1'
    },
    {
      f: 'Data_Analysis_Day5.pptx',
      path: 'sql%20resources/Data_Analysis_Day5.pptx',
      cheatTitle: 'SQL Day 5 Cheat Sheet (PPTX)',
      cheatFile: 'SQL_Day5_Cheat_Sheet.pptx',
      s: '42 Slides',
      t: 'Subqueries, Correlated & CTEs',
      id: 'day5-m1'
    }
  ];

  const cheatSheets = [
    { title: 'SQL Day 1 Quick Reference (.txt)', file: 'sql_day1_cheatsheet.txt', pptIndex: 0, body: "SQL DAY 1 CHEAT SHEET (Data _Analysis_Day1.pptx, Slide 38)\n=====================================================\nCreate a database: CREATE DATABASE shop_db;\nUse it:            USE shop_db;\nCreate a table:    CREATE TABLE t (col INT PRIMARY KEY, ...);\nInsert one row:    INSERT INTO t (c1, c2) VALUES (v1, v2);\nInsert many rows:  INSERT INTO t VALUES (...), (...);\nAll columns:       SELECT * FROM t;\nAliases:           SELECT c1 AS x, c2 FROM t;\nUnique values:     SELECT DISTINCT c1 FROM t;\nInspect (MySQL):   SHOW TABLES; DESCRIBE t;\n" },
    { title: 'SQL Day 2 Quick Reference (.txt)', file: 'sql_day2_cheatsheet.txt', pptIndex: 1, body: "SQL DAY 2 CHEAT SHEET (Data_Analysis_Day2.pptx, Slide 41)\n=====================================================\nFilter rows:   SELECT * FROM t WHERE col = value;\nCombine:       WHERE a = 1 AND (b = 2 OR c = 3);\nList:          WHERE col IN ('x', 'y');\nRange:         WHERE col BETWEEN 10 AND 20;\nPattern:       WHERE col LIKE 'Lap%';\nMissing NULL:  WHERE col IS NULL; / IS NOT NULL;\nSort:          ORDER BY col DESC LIMIT 5;\nUpdate safely: UPDATE t SET col = v WHERE condition;\nAdd column:    ALTER TABLE t ADD COLUMN c datatype;\nRename column: ALTER TABLE t RENAME COLUMN c TO d;\nDrop column:   ALTER TABLE t DROP COLUMN c;\n" },
    { title: 'SQL Day 3 Quick Reference (.txt)', file: 'sql_day3_cheatsheet.txt', pptIndex: 2, body: "SQL DAY 3 CHEAT SHEET (Data_Analysis_Day3.pptx, Slide 44)\n=====================================================\nCount rows:      SELECT COUNT(*) FROM t;\nAggregates:      SELECT SUM(c), AVG(c), MIN(c), MAX(c) FROM t;\nGroup:           SELECT c, COUNT(*) FROM t GROUP BY c;\nFilter groups:   ... GROUP BY c HAVING COUNT(*) > 1;\nText cleaning:   UPPER(c), LOWER(c), TRIM(c), LENGTH(c)\nJoin/cut/fix:    CONCAT(a, b), SUBSTRING(c, 1, 3), REPLACE(c, old, new)\nDates (MySQL):   YEAR(d), MONTH(d), DAY(d), DATEDIFF(a, b), DATE_FORMAT(d, '%d-%b-%Y'), STR_TO_DATE(c, '%d-%m-%Y')\nOrder of work:   FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY\n" },
    { title: 'SQL Day 4 Quick Reference (.txt)', file: 'sql_day4_cheatsheet.txt', pptIndex: 3, body: "SQL DAY 4 CHEAT SHEET (Data_Analysis_Day4.pptx, Slide 34)\n=====================================================\nINNER JOIN:        FROM a INNER JOIN b ON a.id = b.a_id\nLEFT JOIN:         FROM a LEFT JOIN b ON a.id = b.a_id\nRIGHT JOIN:        FROM b RIGHT JOIN a ON a.id = b.a_id\nNo match pattern:  LEFT JOIN b ... WHERE b.id IS NULL\nThree tables:      FROM a JOIN b ON ... JOIN c ON ...\nCount incl. zero:  COUNT(o.order_id) after LEFT JOIN (NOT COUNT(*))\n" },
    { title: 'SQL Day 5 Quick Reference (.txt)', file: 'sql_day5_cheatsheet.txt', pptIndex: 4, body: "SQL DAY 5 CHEAT SHEET (Data_Analysis_Day5.pptx, Slide 37)\n=====================================================\nScalar subquery:     WHERE col > (SELECT AVG(col) FROM t)\nList subquery:       WHERE col IN (SELECT col FROM t2)\nExclude (watch NULL):WHERE NOT EXISTS (SELECT 1 FROM t2 WHERE t2.id = t.id)\nCorrelated subquery: WHERE t.col > (SELECT AVG(t2.col) FROM t t2 WHERE t2.g = t.g)\nOne CTE:             WITH name AS (SELECT ...) SELECT ... FROM name;\nTwo CTEs:            WITH a AS (...), b AS (SELECT ... FROM a) SELECT ... FROM b;\nAvoid fan-out count: COUNT(DISTINCT o.order_id)\n" },
    { title: 'Window Functions & Interview Prep Notes', file: 'sql_interview_window_notes.txt', pptIndex: null, body: "SUPPLEMENTARY WINDOW FUNCTIONS & INTERVIEW NOTES\n================================================\nROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC) -> 1, 2, 3, 4\nRANK()       OVER (PARTITION BY g ORDER BY x DESC) -> 1, 2, 2, 4\nDENSE_RANK() OVER (PARTITION BY g ORDER BY x DESC) -> 1, 2, 2, 3\nLAG(val, 1)  OVER (ORDER BY dt) -> previous row value\nLEAD(val, 1) OVER (ORDER BY dt) -> next row value\nRunning Sum: SUM(val) OVER (ORDER BY dt)\nMoving Avg:  AVG(val) OVER (ORDER BY dt ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)\n" }
  ];

  el.innerHTML = `
    <div class="space-y-5">
      <div class="card-surface rounded-xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-lg font-bold">Uploaded Course Materials (Krish's 5-Day SQL Series)</h2>
            <p class="text-xs text-slate-400 mt-0.5">Open the interactive lesson or download the original PowerPoint (<code>.pptx</code>) deck directly.</p>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">5 PPTX Decks Ready</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          ${pptDecks.map(p => `<div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-2.5">
            <div class="space-y-1">
              <div class="text-[10px] text-emerald-400 font-semibold">${p.s} • PPTX</div>
              <div class="text-xs font-mono font-semibold truncate" title="${escapeAttr(p.f)}">${escapeHtml(p.f)}</div>
              <div class="text-xs text-slate-400">${escapeHtml(p.t)}</div>
            </div>
            <div class="flex flex-col gap-1.5 pt-1">
              <a href="${p.path}" download="${escapeAttr(p.f)}" onclick="showToast('Downloading ${escapeAttr(p.f)}','success')" class="w-full px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium text-center flex items-center justify-center gap-1.5 transition">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Download .pptx
              </a>
              <button onclick="openTopic('${p.id}')" class="text-xs text-blue-400 hover:underline text-left">Open Module →</button>
            </div>
          </div>`).join('')}
        </div>
      </div>

      <div class="card-surface rounded-xl p-5 space-y-3">
        <div>
          <h3 class="text-sm font-bold">Downloadable SQL Cheat Sheets (PowerPoint PPTX &amp; Study Notes)</h3>
          <p class="text-xs text-slate-400 mt-0.5">Download each day's uploaded presentation directly as a formatted Cheat Sheet <code>.pptx</code> file (plus quick text reference notes).</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${pptDecks.map((p, idx) => `<div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold">${escapeHtml(p.cheatTitle)}</span>
                <span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 text-[10px] font-semibold">.pptx</span>
              </div>
              <div class="text-[11px] text-slate-400 font-mono mt-1">${escapeHtml(p.cheatFile)}</div>
              <div class="text-xs text-slate-400 mt-1">${escapeHtml(p.t)}</div>
            </div>
            <div class="flex items-center gap-2">
              <a href="${p.path}" download="${escapeAttr(p.cheatFile)}" onclick="showToast('Downloading ${escapeAttr(p.cheatFile)}','success')" class="flex-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition">
                <i data-lucide="file-down" class="w-3.5 h-3.5"></i> Cheat Sheet (.pptx)
              </a>
              <button onclick="downloadCheatSheet(${idx})" title="Download plain-text summary" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium shrink-0">.txt</button>
            </div>
          </div>`).join('')}
          <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold">${escapeHtml(cheatSheets[5].title)}</span>
                <span class="px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 text-[10px] font-semibold">.txt</span>
              </div>
              <div class="text-[11px] text-slate-400 font-mono mt-1">${escapeHtml(cheatSheets[5].file)}</div>
              <div class="text-xs text-slate-400 mt-1">ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD &amp; Window Frames</div>
            </div>
            <button onclick="downloadCheatSheet(5)" class="w-full px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition">
              <i data-lucide="download" class="w-3.5 h-3.5"></i> Download Notes (.txt)
            </button>
          </div>
        </div>
      </div>

      <div class="card-surface rounded-xl p-5 space-y-3">
        <h3 class="text-sm font-bold">Download Practice Database SQL Scripts (.sql)</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${Object.values(DATABASES).map(d => `<div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-2">
            <div><div class="text-xs font-semibold">${escapeHtml(d.name)}</div><div class="text-[11px] font-mono text-slate-400">${d.id}.sql</div></div>
            <button onclick="downloadFile('${d.id}.sql', DATABASES['${d.id}'].sql)" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium shrink-0">Download .sql</button>
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  window._CHEAT_SHEETS = cheatSheets;
}

function downloadCheatSheet(i) {
  const cs = window._CHEAT_SHEETS[i];
  if (cs) downloadFile(cs.file, cs.body);
}

// ==================== PAGE 13: COMMON PLATFORM SETTINGS & MULTI-USER PROFILES ====================
function renderSettings(el) {
  const userList = Object.values(USERS);
  const pm = getPythonMetrics();
  el.innerHTML = `
    <div class="max-w-3xl space-y-5">
      <div class="card-surface rounded-xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-lg font-bold">Learner Profile &amp; Local Account Switcher</h2>
            <p class="text-xs text-slate-400 mt-0.5">Common settings shared across SQL Practice, Python Practice, and the KQube Dashboard.</p>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/30">Platform-Wide</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${userList.map(u => `
            <div class="p-3.5 rounded-xl border flex items-center justify-between ${u.id === CURRENT_USER ? 'bg-blue-600/15 border-blue-500' : 'bg-slate-900/50 border-slate-800'}">
              <div><div class="text-sm font-semibold">${escapeHtml(u.name)}</div><div class="text-xs text-slate-400">${escapeHtml(u.email || u.phone || 'Local Profile')}</div></div>
              ${u.id === CURRENT_USER ? '<span class="text-xs text-emerald-400 font-semibold">Active</span>' : `<button onclick="switchUser('${u.id}')" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs">Switch</button>`}
            </div>`).join('')}
        </div>
        <div class="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input id="new-user-name" placeholder="Student Full Name" class="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs outline-none" />
          <input id="new-user-email" placeholder="Email Address" class="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs outline-none" />
          <button onclick="registerLearner()" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">Add &amp; Switch Profile</button>
        </div>
      </div>

      <div class="card-surface rounded-xl p-5 space-y-4">
        <h3 class="text-sm font-bold">Platform Preferences &amp; Practice Modules</h3>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-sm font-medium">Default Starting Screen</div>
            <div class="text-xs text-slate-400">Choose which view loads when opening KQube without a route hash.</div>
          </div>
          <select onchange="STATE.defaultStartPage=this.value;saveState();showToast('Default start view updated','success')" class="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs">
            <option value="home" ${(STATE.defaultStartPage || 'home') === 'home' ? 'selected' : ''}>KQube Home (Recommended)</option>
            <option value="dashboard" ${STATE.defaultStartPage === 'dashboard' ? 'selected' : ''}>Common Dashboard</option>
            <option value="practice" ${STATE.defaultStartPage === 'practice' ? 'selected' : ''}>SQL Practice Questions</option>
            <option value="py-learn" ${STATE.defaultStartPage === 'py-learn' ? 'selected' : ''}>Python Practice</option>
          </select>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-800">
          <div class="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
            <div><div class="text-xs font-bold">SQL Practice Engine</div><div class="text-[11px] text-slate-400">${CURRICULUM.length} modules • ${QUESTIONS.length} questions</div></div>
            <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold">Active</span>
          </div>
          <div class="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
            <div><div class="text-xs font-bold">Python Practice Module</div><div class="text-[11px] text-slate-400">${pm.totalTopics} modules • ${pm.totalQuestions} questions</div></div>
            <span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold">${pm.hasContent ? 'Active' : 'Structure Ready'}</span>
          </div>
        </div>
      </div>

      <div class="card-surface rounded-xl p-5 space-y-4">
        <h3 class="text-sm font-bold">Appearance &amp; Data Management</h3>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><div class="text-sm font-medium">Theme Mode</div><div class="text-xs text-slate-400">Switch between Dark Navy Developer Mode and Clean Light Mode across all modules.</div></div>
          <button onclick="toggleTheme()" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Current: ${STATE.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</button>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <div><div class="text-sm font-medium">Backup Platform Progress (JSON)</div><div class="text-xs text-slate-400">Download your complete SQL, Python, and assessment record.</div></div>
          <button onclick="downloadFile('kqube_platform_progress.json', JSON.stringify(STATE, null, 2), 'application/json')" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">Export Progress JSON</button>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <div><div class="text-sm font-medium text-rose-400">Reset Learner Progress</div><div class="text-xs text-slate-400">Clears completed topics, solved questions, and assessment history for the active learner.</div></div>
          <button onclick="openConfirmModal('Reset Progress?','This will permanently clear all learning progress and scores for the current learner profile.', resetUserProgress)" class="px-4 py-2 rounded-lg bg-rose-600/20 hover:bg-rose-600/35 text-rose-400 border border-rose-500/30 text-xs font-semibold">Reset Progress</button>
        </div>
      </div>
    </div>`;
}

function registerLearner() {
  const name = document.getElementById('new-user-name').value.trim();
  const email = document.getElementById('new-user-email').value.trim() || 'student@kqubelearninglab.edu';
  if (!name) { showToast('Please enter a student name.', 'warn'); return; }
  const id = 'user_' + Date.now();
  USERS[id] = { id, name, email, progress: DEFAULT_PROGRESS() };
  CURRENT_USER = id;
  STATE = USERS[id].progress;
  saveState();
  showToast(`Added & switched to ${name}`, 'success');
  renderCurrentPage();
}

function switchUser(id) {
  if (!USERS[id]) return;
  CURRENT_USER = id;
  STATE = Object.assign(DEFAULT_PROGRESS(), USERS[id].progress || {});
  saveState();
  applyTheme();
  showToast(`Switched profile to ${USERS[id].name}`, 'info');
  renderCurrentPage();
}

function resetUserProgress() {
  STATE = DEFAULT_PROGRESS();
  saveState();
  showToast('Progress reset to clean slate.', 'info');
  renderCurrentPage();
}

// ==================== BOOTSTRAP ====================
window.addEventListener('DOMContentLoaded', () => {
  loadUserStore(true);
  applyTheme();
  const initialPage = window.location.hash
    ? parseHashRoute()
    : (STATE.defaultStartPage && NAV_ITEMS.some(n => n.id === STATE.defaultStartPage) ? STATE.defaultStartPage : 'home');
  navigate(initialPage, true);
  initSqlEngine();
  setInterval(tickLearningTime, 10000);
});
