// Domain-direct runtime tests (AWAI-4489 W1): every routed OSDK action is decided by the
// repo's real .cljk domain code. Positive cases must be admitted, injected faults must be
// refused by the domain governor itself, and every bridge failure must refuse fail-closed.
// Needs the kbb engine: KBB_HOME (set by the awai-ci-clj24 image) or KBB_ENGINE.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACTION_BINDINGS, type ActionApiName } from "./constants.mts";
import { DOMAIN_ACTION_ROUTES, invokeDomain, resolveDomainEngine } from "./domain-bridge.mts";
import { DOMAIN_DENY_CASES, DOMAIN_ESCALATE_CASES, DOMAIN_PERMIT_CASES } from "./domain-fixtures.mts";
import { createDomainOsdkRuntime } from "./runtime.mts";

const routed = Object.keys(DOMAIN_ACTION_ROUTES) as ActionApiName[];

function params(action: ActionApiName, id: string, domainRequest: unknown): Record<string, unknown> {
  return { [ACTION_BINDINGS[action].primaryKey]: id, egressPermitted: false, domainRequest };
}

describe("domain-direct OSDK runtime", () => {
  it("resolves the pinned kbb engine (the CI image provides KBB_HOME)", () => {
    const engine = resolveDomainEngine();
    assert.ok(!("error" in engine), "error" in engine ? engine.error : "");
  });

  it("covers every routed action with a permit case and a governor deny case", () => {
    for (const action of routed) {
      assert.ok(DOMAIN_PERMIT_CASES[action], `permit case for ${action}`);
      assert.ok((DOMAIN_DENY_CASES[action] ?? []).length > 0, `deny case for ${action}`);
    }
  });

  for (const action of routed) {
    it(`${action}: the real domain code admits the clean request (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE)`, () => {
      const runtime = createDomainOsdkRuntime();
      const p = params(action, `${action}-ok`, DOMAIN_PERMIT_CASES[action]);
      const dry = runtime.executeAction(action, "VALIDATE_ONLY", p);
      assert.equal(dry.ok, true, dry.reason);
      assert.notEqual(dry.receipt?.domainGovernor?.decision, "deny");
      assert.match(dry.receipt?.domainGovernor?.verdictDigest ?? "", /^[0-9a-f]{64}$/);
      assert.equal(runtime.listObjects(ACTION_BINDINGS[action].objectType).length, 0);
      const exec = runtime.executeAction(action, "VALIDATE_AND_EXECUTE", p);
      assert.equal(exec.ok, true, exec.reason);
      assert.equal(exec.record?.egressPermitted, false);
      assert.deepEqual(exec.record?.domainGovernor, exec.receipt?.domainGovernor);
    });

    for (const [i, deny] of (DOMAIN_DENY_CASES[action] ?? []).entries()) {
      it(`${action}: the real domain code refuses ${deny.rule} in both modes`, () => {
        const runtime = createDomainOsdkRuntime();
        for (const mode of ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const) {
          const res = runtime.executeAction(action, mode, params(action, `${action}-deny-${i}`, deny.request));
          assert.equal(res.ok, false);
          assert.match(res.reason ?? "", /Domain governor refused/);
          assert.ok((res.reason ?? "").includes(deny.rule), `${res.reason} should name ${deny.rule}`);
        }
        assert.equal(runtime.listObjects(ACTION_BINDINGS[action].objectType).length, 0);
      });
    }
  }

  for (const [action, request] of Object.entries(DOMAIN_ESCALATE_CASES) as Array<[ActionApiName, unknown]>) {
    it(`${action}: a governor escalation is recorded for human review, never as a clean admit`, () => {
      const runtime = createDomainOsdkRuntime();
      const exec = runtime.executeAction(action, "VALIDATE_AND_EXECUTE", params(action, `${action}-esc`, request));
      assert.equal(exec.ok, true, exec.reason);
      assert.equal(exec.receipt?.domainGovernor?.decision, "escalate");
      assert.equal(exec.record?.governanceStatus, "escalated-human-review");
    });
  }

  it("refuses a routed action without domainRequest, with malformed JSON, or with a nested secret", () => {
    const runtime = createDomainOsdkRuntime();
    const action = routed[0]!;
    assert.equal(runtime.executeAction(action, "VALIDATE_ONLY", params(action, "no-req", undefined)).ok, false);
    assert.equal(runtime.executeAction(action, "VALIDATE_ONLY", params(action, "bad-json", "{not json")).ok, false);
    const leak = runtime.executeAction(action, "VALIDATE_ONLY", params(action, "leak", {
      ...(DOMAIN_PERMIT_CASES[action] as Record<string, unknown>),
      note: ["ghp", "syntheticTest00000000000000000"].join("_"),
    }));
    assert.equal(leak.ok, false);
    assert.match(leak.reason ?? "", /Credential Cards/);
  });

  it("refuses fail-closed when the kbb engine is unavailable", () => {
    const action = routed[0]!;
    const res = invokeDomain(action, DOMAIN_PERMIT_CASES[action], { PATH: process.env.PATH });
    assert.equal(res.ok, false);
    assert.match(res.ok ? "" : res.reason, /fail-closed/);
    const missing = invokeDomain(action, DOMAIN_PERMIT_CASES[action], { PATH: process.env.PATH, KBB_HOME: "/nonexistent/kotoba" });
    assert.equal(missing.ok, false);
  });

  it("refuses an action that has no domain route through the bridge", () => {
    const res = invokeDomain("not-a-routed-action", {});
    assert.equal(res.ok, false);
  });
});
