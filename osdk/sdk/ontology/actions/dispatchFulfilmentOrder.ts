import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFulfilmentOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bindingType: {
      displayName: 'BindingType';
      multiplicity: false;
      nullable: false;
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
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    robotAssigned: {
      displayName: 'RobotAssigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shippingStatus: {
      displayName: 'ShippingStatus';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Assigns a fulfilment robot to a pending order and initiates physical print-and-ship.
   */
  export interface Params {
    readonly bindingType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly robotAssigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shippingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a fulfilment robot to a pending order and initiates physical print-and-ship.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFulfilmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFulfilmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a fulfilment robot to a pending order and initiates physical print-and-ship.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bindingType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"boolean">} [robotAssigned]
 * @param {ActionParam.PrimitiveType<"string">} [shippingStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFulfilmentOrder extends ActionDefinition<dispatchFulfilmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFulfilmentOrder';
    description: 'Assigns a fulfilment robot to a pending order and initiates physical print-and-ship.';
    displayName: 'Dispatch Fulfilment Order';
    modifiedEntities: {
      FulfilmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFulfilmentOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-fulfilment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-fulfilment-order';

    signatures: dispatchFulfilmentOrder.Signatures;
  };
  apiName: 'dispatchFulfilmentOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-fulfilment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFulfilmentOrder: dispatchFulfilmentOrder = {
  apiName: 'dispatchFulfilmentOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-fulfilment-order',
  osdkMetadata: $osdkMetadata,
};
