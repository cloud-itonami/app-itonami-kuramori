import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePutaway {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    hazmatFlag: {
      displayName: 'HazmatFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCountedAt: {
      displayName: 'LastCountedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sku: {
      displayName: 'Sku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitWeightKg: {
      displayName: 'UnitWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Assigns an inventory item to a hazmat-aware storage slot and triggers AGV/AMR transport.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCountedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sku: ActionParam.PrimitiveType<'string'>;

    readonly unitWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityClass: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns an inventory item to a hazmat-aware storage slot and triggers AGV/AMR transport.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePutaway.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePutaway.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns an inventory item to a hazmat-aware storage slot and triggers AGV/AMR transport.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazmatFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCountedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sku
 * @param {ActionParam.PrimitiveType<"double">} [unitWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} velocityClass
 */
export interface initiatePutaway extends ActionDefinition<initiatePutaway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePutaway';
    description: 'Assigns an inventory item to a hazmat-aware storage slot and triggers AGV/AMR transport.';
    displayName: 'Initiate Putaway';
    modifiedEntities: {
      InventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePutaway.ParamsDefinition;
    rid: 'ri.action.initiate-putaway';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-putaway';

    signatures: initiatePutaway.Signatures;
  };
  apiName: 'initiatePutaway';
  type: 'action';
  unsanitizedApiName: 'initiate-putaway';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePutaway: initiatePutaway = {
  apiName: 'initiatePutaway',
  type: 'action',
  unsanitizedApiName: 'initiate-putaway',
  osdkMetadata: $osdkMetadata,
};
