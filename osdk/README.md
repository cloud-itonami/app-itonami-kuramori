<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kuramori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kuramori-v1`
- **Display Name**: Kuramori Warehouse Floor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kuramoriWarehouseFloorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kuramoriWarehouseFloorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DispatchOrder` (PK: `entityId`) — A makespan-balanced transport order issued by the advisor and admitted or refused by the Governor.
- `InventoryItem` (PK: `entityId`) — A stock-keeping unit tracked on the warehouse floor with ABC velocity classification.
- `StorageSlot` (PK: `entityId`) — A physical location in the racking system assigned by the slotting engine.
- `TransportUnit` (PK: `entityId`) — An AGV or AMR robot in the fleet responsible for moving goods between zones.
- `GovernorDecision` (PK: `entityId`) — An immutable record of the Governor's admission or refusal of an advisor-proposed action.
- `SocialPost` (PK: `entityId`) — A state-machine-governed social media artifact emitted by the warehouse floor for external communication.

## Domain-direct runtime (AWAI-4489)

`runtime.mts` no longer admits governed actions on its own. Every action listed in
`domain-bridge.mts` (`DOMAIN_ACTION_ROUTES`) carries a `domainRequest` and is decided, in both
`VALIDATE_ONLY` and `VALIDATE_AND_EXECUTE`, by this repo's real `.cljk` domain code and governor:
`domain-bridge.mts` runs `domain_bridge.cljk` on the kbb SCI engine (`KBB_HOME`, set by the
`awai-ci-clj24` image) with `domain-bridge.nbb.edn` (no `:deps`, so nothing is downloaded) and a
minimal child environment. A `deny` verdict, a missing `domainRequest`, or an unavailable engine
refuses fail-closed; an `escalate` verdict is recorded as `escalated-human-review`. Receipts carry
the verdict's domain, decision and sha256 digest. `domain-bridge.test.mts` asserts a permit case and
governor refusals for every routed action (`domain-fixtures.mts`).

Local run: `KBB_HOME=<kotoba-lang/kotoba checkout> pnpm run check` (the engine is resolved at
`$KBB_HOME/../org-babashka-nbb/cli.js`, or set `KBB_ENGINE`).
