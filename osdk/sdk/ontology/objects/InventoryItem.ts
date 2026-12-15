import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StorageSlot } from './StorageSlot.js';
import type { TransportUnit } from './TransportUnit.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace InventoryItem {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazmatClass'
    | 'lastPickAt'
    | 'quantityOnHand'
    | 'skuCode'
    | 'updatedAt'
    | 'validationDigest'
    | 'velocityScore';

  export interface Links {
    readonly hazmatTransportUnit: $SingleLinkAccessor<TransportUnit>;
    readonly inventoryItems: StorageSlot.ObjectSet;
    readonly slottingAssignments: StorageSlot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HazmatClass'
     */
    readonly hazmatClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPickAt'
     */
    readonly lastPickAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityOnHand'
     */
    readonly quantityOnHand: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkuCode'
     */
    readonly skuCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VelocityScore'
     */
    readonly velocityScore: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InventoryItem, InventoryItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InventoryItem.Props = keyof InventoryItem.Props,
  > = $Osdk.Instance<InventoryItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InventoryItem.Props = keyof InventoryItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InventoryItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InventoryItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InventoryItem.ObjectSet;
    props: InventoryItem.Props;
    linksType: InventoryItem.Links;
    strictProps: InventoryItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InventoryItem';
    description: 'A stock-keeping unit tracked in the warehouse, with velocity and hazmat attributes driving slotting and putaway.';
    displayName: 'Inventory Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hazmatTransportUnit: $ObjectMetadata.Link<TransportUnit, false>;
      inventoryItems: $ObjectMetadata.Link<StorageSlot, true>;
      slottingAssignments: $ObjectMetadata.Link<StorageSlot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazmatClass'
       */
      hazmatClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPickAt'
       */
      lastPickAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityOnHand'
       */
      quantityOnHand: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkuCode'
       */
      skuCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VelocityScore'
       */
      velocityScore: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.InventoryItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InventoryItem = {
  type: 'object',
  apiName: 'InventoryItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InventoryItem',
  },
} satisfies InventoryItem & { internalDoNotUseMetadata: { rid: string } } as InventoryItem;
