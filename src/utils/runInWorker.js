// Lightweight runner: executes user JS code inside a Web Worker sandbox.
// Returns { success, output, error, runtimeMs }
export default function runInWorker(userCode, inputText = '') {
  return new Promise((resolve) => {
    if (typeof userCode !== 'string') {
      resolve({ success: false, error: 'Invalid code: expected a string.' });
      return;
    }

    const normalizedCode = sanitizeUserCode(userCode);
    if (!normalizedCode.trim()) {
      resolve({ success: false, error: 'Invalid code: code is empty.' });
      return;
    }

    const workerSrc = [
      'self.onmessage = function(e) {',
      '  const { code, input } = e.data;',
      '  const logs = [];',
      '  const sendResult = (res) => {',
      '    try { self.postMessage(res); } finally { self.close(); }',
      '  };',
      '  try {',
      '    // capture console.log',
      '    const origLog = console.log;',
      "    console.log = function(...args) { logs.push(args.map(a => String(a)).join(' ')); };",
      '',
      '    // Provide a simple stdin parsing helper',
      '    const __readInput = function() {',
      "      return input || '';",
      '    };',
      '',
      '    const start = Date.now();',
      '    // Wrap code without using nested template literals.',
      "    const wrapped = '(function(){\\n' + code + '\\n})();';",
      '    // eslint-disable-next-line no-eval',
      '    const result = eval(wrapped);',
      '    const runtime = Date.now() - start;',
      '    console.log = origLog;',
      "    sendResult({ success: true, output: logs.join('\\n'), returnValue: typeof result === 'undefined' ? null : result, runtimeMs: runtime });",
      '  } catch (err) {',
      '    try { console.log = origLog; } catch {}',
      "    sendResult({ success: false, error: err && err.message ? err.message : String(err) });",
      '  }',
      '};'
    ].join('\n');

    const blob = new Blob([workerSrc], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    let settled = false;

    const cleanup = () => {
      try { worker.terminate(); } catch {}
      try { URL.revokeObjectURL(url); } catch {}
    };

    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      cleanup();
      resolve(result);
    };

    const timeout = setTimeout(() => {
      finish({ success: false, error: 'Execution timed out' });
    }, 5000);

    worker.onmessage = (ev) => {
      finish(ev.data);
    };

    worker.onerror = (event) => {
      finish({
        success: false,
        error: event?.message || 'Worker execution failed.',
      });
    };

    worker.onmessageerror = () => {
      finish({
        success: false,
        error: 'Worker message could not be deserialized.',
      });
    };

    worker.postMessage({ code: normalizedCode, input: sanitizeInputText(inputText) });
  });
}

function sanitizeUserCode(code) {
  return String(code)
    .replace(/^\uFEFF/, '') // strip BOM
    .replace(/\0/g, '') // avoid null-byte surprises
    .replace(/\r\n?/g, '\n'); // normalize newlines
}

function sanitizeInputText(inputText) {
  if (inputText == null) return '';
  return String(inputText).replace(/\r\n?/g, '\n');
}
