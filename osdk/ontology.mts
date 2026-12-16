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

export const objOrbitalRegime = defineObject({
  apiName: "OrbitalRegime",
  displayName: "Orbital Regime",
  pluralDisplayName: "Orbital Regimes",
  description: "A publicly observable orbital regime characterized by altitude band, congestion level, and stewardship classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeName: str(),
    altitudeBandKm: dbl(),
    congestionLevel: str(),
    ingestedAt: ts(),
    isMonitored: bool(),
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

export const objDebrisHazard = defineObject({
  apiName: "DebrisHazard",
  displayName: "Debris Hazard",
  pluralDisplayName: "Debris Hazards",
  description: "A flagged orbital debris object or hazard zone requiring stewardship attention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardClassification: str(),
    estimatedMassKg: dbl(),
    flaggedAt: ts(),
    isResolved: bool(),
    sourceRegimeId: str(),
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

export const objServiceDependency = defineObject({
  apiName: "ServiceDependency",
  displayName: "Service Dependency",
  pluralDisplayName: "Service Dependencys",
  description: "A dependency relationship between orbital infrastructure services and stewardship operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceName: str(),
    dependencyType: str(),
    resilienceScore: dbl(),
    lastAssessedAt: ts(),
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

export const objObservationDatom = defineObject({
  apiName: "ObservationDatom",
  displayName: "Observation Datom",
  pluralDisplayName: "Observation Datoms",
  description: "An emitted observation datom capturing a single factual observation from the observatory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationType: str(),
    confidenceScore: dbl(),
    emittedAt: ts(),
    isVerified: bool(),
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

export const objStewardshipPosture = defineObject({
  apiName: "StewardshipPosture",
  displayName: "Stewardship Posture",
  pluralDisplayName: "Stewardship Postures",
  description: "A computed stewardship posture assessment for an orbital regime or service domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postureRating: str(),
    gapCount: int(),
    computedAt: ts(),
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

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A published social report or coverage summary derived from observatory observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTitle: str(),
    publicationBody: str(),
    publishedAt: ts(),
    isArchived: bool(),
    coveragePercent: dbl(),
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

export const linkRegimeSupportsService = defineLink({
  apiName: "regimeSupportsService",
  one: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "serviceDependencies",
      displayName: "serviceDependencies",
      pluralDisplayName: "serviceDependencies",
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

export const linkObservationRefinesRegime = defineLink({
  apiName: "observationRefinesRegime",
  one: {
    object: objObservationDatom,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "regime",
      displayName: "regime",
      pluralDisplayName: "regime",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostureAssessesService = defineLink({
  apiName: "postureAssessesService",
  one: {
    object: objStewardshipPosture,
    metadata: {
      apiName: "assessedServices",
      displayName: "assessedServices",
      pluralDisplayName: "assessedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceDependency,
    metadata: {
      apiName: "posture",
      displayName: "posture",
      pluralDisplayName: "posture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationCitesObservation = defineLink({
  apiName: "publicationCitesObservation",
  one: {
    object: objSocialPublication,
    metadata: {
      apiName: "citedObservations",
      displayName: "citedObservations",
      pluralDisplayName: "citedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationDatom,
    metadata: {
      apiName: "publication",
      displayName: "publication",
      pluralDisplayName: "publication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "orbitalStewardshipObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "orbitalStewardshipObservatoryGovernedRecords",
      displayName: "orbitalStewardshipObservatoryGovernedRecords",
      pluralDisplayName: "orbitalStewardshipObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrbitalRegime,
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
  apiName: "orbitalStewardshipObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "orbitalStewardshipObservatoryDomainItems",
      displayName: "orbitalStewardshipObservatoryDomainItems",
      pluralDisplayName: "orbitalStewardshipObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrbitalRegime,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestOrbitalRegime = defineCreateObjectAction({
  objectType: objOrbitalRegime,
  apiName: "ingest-orbital-regime",
  displayName: "Ingest Orbital Regime",
  description: "Ingests a new or updated orbital regime record from the merged orbit catalog into the observatory ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regimeName: reqStr(),
    altitudeBandKm: reqDbl(),
    congestionLevel: reqStr(),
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
  description: "Flags a detected orbital debris object as a hazard requiring stewardship attention within a specific regime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardClassification: reqStr(),
    estimatedMassKg: reqDbl(),
    flaggedAt: reqTs(),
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
  description: "Emits a new observation datom capturing a factual observation from the observatory pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationType: reqStr(),
    confidenceScore: reqDbl(),
    emittedAt: reqTs(),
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
  description: "Computes an updated stewardship posture assessment based on current hazards, dependencies, and observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postureRating: reqStr(),
    gapCount: reqInt(),
    computedAt: reqTs(),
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
  description: "Publishes a coverage report or social summary derived from accumulated observations and stewardship assessments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTitle: reqStr(),
    publicationBody: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
