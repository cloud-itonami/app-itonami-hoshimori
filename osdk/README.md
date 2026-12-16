<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hoshimori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hoshimori-v1`
- **Display Name**: Hoshimori Orbital Stewardship
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `orbitalStewardshipObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `orbitalStewardshipObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OrbitalRegime` (PK: `entityId`) — A publicly observable orbital regime characterized by altitude band, congestion level, and stewardship classification.
- `DebrisHazard` (PK: `entityId`) — A flagged orbital debris object or hazard zone requiring stewardship attention.
- `ServiceDependency` (PK: `entityId`) — A dependency relationship between orbital infrastructure services and stewardship operations.
- `ObservationDatom` (PK: `entityId`) — An emitted observation datom capturing a single factual observation from the observatory.
- `StewardshipPosture` (PK: `entityId`) — A computed stewardship posture assessment for an orbital regime or service domain.
- `SocialPublication` (PK: `entityId`) — A published social report or coverage summary derived from observatory observations.
