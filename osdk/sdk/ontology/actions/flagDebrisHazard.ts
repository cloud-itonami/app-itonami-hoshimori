import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDebrisHazard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collisionProbability: {
      displayName: 'CollisionProbability';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedMassKg: {
      displayName: 'EstimatedMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardClass: {
      displayName: 'HazardClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flags a newly detected debris hazard and associates it with the relevant orbital regime.
   */
  export interface Params {
    readonly collisionProbability: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedMassKg: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClass: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a newly detected debris hazard and associates it with the relevant orbital regime.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDebrisHazard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDebrisHazard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a newly detected debris hazard and associates it with the relevant orbital regime.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} collisionProbability
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedMassKg
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDebrisHazard extends ActionDefinition<flagDebrisHazard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDebrisHazard';
    description: 'Flags a newly detected debris hazard and associates it with the relevant orbital regime.';
    displayName: 'Flag Debris Hazard';
    modifiedEntities: {
      DebrisHazard: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDebrisHazard.ParamsDefinition;
    rid: 'ri.action.flag-debris-hazard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-debris-hazard';

    signatures: flagDebrisHazard.Signatures;
  };
  apiName: 'flagDebrisHazard';
  type: 'action';
  unsanitizedApiName: 'flag-debris-hazard';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDebrisHazard: flagDebrisHazard = {
  apiName: 'flagDebrisHazard',
  type: 'action',
  unsanitizedApiName: 'flag-debris-hazard',
  osdkMetadata: $osdkMetadata,
};
