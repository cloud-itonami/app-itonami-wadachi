export const REPO_FULL_NAME = "cloud-itonami/app-itonami-wadachi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-wadachi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wadachiautonomousmobility" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWadachi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wadachi Autonomous Mobility Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B actor ontology for auditable, ODD-constrained autonomous mobility with deterministic trajectory planning, energy-budget enforcement, and Murakumo-only inference governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "wadachiAutonomousMobilityToRepositoryAnchor",
    "fromObject": "DeliveryRoute",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "wadachiAutonomousMobilityToCanonicalParent",
    "fromObject": "DeliveryRoute",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/wadachi-autonomous-mobility-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeliveryRoute": "entityId",
  "TrajectoryPlan": "entityId",
  "SafetyAlert": "entityId",
  "EnergyReport": "entityId",
  "MissionCompleteRecord": "entityId",
  "TelemetryLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-trajectory-plan": {
    "objectType": "TrajectoryPlan",
    "primaryKey": "entityId"
  },
  "emit-safety-alert": {
    "objectType": "SafetyAlert",
    "primaryKey": "entityId"
  },
  "file-energy-report": {
    "objectType": "EnergyReport",
    "primaryKey": "entityId"
  },
  "complete-mission-record": {
    "objectType": "MissionCompleteRecord",
    "primaryKey": "entityId"
  },
  "append-telemetry-log": {
    "objectType": "TelemetryLog",
    "primaryKey": "entityId"
  },
  "activate-delivery-route": {
    "objectType": "DeliveryRoute",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
