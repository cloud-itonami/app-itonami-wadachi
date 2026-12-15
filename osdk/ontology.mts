import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-wadachi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTrajectoryPlan = defineObject({
  apiName: "TrajectoryPlan",
  displayName: "Trajectory Plan",
  pluralDisplayName: "Trajectory Plans",
  description: "Deterministic trajectory plan for an autonomous mobility mission, constrained by ODD boundaries and energy budget.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    plannedRoute: str(),
    energyBudgetKwh: dbl(),
    isDeterministic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAlert = defineObject({
  apiName: "SafetyAlert",
  displayName: "Safety Alert",
  pluralDisplayName: "Safety Alerts",
  description: "Safety monitoring alert emitted when ODD constraints or obstacle-avoidance thresholds are breached.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertSeverity: str(),
    obstacleDistanceMeters: dbl(),
    isResolved: bool(),
    triggeredByCell: str(),
    emittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "Canonical delivery route contract specifying waypoints, constraints, and ODD compliance for a mobility mission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originWaypoint: str(),
    destinationWaypoint: str(),
    oddCompliant: bool(),
    estimatedDurationMinutes: int(),
    activatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyReport = defineObject({
  apiName: "EnergyReport",
  displayName: "Energy Report",
  pluralDisplayName: "Energy Reports",
  description: "Energy consumption report for a completed or in-progress mobility mission, tracking budget adherence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    consumedKwh: dbl(),
    budgetAdhered: bool(),
    regeneratedKwh: dbl(),
    reportedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionCompleteRecord = defineObject({
  apiName: "MissionCompleteRecord",
  displayName: "Mission Complete Record",
  pluralDisplayName: "Mission Complete Records",
  description: "Immutable record of a completed autonomous mobility mission with witness attestation and operator-gating metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    operatorId: str(),
    witnessHash: str(),
    saeLevel: int(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryLog = defineObject({
  apiName: "TelemetryLog",
  displayName: "Telemetry Log",
  pluralDisplayName: "Telemetry Logs",
  description: "Append-only telemetry log capturing sensor data, state transitions, and cell-level events during mobility operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    sensorReading: str(),
    cellName: str(),
    isAnomalous: bool(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTrajectoryPlanServesMission = defineLink({
  apiName: "trajectoryPlanServesMission",
  one: {
    object: objTrajectoryPlan,
    metadata: {
      apiName: "missionRecords",
      displayName: "missionRecords",
      pluralDisplayName: "missionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "trajectoryPlan",
      displayName: "trajectoryPlan",
      pluralDisplayName: "trajectoryPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyAlertTriggeredByPlan = defineLink({
  apiName: "safetyAlertTriggeredByPlan",
  one: {
    object: objSafetyAlert,
    metadata: {
      apiName: "relatedPlans",
      displayName: "relatedPlans",
      pluralDisplayName: "relatedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrajectoryPlan,
    metadata: {
      apiName: "safetyAlert",
      displayName: "safetyAlert",
      pluralDisplayName: "safetyAlert",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryRouteAssignedToPlan = defineLink({
  apiName: "deliveryRouteAssignedToPlan",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "assignedPlans",
      displayName: "assignedPlans",
      pluralDisplayName: "assignedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrajectoryPlan,
    metadata: {
      apiName: "deliveryRoute",
      displayName: "deliveryRoute",
      pluralDisplayName: "deliveryRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnergyReportForMission = defineLink({
  apiName: "energyReportForMission",
  one: {
    object: objEnergyReport,
    metadata: {
      apiName: "missionRecords",
      displayName: "missionRecords",
      pluralDisplayName: "missionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "energyReport",
      displayName: "energyReport",
      pluralDisplayName: "energyReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTelemetryLogFromMission = defineLink({
  apiName: "telemetryLogFromMission",
  one: {
    object: objTelemetryLog,
    metadata: {
      apiName: "missionRecords",
      displayName: "missionRecords",
      pluralDisplayName: "missionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "telemetryLog",
      displayName: "telemetryLog",
      pluralDisplayName: "telemetryLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateTrajectoryPlan = defineCreateObjectAction({
  objectType: objTrajectoryPlan,
  apiName: "create-trajectory-plan",
  displayName: "Create Trajectory Plan",
  description: "Generate a new deterministic trajectory plan within ODD constraints and energy budget for a given mission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    plannedRoute: reqStr(),
    energyBudgetKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitSafetyAlert = defineCreateObjectAction({
  objectType: objSafetyAlert,
  apiName: "emit-safety-alert",
  displayName: "Emit Safety Alert",
  description: "Raise a safety alert when obstacle-avoidance or ODD boundary thresholds are breached during mobility operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertSeverity: reqStr(),
    obstacleDistanceMeters: reqDbl(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDeliveryRoute = defineCreateObjectAction({
  objectType: objDeliveryRoute,
  apiName: "activate-delivery-route",
  displayName: "Activate Delivery Route",
  description: "Activate a delivery route for execution, verifying ODD compliance before enabling autonomous navigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originWaypoint: reqStr(),
    destinationWaypoint: reqStr(),
    oddCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileEnergyReport = defineCreateObjectAction({
  objectType: objEnergyReport,
  apiName: "file-energy-report",
  displayName: "File Energy Report",
  description: "Submit an energy consumption report for a mission, validating adherence to the allocated energy budget.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    consumedKwh: reqDbl(),
    budgetAdhered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMissionRecord = defineCreateObjectAction({
  objectType: objMissionCompleteRecord,
  apiName: "complete-mission-record",
  displayName: "Complete Mission Record",
  description: "Finalize a mission record with witness attestation, operator-gating metadata, and SAE level certification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    operatorId: reqStr(),
    witnessHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendTelemetryLog = defineCreateObjectAction({
  objectType: objTelemetryLog,
  apiName: "append-telemetry-log",
  displayName: "Append Telemetry Log",
  description: "Append a new telemetry entry to the mission log, capturing sensor data and cell-level state transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    sensorReading: reqStr(),
    cellName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
