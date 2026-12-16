export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kuramori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kuramori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kuramoriwarehousefloor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuramori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kuramori Warehouse Floor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for AGV/AMR intralogistics — slotting, putaway, picking, and dispatch under an independent Governor that can refuse advisor decisions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kuramoriWarehouseFloorToRepositoryAnchor",
    "fromObject": "DispatchOrder",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kuramoriWarehouseFloorToCanonicalParent",
    "fromObject": "DispatchOrder",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/kuramori-warehouse-floor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DispatchOrder": "entityId",
  "InventoryItem": "entityId",
  "StorageSlot": "entityId",
  "TransportUnit": "entityId",
  "GovernorDecision": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-putaway": {
    "objectType": "InventoryItem",
    "primaryKey": "entityId"
  },
  "reassign-slotting": {
    "objectType": "StorageSlot",
    "primaryKey": "entityId"
  },
  "record-governor-refusal": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "dispatch-transport-order": {
    "objectType": "DispatchOrder",
    "primaryKey": "entityId"
  },
  "transition-social-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
