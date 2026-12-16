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
