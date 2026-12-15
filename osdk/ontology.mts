import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kuramori under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTransportUnit = defineObject({
  apiName: "TransportUnit",
  displayName: "Transport Unit (AGV/AMR)",
  pluralDisplayName: "Transport Unit (AGV/AMR)s",
  description: "A physical AGV or AMR robot on the warehouse floor, tracked by the governor for dispatch eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitId: str(),
    unitType: str(),
    batteryLevel: dbl(),
    hazmatCertified: bool(),
    lastDispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageSlot = defineObject({
  apiName: "StorageSlot",
  displayName: "Storage Slot",
  pluralDisplayName: "Storage Slots",
  description: "A physical location in the racking system, assigned an ABC velocity class for slotting decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slotId: str(),
    velocityClass: str(),
    hazmatZone: bool(),
    occupancyStatus: str(),
    lastSlottingAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A stock-keeping unit tracked in the warehouse, with velocity and hazmat attributes driving slotting and putaway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    velocityScore: dbl(),
    hazmatClass: str(),
    quantityOnHand: int(),
    lastPickAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchOrder = defineObject({
  apiName: "DispatchOrder",
  displayName: "Dispatch Order",
  pluralDisplayName: "Dispatch Orders",
  description: "A makespan-balanced dispatch assignment linking a transport unit to a task (putaway, pick, or replenish).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderId: str(),
    taskType: str(),
    estimatedMakespanMs: int(),
    governorApproved: bool(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable record of the independent Governor's approval or refusal for a proposed operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    outcome: str(),
    refusalReason: str(),
    decidedAt: ts(),
    advisorConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media post managed through the kuramori social state machine, tracked for lifecycle transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postId: str(),
    currentState: str(),
    scheduledAt: ts(),
    publishedAt: ts(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedTransportUnit = defineLink({
  apiName: "assignedTransportUnit",
  one: {
    object: objDispatchOrder,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransportUnit,
    metadata: {
      apiName: "assignedDispatchOrders",
      displayName: "assignedDispatchOrders",
      pluralDisplayName: "assignedDispatchOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoredInSlot = defineLink({
  apiName: "storedInSlot",
  one: {
    object: objInventoryItem,
    metadata: {
      apiName: "inventoryItems",
      displayName: "inventoryItems",
      pluralDisplayName: "inventoryItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageSlot,
    metadata: {
      apiName: "storageSlot",
      displayName: "storageSlot",
      pluralDisplayName: "storageSlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedDecision = defineLink({
  apiName: "governedDecision",
  one: {
    object: objDispatchOrder,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingDispatchOrder",
      displayName: "governingDispatchOrder",
      pluralDisplayName: "governingDispatchOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSlottingAssignment = defineLink({
  apiName: "slottingAssignment",
  one: {
    object: objInventoryItem,
    metadata: {
      apiName: "slottingAssignments",
      displayName: "slottingAssignments",
      pluralDisplayName: "slottingAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageSlot,
    metadata: {
      apiName: "slottedInventoryItem",
      displayName: "slottedInventoryItem",
      pluralDisplayName: "slottedInventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazmatTransportLink = defineLink({
  apiName: "hazmatTransportLink",
  one: {
    object: objTransportUnit,
    metadata: {
      apiName: "hazmatItems",
      displayName: "hazmatItems",
      pluralDisplayName: "hazmatItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "hazmatTransportUnit",
      displayName: "hazmatTransportUnit",
      pluralDisplayName: "hazmatTransportUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchTransportOrder = defineCreateObjectAction({
  objectType: objDispatchOrder,
  apiName: "dispatch-transport-order",
  displayName: "Dispatch Transport Order",
  description: "Creates a new dispatch order for a transport unit, subject to governor approval and segment-conflict checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    taskType: reqStr(),
    estimatedMakespanMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReassignSlotting = defineCreateObjectAction({
  objectType: objStorageSlot,
  apiName: "reassign-slotting",
  displayName: "Reassign Slotting",
  description: "Reassigns an inventory item to a new storage slot based on ABC velocity recalculation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slotId: reqStr(),
    velocityClass: reqStr(),
    hazmatZone: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorRefusal = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-refusal",
  displayName: "Record Governor Refusal",
  description: "Logs a governor refusal event with the reason code and advisor confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    outcome: reqStr(),
    refusalReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePutaway = defineCreateObjectAction({
  objectType: objInventoryItem,
  apiName: "initiate-putaway",
  displayName: "Initiate Putaway",
  description: "Triggers a putaway operation for an inventory item, enforcing hazmat segregation rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    velocityScore: reqDbl(),
    hazmatClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialState = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "transition-social-state",
  displayName: "Transition Social Post State",
  description: "Advances a social post through its state machine (draft → scheduled → published → archived).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postId: reqStr(),
    currentState: reqStr(),
    scheduledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
