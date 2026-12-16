export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hoshimori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hoshimori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.orbitalstewardshipobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHoshimori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hoshimori Orbital Stewardship" as const;
export const ONTOLOGY_SUMMARY = "Observation-only ontology mapping public orbital regimes, debris hazards, service dependencies, and stewardship posture for the Hoshimori observatory actor." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "orbitalStewardshipObservatoryToRepositoryAnchor",
    "fromObject": "OrbitalRegime",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "orbitalStewardshipObservatoryToCanonicalParent",
    "fromObject": "OrbitalRegime",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "ObservationDatom": "entityId",
  "StewardshipPosture": "entityId",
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
  "emit-observation-datom": {
    "objectType": "ObservationDatom",
    "primaryKey": "entityId"
  },
  "compute-stewardship-posture": {
    "objectType": "StewardshipPosture",
    "primaryKey": "entityId"
  },
  "publish-social-report": {
    "objectType": "SocialPublication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
