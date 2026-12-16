import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitSafetyAlert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alertCategory: {
      displayName: 'AlertCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    alertSeverity: {
      displayName: 'AlertSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    emittedTimestamp: {
      displayName: 'EmittedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obstacleDistanceMeters: {
      displayName: 'ObstacleDistanceMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Emits a safety alert from the safety-monitoring cell when obstacle distance or system state crosses a threshold.
   */
  export interface Params {
    readonly alertCategory: ActionParam.PrimitiveType<'string'>;

    readonly alertSeverity: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obstacleDistanceMeters: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a safety alert from the safety-monitoring cell when obstacle distance or system state crosses a threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitSafetyAlert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitSafetyAlert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a safety alert from the safety-monitoring cell when obstacle distance or system state crosses a threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alertCategory
 * @param {ActionParam.PrimitiveType<"string">} alertSeverity
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"double">} obstacleDistanceMeters
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitSafetyAlert extends ActionDefinition<emitSafetyAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitSafetyAlert';
    description: 'Emits a safety alert from the safety-monitoring cell when obstacle distance or system state crosses a threshold.';
    displayName: 'Emit Safety Alert';
    modifiedEntities: {
      SafetyAlert: {
        created: true;
        modified: false;
      };
    };
    parameters: emitSafetyAlert.ParamsDefinition;
    rid: 'ri.action.emit-safety-alert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-safety-alert';

    signatures: emitSafetyAlert.Signatures;
  };
  apiName: 'emitSafetyAlert';
  type: 'action';
  unsanitizedApiName: 'emit-safety-alert';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitSafetyAlert: emitSafetyAlert = {
  apiName: 'emitSafetyAlert',
  type: 'action',
  unsanitizedApiName: 'emit-safety-alert',
  osdkMetadata: $osdkMetadata,
};
