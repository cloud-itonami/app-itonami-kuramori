import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reassignSlotting {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazmatZone: {
      displayName: 'HazmatZone';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSlottingAt: {
      displayName: 'LastSlottingAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    occupancyStatus: {
      displayName: 'OccupancyStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slotId: {
      displayName: 'SlotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    velocityClass: {
      displayName: 'VelocityClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Reassigns an inventory item to a new storage slot based on ABC velocity recalculation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatZone: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSlottingAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly occupancyStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly slotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityClass: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reassigns an inventory item to a new storage slot based on ABC velocity recalculation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reassignSlotting.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reassignSlotting.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reassigns an inventory item to a new storage slot based on ABC velocity recalculation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hazmatZone
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSlottingAt]
 * @param {ActionParam.PrimitiveType<"string">} [occupancyStatus]
 * @param {ActionParam.PrimitiveType<"string">} slotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} velocityClass
 */
export interface reassignSlotting extends ActionDefinition<reassignSlotting.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reassignSlotting';
    description: 'Reassigns an inventory item to a new storage slot based on ABC velocity recalculation.';
    displayName: 'Reassign Slotting';
    modifiedEntities: {
      StorageSlot: {
        created: true;
        modified: false;
      };
    };
    parameters: reassignSlotting.ParamsDefinition;
    rid: 'ri.action.reassign-slotting';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reassign-slotting';

    signatures: reassignSlotting.Signatures;
  };
  apiName: 'reassignSlotting';
  type: 'action';
  unsanitizedApiName: 'reassign-slotting';
  osdkMetadata: typeof $osdkMetadata;
}

export const reassignSlotting: reassignSlotting = {
  apiName: 'reassignSlotting',
  type: 'action',
  unsanitizedApiName: 'reassign-slotting',
  osdkMetadata: $osdkMetadata,
};
