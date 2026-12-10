import {
  loadSculta,
  type ScultaEngine,
  type ScultaExportFormat,
  type ScultaInvariants,
  type ScultaObservation,
  type ScultaSession,
  type ScultaView,
  type SessionEvalOptions,
} from 'sculta-3d/edge';

export type {
  ScultaEngine,
  ScultaExportFormat,
  ScultaInvariants,
  ScultaObservation,
  ScultaSession,
  ScultaView,
  SessionEvalOptions,
};

let enginePromise: Promise<ScultaEngine> | null = null;

/**
 * Loads and caches the local SCULTA WebAssembly engine from `/sculta.wasm`.
 * Works completely offline/locally with zero external AI API keys.
 */
export async function getScultaEngine(wasmUrl = '/sculta.wasm'): Promise<ScultaEngine> {
  if (!enginePromise) {
    enginePromise = loadSculta(fetch(wasmUrl)).catch((err) => {
      enginePromise = null;
      throw err;
    });
  }
  return enginePromise;
}

/**
 * Runs a scoped modeling callback with an isolated `ScultaSession`,
 * guaranteeing `session.free()` is always called to release WASM heap memory.
 */
export async function withScultaSession<T>(
  fn: (session: ScultaSession) => T | Promise<T>,
  wasmUrl = '/sculta.wasm'
): Promise<T> {
  const engine = await getScultaEngine(wasmUrl);
  const session = engine.createSession();
  try {
    return await fn(session);
  } finally {
    session.free();
  }
}

/**
 * Evaluates a Sculta-Pipe script in strict mode (auto-rolling back any non-manifold result)
 * and optionally exports binary bytes or scene outputs in the same session.
 */
export async function evaluateAndExportSculta(
  code: string,
  options: {
    format?: ScultaExportFormat;
    scene?: boolean;
    size?: number;
    view?: ScultaView;
    evalOptions?: SessionEvalOptions;
    wasmUrl?: string;
  } = {}
): Promise<{
  observation: ScultaObservation;
  bytes?: Uint8Array;
}> {
  const {
    format,
    scene = false,
    size = 512,
    view = 'quad',
    evalOptions = { strict: true },
    wasmUrl = '/sculta.wasm',
  } = options;

  return withScultaSession((session) => {
    const observation = session.eval(code, { strict: true, ...evalOptions });
    if (!format) {
      return { observation };
    }

    const bytes = scene
      ? session.exportSceneBytes(format)
      : session.exportBytes(format, { size, view });

    return { observation, bytes };
  }, wasmUrl);
}
