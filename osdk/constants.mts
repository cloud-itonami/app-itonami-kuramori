export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kuramori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kuramori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kuramoriwarehouserobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuramori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kuramori Warehouse Intralogistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for AGV/AMR warehouse intralogistics — fleet dispatch, slotting, putaway/picking, and hazmat segregation under an independent Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kuramori-warehouse-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TransportUnit": "entityId",
  "StorageSlot": "entityId",
  "InventoryItem": "entityId",
  "DispatchOrder": "entityId",
  "GovernorDecision": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-transport-order": {
    "objectType": "DispatchOrder",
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
  "initiate-putaway": {
    "objectType": "InventoryItem",
    "primaryKey": "entityId"
  },
  "transition-social-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
