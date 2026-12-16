<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-wadachi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-wadachi-v1`
- **Display Name**: Wadachi Autonomous Mobility Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `wadachiAutonomousMobilityToRepositoryAnchor` -> `gov.RepositoryAnchor`, `wadachiAutonomousMobilityToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DeliveryRoute` (PK: `entityId`) — A governed delivery route constrained by ODD operational design domain boundaries and energy budget.
- `TrajectoryPlan` (PK: `entityId`) — A deterministic trajectory plan produced by the route-planning cell, bound to a delivery route.
- `SafetyAlert` (PK: `entityId`) — An emitted safety alert from the safety-monitoring cell, gated by operator authority.
- `EnergyReport` (PK: `entityId`) — An energy consumption report filed after mission completion, enforcing energy-budget constraints.
- `MissionCompleteRecord` (PK: `entityId`) — An auditable record of a completed autonomous mobility mission with witness attestation.
- `TelemetryLog` (PK: `entityId`) — An append-only telemetry log entry capturing sensor and state-machine data from the actor.
