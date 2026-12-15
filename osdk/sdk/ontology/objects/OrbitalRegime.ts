import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DebrisHazard } from './DebrisHazard.js';
import type { ServiceDependency } from './ServiceDependency.js';
import type { StewardshipPosture } from './StewardshipPosture.js';
import type { ObservationDatom } from './ObservationDatom.js';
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

export namespace OrbitalRegime {
  export type PropertyKeys =
    | 'altitudeBandKm'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMonitored'
    | 'lastObservedAt'
    | 'regimeCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly datom: $SingleLinkAccessor<ObservationDatom>;
    readonly dependencies: ServiceDependency.ObjectSet;
    readonly hazards: DebrisHazard.ObjectSet;
    readonly posture: $SingleLinkAccessor<StewardshipPosture>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AltitudeBandKm'
     */
    readonly altitudeBandKm: $PropType['double'] | undefined;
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
     *   display name: 'IsMonitored'
     */
    readonly isMonitored: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastObservedAt'
     */
    readonly lastObservedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegimeCode'
     */
    readonly regimeCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OrbitalRegime, OrbitalRegime.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrbitalRegime.Props = keyof OrbitalRegime.Props,
  > = $Osdk.Instance<OrbitalRegime, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrbitalRegime.Props = keyof OrbitalRegime.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OrbitalRegime extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OrbitalRegime';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OrbitalRegime.ObjectSet;
    props: OrbitalRegime.Props;
    linksType: OrbitalRegime.Links;
    strictProps: OrbitalRegime.StrictProps;
    requiredProps: 'entityId';
    apiName: 'OrbitalRegime';
    description: 'A public orbital regime (LEO, MEO, GEO, HEO, etc.) observed by the Hoshimori observatory for stewardship classification.';
    displayName: 'Orbital Regime';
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
      datom: $ObjectMetadata.Link<ObservationDatom, false>;
      dependencies: $ObjectMetadata.Link<ServiceDependency, true>;
      hazards: $ObjectMetadata.Link<DebrisHazard, true>;
      posture: $ObjectMetadata.Link<StewardshipPosture, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AltitudeBandKm'
       */
      altitudeBandKm: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsMonitored'
       */
      isMonitored: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastObservedAt'
       */
      lastObservedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegimeCode'
       */
      regimeCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OrbitalRegime';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const OrbitalRegime = {
  type: 'object',
  apiName: 'OrbitalRegime',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OrbitalRegime',
  },
} satisfies OrbitalRegime & { internalDoNotUseMetadata: { rid: string } } as OrbitalRegime;
