import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendTelemetryLog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellName: {
      displayName: 'CellName';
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
    isAnomaly: {
      displayName: 'IsAnomaly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedTimestamp: {
      displayName: 'LoggedTimestamp';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sensorId: {
      displayName: 'SensorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stateValue: {
      displayName: 'StateValue';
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
    velocityMps: {
      displayName: 'VelocityMps';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Appends a new telemetry log entry from a Kotoba cell state-machine transition.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomaly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sensorId: ActionParam.PrimitiveType<'string'>;

    readonly stateValue: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly velocityMps?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new telemetry log entry from a Kotoba cell state-machine transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendTelemetryLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendTelemetryLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new telemetry log entry from a Kotoba cell state-machine transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cellName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomaly]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sensorId
 * @param {ActionParam.PrimitiveType<"string">} stateValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [velocityMps]
 */
export interface appendTelemetryLog extends ActionDefinition<appendTelemetryLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendTelemetryLog';
    description: 'Appends a new telemetry log entry from a Kotoba cell state-machine transition.';
    displayName: 'Append Telemetry Log';
    modifiedEntities: {
      TelemetryLog: {
        created: true;
        modified: false;
      };
    };
    parameters: appendTelemetryLog.ParamsDefinition;
    rid: 'ri.action.append-telemetry-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-telemetry-log';

    signatures: appendTelemetryLog.Signatures;
  };
  apiName: 'appendTelemetryLog';
  type: 'action';
  unsanitizedApiName: 'append-telemetry-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendTelemetryLog: appendTelemetryLog = {
  apiName: 'appendTelemetryLog',
  type: 'action',
  unsanitizedApiName: 'append-telemetry-log',
  osdkMetadata: $osdkMetadata,
};
