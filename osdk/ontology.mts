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
  description: "Common governed interface for cloud-itonami/app-itonami-hoshimori under ADR-2608130100 and ADR-0093.",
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

export const objOrbitalRegime = defineObject({
  apiName: "OrbitalRegime",
  displayName: "Orbital Regime",
  pluralDisplayName: "Orbital Regimes",
  description: "A public orbital regime (LEO, MEO, GEO, HEO, etc.) observed by the Hoshimori observatory for stewardship classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeCode: str(),
    altitudeBandKm: dbl(),
    isMonitored: bool(),
    lastObservedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDebrisHazard = defineObject({
  apiName: "DebrisHazard",
  displayName: "Debris Hazard",
  pluralDisplayName: "Debris Hazards",
  description: "A tracked debris object or hazard class posing collision or operational risk within an orbital regime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardClass: str(),
    estimatedMassKg: dbl(),
    collisionProbability: dbl(),
    detectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceDependency = defineObject({
  apiName: "ServiceDependency",
  displayName: "Service Dependency",
  pluralDisplayName: "Service Dependencys",
  description: "A dependency relationship between orbital infrastructure and a service function, used to assess resilience.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dependencyType: str(),
    resilienceScore: dbl(),
    isCritical: bool(),
    lastAssessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStewardshipPosture = defineObject({
  apiName: "StewardshipPosture",
  displayName: "Stewardship Posture",
  pluralDisplayName: "Stewardship Postures",
  description: "An aggregated stewardship and resilience posture derived from observed orbital regimes, hazards, and dependencies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postureLevel: str(),
    congestionIndex: dbl(),
    hazardCount: int(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationDatom = defineObject({
  apiName: "ObservationDatom",
  displayName: "Observation Datom",
  pluralDisplayName: "Observation Datoms",
  description: "A single emitted datom from the Hoshimori observatory representing one observation fact about the orbital environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomType: str(),
    sourceMethod: str(),
    isVerified: bool(),
    emittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A published social post or report derived from observatory findings, managed via the etzhayyim social-publication integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTitle: str(),
    publicationBody: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegimeContainsHazard = defineLink({
  apiName: "regimeContainsHazard",
  one: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "hazards",
      displayName: "hazards",
      pluralDisplayName: "hazards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDebrisHazard,
    metadata: {
      apiName: "regime",
      displayName: "regime",
      pluralDisplayName: "regime",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegimeDependsOnService = defineLink({
  apiName: "regimeDependsOnService",
  one: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "dependencies",
      displayName: "dependencies",
      pluralDisplayName: "dependencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceDependency,
    metadata: {
      apiName: "regime",
      displayName: "regime",
      pluralDisplayName: "regime",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostureAssessesRegime = defineLink({
  apiName: "postureAssessesRegime",
  one: {
    object: objStewardshipPosture,
    metadata: {
      apiName: "assessedRegimes",
      displayName: "assessedRegimes",
      pluralDisplayName: "assessedRegimes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "posture",
      displayName: "posture",
      pluralDisplayName: "posture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatomObservesEntity = defineLink({
  apiName: "datomObservesEntity",
  one: {
    object: objObservationDatom,
    metadata: {
      apiName: "observedRegimes",
      displayName: "observedRegimes",
      pluralDisplayName: "observedRegimes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "datom",
      displayName: "datom",
      pluralDisplayName: "datom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationReportsPosture = defineLink({
  apiName: "publicationReportsPosture",
  one: {
    object: objSocialPublication,
    metadata: {
      apiName: "reportedPostures",
      displayName: "reportedPostures",
      pluralDisplayName: "reportedPostures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStewardshipPosture,
    metadata: {
      apiName: "publication",
      displayName: "publication",
      pluralDisplayName: "publication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestOrbitalRegime = defineCreateObjectAction({
  objectType: objOrbitalRegime,
  apiName: "ingest-orbital-regime",
  displayName: "Ingest Orbital Regime",
  description: "Ingests a new or updated orbital regime observation from the observatory data pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regimeCode: reqStr(),
    altitudeBandKm: reqDbl(),
    isMonitored: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDebrisHazard = defineCreateObjectAction({
  objectType: objDebrisHazard,
  apiName: "flag-debris-hazard",
  displayName: "Flag Debris Hazard",
  description: "Flags a newly detected debris hazard and associates it with the relevant orbital regime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardClass: reqStr(),
    estimatedMassKg: reqDbl(),
    collisionProbability: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeStewardshipPosture = defineCreateObjectAction({
  objectType: objStewardshipPosture,
  apiName: "compute-stewardship-posture",
  displayName: "Compute Stewardship Posture",
  description: "Aggregates regime, hazard, and dependency data to compute an updated stewardship posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postureLevel: reqStr(),
    congestionIndex: reqDbl(),
    hazardCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitObservationDatom = defineCreateObjectAction({
  objectType: objObservationDatom,
  apiName: "emit-observation-datom",
  displayName: "Emit Observation Datom",
  description: "Emits a new observation datom from a Kotoba method into the observatory record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomType: reqStr(),
    sourceMethod: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialReport = defineCreateObjectAction({
  objectType: objSocialPublication,
  apiName: "publish-social-report",
  displayName: "Publish Social Report",
  description: "Creates and publishes a social report derived from current stewardship posture data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTitle: reqStr(),
    publicationBody: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
