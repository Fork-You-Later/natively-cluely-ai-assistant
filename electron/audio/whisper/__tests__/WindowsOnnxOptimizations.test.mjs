import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(__dirname, '../../../..');
const dist = path.resolve(repo, 'dist-electron/electron');

const ic = await import(pathToFileURL(path.join(dist, 'audio/whisper/inferenceConfig.js')).href);
const otc = await import(pathToFileURL(path.join(dist, 'utils/onnxThreadConfig.js')).href);
const hd = await import(pathToFileURL(path.join(dist, 'audio/whisper/hardwareDetect.js')).href);

function withEnv(vars, fn) {
  const saved = {};
  for (const [k, v] of Object.entries(vars)) {
    saved[k] = process.env[k];
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  try {
    return fn();
  } finally {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test('resolveInferenceConfig enables DirectML on win32 and respects NATIVELY_ONNX_DISABLE_DML', () => {
  if (process.platform !== 'win32') return;
  withEnv({ NATIVELY_ONNX_DISABLE_DML: undefined }, () => {
    const cfg = ic.resolveInferenceConfig();
    assert.deepEqual(cfg.executionProviders, ['dml', 'cpu']);
  });
  withEnv({ NATIVELY_ONNX_DISABLE_DML: '1' }, () => {
    const cfg = ic.resolveInferenceConfig();
    assert.deepEqual(cfg.executionProviders, ['cpu']);
  });
});

test('transducer execution providers default to CPU and allow DirectML opt-in', () => {
  withEnv({ NATIVELY_ONNX_ENABLE_DML_TRANSDUCERS: undefined }, () => {
    assert.deepEqual(ic.resolveNemotronExecutionProviders(['dml', 'cpu']), ['cpu']);
    assert.deepEqual(ic.resolveParakeetExecutionProviders(['dml', 'cpu']), ['cpu']);
  });
  withEnv({ NATIVELY_ONNX_ENABLE_DML_TRANSDUCERS: '1' }, () => {
    assert.deepEqual(ic.resolveNemotronExecutionProviders(['dml', 'cpu']), ['dml', 'cpu']);
    assert.deepEqual(ic.resolveParakeetExecutionProviders(['dml', 'cpu']), ['dml', 'cpu']);
    assert.deepEqual(ic.resolveNemotronExecutionProviders(['cpu']), ['cpu']);
  });
});

test('getBoundedOnnxSessionOptions enables CPU memory arena by default on win32 and honors env override', () => {
  withEnv({ NATIVELY_ONNX_ENABLE_CPU_MEM_ARENA: undefined, NATIVELY_ONNX_ENABLE_MEM_PATTERN: undefined }, () => {
    const opts = otc.getBoundedOnnxSessionOptions('whisper-encode');
    assert.equal(opts.executionMode, 'sequential');
    assert.equal(opts.enableMemPattern, false);
    assert.equal(opts.enableCpuMemArena, process.platform === 'win32');
  });
  withEnv({ NATIVELY_ONNX_ENABLE_CPU_MEM_ARENA: '0' }, () => {
    const opts = otc.getBoundedOnnxSessionOptions('default');
    assert.equal(opts.enableCpuMemArena, false);
  });
});

test('whisperWorker wires ordered GPU fallback ladder (CUDA/DirectML -> CPU) with GPU-safe options', () => {
  const src = fs.readFileSync(path.join(repo, 'electron/audio/whisper/whisperWorker.ts'), 'utf8');
  assert.match(src, /listSupportedBackends/);
  assert.match(src, /NATIVELY_ONNX_DISABLE_DML/);
  assert.match(src, /enableMemPattern:\s*false/);
  assert.match(src, /enableCpuMemArena:\s*false/);
  assert.match(src, /candidateDevices/);
  assert.match(src, /createAsrPipeline\(device\)/);
  assert.match(src, /falling back to/);
});

test('getSupportedOnnxBackends reports cpu and dml on Windows without throwing', () => {
  const backends = ic.getSupportedOnnxBackends();
  assert.ok(Array.isArray(backends) && backends.includes('cpu'));
  if (process.platform === 'win32') {
    assert.ok(backends.includes('dml'));
  }
});

test('Settings, IPC, preload, preloader invalidation, and UI wire Hardware Acceleration controls', () => {
  const sm = fs.readFileSync(path.join(repo, 'electron/services/SettingsManager.ts'), 'utf8');
  const ipc = fs.readFileSync(path.join(repo, 'electron/ipcHandlers.ts'), 'utf8');
  const preload = fs.readFileSync(path.join(repo, 'electron/preload.ts'), 'utf8');
  const preloader = fs.readFileSync(path.join(repo, 'electron/audio/whisper/modelPreloader.ts'), 'utf8');
  const panel = fs.readFileSync(path.join(repo, 'src/components/LocalWhisperModelPanel.tsx'), 'utf8');

  assert.match(sm, /localWhisperAcceleration\?:/);
  assert.match(sm, /localWhisperDmlTransducers\?:/);
  assert.match(ipc, /local-whisper-get-acceleration/);
  assert.match(ipc, /local-whisper-set-acceleration/);
  assert.match(ipc, /invalidateWarmWorker/);
  assert.match(preload, /localWhisperGetAcceleration/);
  assert.match(preload, /localWhisperSetAcceleration/);
  assert.match(preloader, /invalidateWarmWorker\(\): void/);
  assert.match(panel, /Hardware Acceleration/);
  assert.match(panel, /Execution Backend/);
  assert.match(panel, /Use GPU for Parakeet & Nemotron/);
});

test('hardwareDetect describes DirectML with CPU fallback on win32', () => {
  if (process.platform !== 'win32') return;
  const info = hd.detectHardware();
  assert.match(info.recommendation, /DirectML/);
  assert.match(info.recommendation, /CPU fallback/);
});

test('Nemotron and Parakeet engines enforce GPU-safe session options when dml or cuda is enabled', () => {
  const nem = fs.readFileSync(path.join(repo, 'electron/audio/whisper/nemotron/nemotronEngine.ts'), 'utf8');
  const par = fs.readFileSync(path.join(repo, 'electron/audio/whisper/parakeet/parakeetTdtEngine.ts'), 'utf8');
  for (const src of [nem, par]) {
    assert.match(src, /usesGpu\s*=\s*executionProviders\.some/);
    assert.match(src, /enableMemPattern:\s*false/);
    assert.match(src, /enableCpuMemArena:\s*false/);
  }
});
