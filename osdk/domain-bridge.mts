// Domain-direct bridge (AWAI-4489, codex:robotics-factory-warehouse-oac W1).
//
// osdk/runtime.mts calls the repo's real .cljk domain code through this module:
// it spawns the kbb SCI engine (kotoba-lang/org-babashka-nbb) on
// osdk/domain_bridge.cljk, writes one JSON request to stdin and reads one JSON
// verdict back. There is no TypeScript copy of any domain rule here.
//
// Engine resolution, fail-closed (no fallback to an unpinned `nbb` on PATH):
//   1. KBB_ENGINE            path to org-babashka-nbb/cli.js
//   2. KBB_HOME/../org-babashka-nbb/cli.js   (the awai-ci-clj24 image layout)
// The kotoba stdlib comes from KBB_HOME/lib via --classpath, and the engine runs
// with osdk/domain-bridge.nbb.edn (no :deps), so a bridge call never resolves or
// downloads anything (Green-Cross ADR-2608130100). The child gets a minimal
// environment (ADR-0093: no credentials are inherited).
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const osdkDir = import.meta.dirname;

/** Kotoba stdlib libraries the domain namespaces require, relative to KBB_HOME/lib. */
export const DOMAIN_KOTOBA_LIBS = ["kotoba.text", "kotoba.edn", "kotoba.error"] as const;

/** The .cljk namespaces each routed OSDK action is decided by. */
export const DOMAIN_ACTION_ROUTES = {
  "dispatch-transport-order": "kuramori.governor/check (:fleet/dispatch)",
  "initiate-putaway": "kuramori.governor/check (:putaway/commit)",
  "reassign-slotting": "kuramori.governor/check (:slotting/plan)",
  "record-governor-refusal": "kuramori.governor/check (refusal must be a real hold)",
  "transition-social-state": "kuramori.cells.social-post.state-machine/transition-to-drafted",
} as const;

export const BRIDGE_SCRIPT = join(osdkDir, "domain_bridge.cljk");
export const BRIDGE_CONFIG = join(osdkDir, "domain-bridge.nbb.edn");
const BRIDGE_TIMEOUT_MS = 60_000;

export type DomainDecision = "permit" | "escalate" | "deny";

export interface DomainVerdict {
  readonly domain: string;
  readonly decision: DomainDecision;
  readonly violations: ReadonlyArray<{ readonly rule: string; readonly detail?: string }>;
  readonly facts?: Record<string, unknown>;
}

export type DomainBridgeResult =
  | { readonly ok: true; readonly verdict: DomainVerdict; readonly verdictDigest: string }
  | { readonly ok: false; readonly reason: string };

export interface DomainEngine {
  readonly engine: string;
  readonly classpath: string;
}

export function resolveDomainEngine(env: NodeJS.ProcessEnv = process.env): DomainEngine | { readonly error: string } {
  const home = env.KBB_HOME ? resolve(env.KBB_HOME) : undefined;
  const engine = env.KBB_ENGINE ? resolve(env.KBB_ENGINE) : home ? join(dirname(home), "org-babashka-nbb", "cli.js") : undefined;
  if (!home || !engine) {
    return { error: "kbb engine unresolved: set KBB_HOME (awai-ci-clj24 sets /opt/kotoba-lang/kotoba) or KBB_ENGINE" };
  }
  if (!existsSync(engine)) return { error: `kbb engine not found at ${engine}` };
  const libs = DOMAIN_KOTOBA_LIBS.map((lib) => join(home, "lib", lib, "src"));
  const missing = libs.filter((p) => !existsSync(p));
  if (missing.length > 0) return { error: `kotoba stdlib missing under KBB_HOME: ${missing.join(", ")}` };
  return { engine, classpath: libs.join(":") };
}

export function isDomainRouted(actionApiName: string): boolean {
  return Object.hasOwn(DOMAIN_ACTION_ROUTES, actionApiName);
}

export function invokeDomain(
  actionApiName: string,
  request: unknown,
  env: NodeJS.ProcessEnv = process.env,
): DomainBridgeResult {
  if (!isDomainRouted(actionApiName)) {
    return { ok: false, reason: `No domain route for action ${actionApiName}` };
  }
  if (request === null || typeof request !== "object" || Array.isArray(request)) {
    return { ok: false, reason: "domainRequest must be a JSON object" };
  }
  const resolved = resolveDomainEngine(env);
  if ("error" in resolved) return { ok: false, reason: `Domain governor unavailable (fail-closed): ${resolved.error}` };

  const child = spawnSync(
    process.execPath,
    [resolved.engine, "--config", BRIDGE_CONFIG, "--classpath", resolved.classpath, BRIDGE_SCRIPT],
    {
      cwd: tmpdir(),
      input: JSON.stringify({ action: actionApiName, request, repoRoot: dirname(osdkDir) }),
      encoding: "utf8",
      timeout: BRIDGE_TIMEOUT_MS,
      maxBuffer: 4 * 1024 * 1024,
      env: { PATH: env.PATH ?? "", HOME: tmpdir(), XDG_CACHE_HOME: join(tmpdir(), ".cache") },
    },
  );
  if (child.error) return { ok: false, reason: `Domain governor failed to start: ${child.error.message}` };
  if (child.status !== 0) {
    return { ok: false, reason: `Domain governor exited ${child.status}: ${(child.stderr ?? "").trim().split("\n").slice(-3).join(" | ")}` };
  }
  const line = (child.stdout ?? "").trim().split("\n").pop() ?? "";
  let verdict: DomainVerdict;
  try {
    verdict = JSON.parse(line) as DomainVerdict;
  } catch {
    return { ok: false, reason: "Domain governor returned no JSON verdict" };
  }
  if (!["permit", "escalate", "deny"].includes(verdict?.decision) || !Array.isArray(verdict.violations)) {
    return { ok: false, reason: "Domain governor verdict is malformed" };
  }
  const verdictDigest = createHash("sha256").update(JSON.stringify(verdict)).digest("hex");
  return { ok: true, verdict, verdictDigest };
}
