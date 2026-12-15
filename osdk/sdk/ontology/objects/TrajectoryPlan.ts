import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MissionCompleteRecord } from './MissionCompleteRecord.js';
import type { SafetyAlert } from './SafetyAlert.js';
import type { DeliveryRoute } from './DeliveryRoute.js';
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

export namespace TrajectoryPlan {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'energyBudgetKwh'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeterministic'
    | 'missionId'
    | 'plannedRoute'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deliveryRoute: $SingleLinkAccessor<DeliveryRoute>;
    readonly missionRecords: MissionCompleteRecord.ObjectSet;
    readonly safetyAlert: $SingleLinkAccessor<SafetyAlert>;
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
     *   display name: 'EnergyBudgetKwh'
     */
    readonly energyBudgetKwh: $PropType['double'] | undefined;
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
     *   display name: 'IsDeterministic'
     */
    readonly isDeterministic: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissionId'
     */
    readonly missionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedRoute'
     */
    readonly plannedRoute: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TrajectoryPlan, TrajectoryPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrajectoryPlan.Props = keyof TrajectoryPlan.Props,
  > = $Osdk.Instance<TrajectoryPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrajectoryPlan.Props = keyof TrajectoryPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TrajectoryPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TrajectoryPlan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TrajectoryPlan.ObjectSet;
    props: TrajectoryPlan.Props;
    linksType: TrajectoryPlan.Links;
    strictProps: TrajectoryPlan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TrajectoryPlan';
    description: 'Deterministic trajectory plan for an autonomous mobility mission, constrained by ODD boundaries and energy budget.';
    displayName: 'Trajectory Plan';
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
      deliveryRoute: $ObjectMetadata.Link<DeliveryRoute, false>;
      missionRecords: $ObjectMetadata.Link<MissionCompleteRecord, true>;
      safetyAlert: $ObjectMetadata.Link<SafetyAlert, false>;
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
       *   display name: 'EnergyBudgetKwh'
       */
      energyBudgetKwh: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsDeterministic'
       */
      isDeterministic: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissionId'
       */
      missionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedRoute'
       */
      plannedRoute: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.TrajectoryPlan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TrajectoryPlan = {
  type: 'object',
  apiName: 'TrajectoryPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TrajectoryPlan',
  },
} satisfies TrajectoryPlan & { internalDoNotUseMetadata: { rid: string } } as TrajectoryPlan;
