export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hoshimori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hoshimori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.orbitalstewardshipobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHoshimori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hoshimori Orbital Stewardship Observatory" as const;
export const ONTOLOGY_SUMMARY = "Observation-only ontology mapping public orbital regimes, congestion, debris hazards, and service dependencies to stewardship and resilience posture." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/orbital-stewardship-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrbitalRegime": "entityId",
  "DebrisHazard": "entityId",
  "ServiceDependency": "entityId",
  "StewardshipPosture": "entityId",
  "ObservationDatom": "entityId",
  "SocialPublication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-orbital-regime": {
    "objectType": "OrbitalRegime",
    "primaryKey": "entityId"
  },
  "flag-debris-hazard": {
    "objectType": "DebrisHazard",
    "primaryKey": "entityId"
  },
  "compute-stewardship-posture": {
    "objectType": "StewardshipPosture",
    "primaryKey": "entityId"
  },
  "emit-observation-datom": {
    "objectType": "ObservationDatom",
    "primaryKey": "entityId"
  },
  "publish-social-report": {
    "objectType": "SocialPublication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
