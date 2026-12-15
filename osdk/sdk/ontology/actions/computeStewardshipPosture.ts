import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeStewardshipPosture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    congestionIndex: {
      displayName: 'CongestionIndex';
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
    hazardCount: {
      displayName: 'HazardCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    postureLevel: {
      displayName: 'PostureLevel';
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
   * Aggregates regime, hazard, and dependency data to compute an updated stewardship posture.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly congestionIndex: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardCount: ActionParam.PrimitiveType<'integer'>;

    readonly postureLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates regime, hazard, and dependency data to compute an updated stewardship posture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeStewardshipPosture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeStewardshipPosture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates regime, hazard, and dependency data to compute an updated stewardship posture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"double">} congestionIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} hazardCount
 * @param {ActionParam.PrimitiveType<"string">} postureLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeStewardshipPosture extends ActionDefinition<computeStewardshipPosture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeStewardshipPosture';
    description: 'Aggregates regime, hazard, and dependency data to compute an updated stewardship posture.';
    displayName: 'Compute Stewardship Posture';
    modifiedEntities: {
      StewardshipPosture: {
        created: true;
        modified: false;
      };
    };
    parameters: computeStewardshipPosture.ParamsDefinition;
    rid: 'ri.action.compute-stewardship-posture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-stewardship-posture';

    signatures: computeStewardshipPosture.Signatures;
  };
  apiName: 'computeStewardshipPosture';
  type: 'action';
  unsanitizedApiName: 'compute-stewardship-posture';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeStewardshipPosture: computeStewardshipPosture = {
  apiName: 'computeStewardshipPosture',
  type: 'action',
  unsanitizedApiName: 'compute-stewardship-posture',
  osdkMetadata: $osdkMetadata,
};
