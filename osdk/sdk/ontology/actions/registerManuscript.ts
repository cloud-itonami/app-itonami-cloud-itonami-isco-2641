import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerManuscript {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blobRef: {
      displayName: 'BlobRef';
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
    genre: {
      displayName: 'Genre';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    title: {
      displayName: 'Title';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Registers a new manuscript with its title, genre, word count, and blob reference.
   */
  export interface Params {
    readonly blobRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genre: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new manuscript with its title, genre, word count, and blob reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerManuscript.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerManuscript.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new manuscript with its title, genre, word count, and blob reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blobRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} genre
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wordCount
 */
export interface registerManuscript extends ActionDefinition<registerManuscript.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerManuscript';
    description: 'Registers a new manuscript with its title, genre, word count, and blob reference.';
    displayName: 'Register Manuscript';
    modifiedEntities: {
      Manuscript: {
        created: true;
        modified: false;
      };
    };
    parameters: registerManuscript.ParamsDefinition;
    rid: 'ri.action.register-manuscript';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-manuscript';

    signatures: registerManuscript.Signatures;
  };
  apiName: 'registerManuscript';
  type: 'action';
  unsanitizedApiName: 'register-manuscript';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerManuscript: registerManuscript = {
  apiName: 'registerManuscript',
  type: 'action',
  unsanitizedApiName: 'register-manuscript',
  osdkMetadata: $osdkMetadata,
};
