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
    alertSeverity: {
      displayName: 'AlertSeverity';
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
    emittedAt: {
      displayName: 'EmittedAt';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    obstacleDistanceMeters: {
      displayName: 'ObstacleDistanceMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    triggeredByCell: {
      displayName: 'TriggeredByCell';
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
   * Raise a safety alert when obstacle-avoidance or ODD boundary thresholds are breached during mobility operations.
   */
  export interface Params {
    readonly alertSeverity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly obstacleDistanceMeters: ActionParam.PrimitiveType<'double'>;

    readonly triggeredByCell?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a safety alert when obstacle-avoidance or ODD boundary thresholds are breached during mobility operations.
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
 * Raise a safety alert when obstacle-avoidance or ODD boundary thresholds are breached during mobility operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alertSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"double">} obstacleDistanceMeters
 * @param {ActionParam.PrimitiveType<"string">} [triggeredByCell]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitSafetyAlert extends ActionDefinition<emitSafetyAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitSafetyAlert';
    description: 'Raise a safety alert when obstacle-avoidance or ODD boundary thresholds are breached during mobility operations.';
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
