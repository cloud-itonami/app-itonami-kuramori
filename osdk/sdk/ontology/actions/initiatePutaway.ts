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
    hazmatClass: {
      displayName: 'HazmatClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPickAt: {
      displayName: 'LastPickAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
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
    velocityScore: {
      displayName: 'VelocityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Triggers a putaway operation for an inventory item, enforcing hazmat segregation rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatClass: ActionParam.PrimitiveType<'string'>;

    readonly lastPickAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand?: ActionParam.PrimitiveType<'integer'> | null;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a putaway operation for an inventory item, enforcing hazmat segregation rules.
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
 * Triggers a putaway operation for an inventory item, enforcing hazmat segregation rules.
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
 * @param {ActionParam.PrimitiveType<"string">} hazmatClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPickAt]
 * @param {ActionParam.PrimitiveType<"integer">} [quantityOnHand]
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} velocityScore
 */
export interface initiatePutaway extends ActionDefinition<initiatePutaway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePutaway';
    description: 'Triggers a putaway operation for an inventory item, enforcing hazmat segregation rules.';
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
