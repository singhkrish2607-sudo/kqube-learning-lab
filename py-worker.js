// Isolated Pyodide Web Worker for KQube Python Practice
// Executes user Python code strictly inside client-side WASM/WebWorker memory
// with zero host/server filesystem, environment, credential, or DOM access.

importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');

let pyodide = null;
let loadedPackages = new Set();

const SAMPLE_FILES = {
  'sales.csv': [
    'order_id,customer,city,amount,order_date',
    '1001,Asha Verma,Kanpur,57500,2024-05-01',
    '1002,Rahul Singh,Lucknow,600,2024-05-03',
    '1003,Asha Verma,Kanpur,1800,2024-05-10',
    '1005,Imran Khan,Kanpur,600,2024-06-15',
    '1006,Rahul Singh,Lucknow,55300,2024-06-20'
  ].join('\n') + '\n',
  'raw_sales.csv': [
    'order_id,customer,city,amount,order_date',
    '1001,  asha verma,Kanpur ,57500,01-05-2024',
    '1002,Rahul Singh ,LUCKNOW,600,03-05-2024',
    '1003,Asha Verma,kanpur,1800,10-05-2024',
    '1003,Asha Verma,kanpur,1800,10-05-2024',
    '1005,imran khan,,600,15-06-2024',
    '1006,Rahul Singh,Lucknow,55300,20-06-2024',
    '1007,Test User,Delhi,,25-06-2024'
  ].join('\n') + '\n',
  'customers.csv': [
    'customer,email',
    'Asha Verma,asha@example.com',
    'Rahul Singh,rahul@example.com',
    'Imran Khan,imran@example.com',
    'Priya Nair,priya@example.com'
  ].join('\n') + '\n'
};

async function initEngine() {
  if (pyodide) return;
  pyodide = await loadPyodide({
    indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
  });
  pyodide.FS.mkdirTree('/kqube');
  resetWorkspaceFiles();
}

function resetWorkspaceFiles() {
  if (!pyodide) return;
  pyodide.FS.mkdirTree('/kqube');
  try {
    const entries = pyodide.FS.readdir('/kqube');
    for (const entry of entries) {
      if (entry === '.' || entry === '..') continue;
      if (!Object.prototype.hasOwnProperty.call(SAMPLE_FILES, entry)) {
        try { pyodide.FS.unlink('/kqube/' + entry); } catch (_) {}
      }
    }
  } catch (_) {}
  for (const [name, content] of Object.entries(SAMPLE_FILES)) {
    pyodide.FS.writeFile('/kqube/' + name, content);
  }
}

let importedHeavyModules = new Set();

async function ensurePackagesForCode(code) {
  const needsNp = /\bnumpy\b|\bnp\b/.test(code);
  const needsPd = /\bpandas\b|\bpd\b/.test(code);
  const needsMpl = /\bmatplotlib\b|\bplt\b/.test(code);

  const needed = [];
  if ((needsNp || needsPd) && !loadedPackages.has('numpy')) needed.push('numpy');
  if (needsPd && !loadedPackages.has('pandas')) needed.push('pandas');
  if (needsMpl && !loadedPackages.has('matplotlib')) needed.push('matplotlib');

  const warmImports = [];
  if ((needsNp || needsPd) && !importedHeavyModules.has('numpy')) warmImports.push('import numpy');
  if (needsPd && !importedHeavyModules.has('pandas')) warmImports.push('import pandas');
  if (needsMpl && !importedHeavyModules.has('matplotlib')) {
    warmImports.push("import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot");
  }

  if (needed.length > 0 || warmImports.length > 0) {
    postMessage({
      type: 'status',
      phase: 'loading_packages',
      packages: needed.length ? needed : ['warming libraries']
    });
    if (needed.length > 0) {
      await pyodide.loadPackage(needed);
      needed.forEach(p => loadedPackages.add(p));
    }
    if (warmImports.length > 0) {
      await pyodide.runPythonAsync(warmImports.join('\n'));
      if (needsNp || needsPd) importedHeavyModules.add('numpy');
      if (needsPd) importedHeavyModules.add('pandas');
      if (needsMpl) importedHeavyModules.add('matplotlib');
    }
  }
}

