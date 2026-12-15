import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createTrajectoryPlan {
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
    energyBudgetKwh: {
      displayName: 'EnergyBudgetKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    missionId: {
      displayName: 'MissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedRoute: {
      displayName: 'PlannedRoute';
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
   * Generate a new deterministic trajectory plan within ODD constraints and energy budget for a given mission.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyBudgetKwh: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly missionId: ActionParam.PrimitiveType<'string'>;

    readonly plannedRoute: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a new deterministic trajectory plan within ODD constraints and energy budget for a given mission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createTrajectoryPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createTrajectoryPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a new deterministic trajectory plan within ODD constraints and energy budget for a given mission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} energyBudgetKwh
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"string">} missionId
 * @param {ActionParam.PrimitiveType<"string">} plannedRoute
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createTrajectoryPlan extends ActionDefinition<createTrajectoryPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createTrajectoryPlan';
    description: 'Generate a new deterministic trajectory plan within ODD constraints and energy budget for a given mission.';
    displayName: 'Create Trajectory Plan';
    modifiedEntities: {
      TrajectoryPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: createTrajectoryPlan.ParamsDefinition;
    rid: 'ri.action.create-trajectory-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-trajectory-plan';

    signatures: createTrajectoryPlan.Signatures;
  };
  apiName: 'createTrajectoryPlan';
  type: 'action';
  unsanitizedApiName: 'create-trajectory-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const createTrajectoryPlan: createTrajectoryPlan = {
  apiName: 'createTrajectoryPlan',
  type: 'action',
  unsanitizedApiName: 'create-trajectory-plan',
  osdkMetadata: $osdkMetadata,
};
