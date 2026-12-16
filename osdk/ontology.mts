import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "A governed delivery route constrained by ODD operational design domain boundaries and energy budget.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeName: str(),
    originPoint: str(),
    destinationPoint: str(),
    estimatedDurationMinutes: int(),
    energyBudgetKwh: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrajectoryPlan = defineObject({
  apiName: "TrajectoryPlan",
  displayName: "Trajectory Plan",
  pluralDisplayName: "Trajectory Plans",
  description: "A deterministic trajectory plan produced by the route-planning cell, bound to a delivery route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planVersion: str(),
    waypointCount: int(),
    totalDistanceMeters: dbl(),
    isApproved: bool(),
    approvedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAlert = defineObject({
  apiName: "SafetyAlert",
  displayName: "Safety Alert",
  pluralDisplayName: "Safety Alerts",
  description: "An emitted safety alert from the safety-monitoring cell, gated by operator authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertSeverity: str(),
    alertCategory: str(),
    obstacleDistanceMeters: dbl(),
    isAcknowledged: bool(),
    emittedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyReport = defineObject({
  apiName: "EnergyReport",
  displayName: "Energy Report",
  pluralDisplayName: "Energy Reports",
  description: "An energy consumption report filed after mission completion, enforcing energy-budget constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consumedKwh: dbl(),
    budgetRemainingKwh: dbl(),
    efficiencyRatio: dbl(),
    isWithinBudget: bool(),
    filedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionCompleteRecord = defineObject({
  apiName: "MissionCompleteRecord",
  displayName: "Mission Complete Record",
  pluralDisplayName: "Mission Complete Records",
  description: "An auditable record of a completed autonomous mobility mission with witness attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    operatorId: str(),
    witnessDigest: str(),
    totalDistanceMeters: dbl(),
    completedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryLog = defineObject({
  apiName: "TelemetryLog",
  displayName: "Telemetry Log",
  pluralDisplayName: "Telemetry Logs",
  description: "An append-only telemetry log entry capturing sensor and state-machine data from the actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sensorId: str(),
    cellName: str(),
    stateValue: str(),
    velocityMps: dbl(),
    isAnomaly: bool(),
    loggedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTrajectoryPlanForRoute = defineLink({
  apiName: "trajectoryPlanForRoute",
  one: {
    object: objTrajectoryPlan,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "trajectoryPlans",
      displayName: "trajectoryPlans",
      pluralDisplayName: "trajectoryPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyAlertForRoute = defineLink({
  apiName: "safetyAlertForRoute",
  one: {
    object: objSafetyAlert,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "safetyAlerts",
      displayName: "safetyAlerts",
      pluralDisplayName: "safetyAlerts",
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
      apiName: "missionRecord",
      displayName: "missionRecord",
      pluralDisplayName: "missionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "energyReports",
      displayName: "energyReports",
      pluralDisplayName: "energyReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTelemetryLogForTrajectory = defineLink({
  apiName: "telemetryLogForTrajectory",
  one: {
    object: objTelemetryLog,
    metadata: {
      apiName: "trajectoryPlan",
      displayName: "trajectoryPlan",
      pluralDisplayName: "trajectoryPlan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrajectoryPlan,
    metadata: {
      apiName: "telemetryLogs",
      displayName: "telemetryLogs",
      pluralDisplayName: "telemetryLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMissionCompleteForRoute = defineLink({
  apiName: "missionCompleteForRoute",
  one: {
    object: objMissionCompleteRecord,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "missionRecords",
      displayName: "missionRecords",
      pluralDisplayName: "missionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "wadachiAutonomousMobilityToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "wadachiAutonomousMobilityGovernedRecords",
      displayName: "wadachiAutonomousMobilityGovernedRecords",
      pluralDisplayName: "wadachiAutonomousMobilityGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "wadachiAutonomousMobilityToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "wadachiAutonomousMobilityDomainItems",
      displayName: "wadachiAutonomousMobilityDomainItems",
      pluralDisplayName: "wadachiAutonomousMobilityDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateTrajectoryPlan = defineCreateObjectAction({
  objectType: objTrajectoryPlan,
  apiName: "create-trajectory-plan",
  displayName: "Create Trajectory Plan",
  description: "Creates a new deterministic trajectory plan for a delivery route, computing waypoints and validating against ODD constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planVersion: reqStr(),
    waypointCount: reqInt(),
    totalDistanceMeters: reqDbl(),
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
  description: "Emits a safety alert from the safety-monitoring cell when obstacle distance or system state crosses a threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertSeverity: reqStr(),
    alertCategory: reqStr(),
    obstacleDistanceMeters: reqDbl(),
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
  description: "Files an energy consumption report against a completed mission, enforcing energy-budget constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consumedKwh: reqDbl(),
    budgetRemainingKwh: reqDbl(),
    efficiencyRatio: reqDbl(),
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
  description: "Finalizes a mission record with witness digest attestation and operator gating confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    operatorId: reqStr(),
    witnessDigest: reqStr(),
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
  description: "Appends a new telemetry log entry from a Kotoba cell state-machine transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sensorId: reqStr(),
    cellName: reqStr(),
    stateValue: reqStr(),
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
  description: "Activates a delivery route for autonomous mobility execution, requiring operator gating approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeName: reqStr(),
    originPoint: reqStr(),
    destinationPoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