const RUNNER_PRELUDE = `
import sys, io, os, json, base64, traceback
os.chdir('/kqube')

# Sandbox network/subprocess call guards (preserve __spec__ for pandas/matplotlib imports)
def _kqube_blocked(*args, **kwargs):
    raise PermissionError("Network and subprocess access is disabled inside the KQube Python sandbox.")

try:
    import urllib.request as _ur
    _ur.urlopen = _kqube_blocked
    _ur.urlretrieve = _kqube_blocked
except Exception:
    pass
try:
    import http.client as _hc
    _hc.HTTPConnection = _kqube_blocked
    _hc.HTTPSConnection = _kqube_blocked
except Exception:
    pass
try:
    import socket as _sock
    _sock.socket = _kqube_blocked
    _sock.create_connection = _kqube_blocked
except Exception:
    pass
try:
    import subprocess as _sp
    _sp.Popen = _kqube_blocked
    _sp.run = _kqube_blocked
except Exception:
    pass

# Clean isolated namespace per execution
_SAFE_NS = {"__name__": "__main__"}
_out_buf = io.StringIO()
_err_buf = io.StringIO()
_orig_stdout, _orig_stderr = sys.stdout, sys.stderr
sys.stdout = _out_buf
sys.stderr = _err_buf

_chart_images = []
def _capture_plt_figures():
    if 'matplotlib.pyplot' in sys.modules:
        plt = sys.modules['matplotlib.pyplot']
        for num in list(plt.get_fignums()):
            fig = plt.figure(num)
            buf = io.BytesIO()
            fig.savefig(buf, format='png', bbox_inches='tight', dpi=110)
            buf.seek(0)
            _chart_images.append(base64.b64encode(buf.read()).decode('ascii'))
        plt.close('all')

# Setup non-interactive matplotlib backend if matplotlib is loaded
if 'matplotlib' in sys.modules or 'matplotlib.pyplot' in sys.modules:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as _plt
    def _kqube_show(*args, **kwargs):
        _capture_plt_figures()
    _plt.show = _kqube_show
`;

async function runPython(userCode, testCode = '', preloadPkgs = []) {
  const t0 = performance.now();
  await initEngine();
  resetWorkspaceFiles();
  const combinedSource = (userCode || '') + '\n' + (testCode || '');
  if (preloadPkgs && preloadPkgs.length) {
    const missing = preloadPkgs.filter(p => !loadedPackages.has(p));
    if (missing.length) {
      await pyodide.loadPackage(missing);
      missing.forEach(p => loadedPackages.add(p));
    }
  }
  await ensurePackagesForCode(combinedSource);

  const hasMpl = /\bmatplotlib\b|\bplt\b/.test(combinedSource);
  const mplHook = hasMpl
    ? "import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as _plt; _plt.close('all'); _plt.show = lambda *a, **k: _capture_plt_figures()\n"
    : "";

  pyodide.globals.set('__kqube_user_code', userCode || '');
  pyodide.globals.set('__kqube_test_code', testCode || '');

  const pyScript = RUNNER_PRELUDE + mplHook + `
_result_payload = {"ok": False, "stdout": "", "stderr": "", "images": [], "error": None, "errorType": None, "testPassed": False, "testResults": []}
try:
    _compiled = compile(__kqube_user_code, '<kqube_solution>', 'exec')
    exec(_compiled, _SAFE_NS, _SAFE_NS)
    _capture_plt_figures()
    _result_payload["ok"] = True
except Exception as _exc:
    _tb = traceback.format_exc()
    _result_payload["errorType"] = type(_exc).__name__
    _result_payload["error"] = str(_exc)
    _result_payload["stderr"] = _tb

try:
    if _result_payload["ok"] and __kqube_test_code.strip():
        _test_ns = dict(_SAFE_NS)
        _test_ns["__USER_STDOUT__"] = _out_buf.getvalue()
        _test_ns["__USER_CODE__"] = __kqube_user_code
        _test_ns["__RESULTS__"] = []
        def _check(name, cond, detail=""):
            _test_ns["__RESULTS__"].append({"name": str(name), "passed": bool(cond), "detail": str(detail)})
        _test_ns["check"] = _check
        try:
            exec(compile(__kqube_test_code, '<kqube_tests>', 'exec'), _test_ns, _test_ns)
            _res_list = _test_ns.get("__RESULTS__", [])
            _result_payload["testResults"] = _res_list
            _result_payload["testPassed"] = len(_res_list) > 0 and all(r["passed"] for r in _res_list)
        except AssertionError as _ae:
            _result_payload["testResults"].append({"name": "Validation Check", "passed": False, "detail": str(_ae) or "Assertion failed"})
            _result_payload["testPassed"] = False
        except Exception as _te:
            _result_payload["testResults"].append({"name": "Validation Error", "passed": False, "detail": f"{type(_te).__name__}: {_te}"})
            _result_payload["testPassed"] = False
finally:
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr
_result_payload["stdout"] = _out_buf.getvalue()
if not _result_payload["stderr"]:
    _result_payload["stderr"] = _err_buf.getvalue()
_result_payload["images"] = _chart_images
json.dumps(_result_payload)
`;

  postMessage({ type: 'status', phase: 'executing' });
  const rawJson = await pyodide.runPythonAsync(pyScript);
  const parsed = JSON.parse(rawJson);
  parsed.ms = (performance.now() - t0).toFixed(1);
  return parsed;
}

self.onmessage = async (e) => {
  const { id, action, code, testCode, preloadPkgs } = e.data || {};
  try {
    if (action === 'init') {
      await initEngine();
      postMessage({ id, type: 'ready' });
      return;
    }
    if (action === 'run') {
      const res = await runPython(code, testCode, preloadPkgs);
      postMessage({ id, type: 'result', data: res });
      return;
    }
  } catch (err) {
    postMessage({
      id,
      type: 'error',
      error: err?.message || String(err)
    });
  }
};
