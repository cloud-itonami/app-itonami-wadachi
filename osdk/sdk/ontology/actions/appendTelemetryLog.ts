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
    isAnomalous: {
      displayName: 'IsAnomalous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    missionId: {
      displayName: 'MissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorReading: {
      displayName: 'SensorReading';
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
  };

  /**
   * Append a new telemetry entry to the mission log, capturing sensor data and cell-level state transitions.
   */
  export interface Params {
    readonly cellName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomalous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly missionId: ActionParam.PrimitiveType<'string'>;

    readonly sensorReading: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new telemetry entry to the mission log, capturing sensor data and cell-level state transitions.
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
 * Append a new telemetry entry to the mission log, capturing sensor data and cell-level state transitions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomalous]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} missionId
 * @param {ActionParam.PrimitiveType<"string">} sensorReading
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendTelemetryLog extends ActionDefinition<appendTelemetryLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendTelemetryLog';
    description: 'Append a new telemetry entry to the mission log, capturing sensor data and cell-level state transitions.';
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
