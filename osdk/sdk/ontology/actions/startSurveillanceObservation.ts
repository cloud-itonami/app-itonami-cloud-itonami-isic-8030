import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startSurveillanceObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    covert: {
      displayName: 'Covert';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: true;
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
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    platformType: {
      displayName: 'PlatformType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Initiate a robotics-assisted surveillance observation under an authorized case.
   */
  export interface Params {
    readonly covert?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly evidenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly platformType: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a robotics-assisted surveillance observation under an authorized case.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startSurveillanceObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startSurveillanceObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a robotics-assisted surveillance observation under an authorized case.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [covert]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endedAt
 * @param {ActionParam.PrimitiveType<"string">} [evidenceId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"string">} platformType
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startSurveillanceObservation extends ActionDefinition<startSurveillanceObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startSurveillanceObservation';
    description: 'Initiate a robotics-assisted surveillance observation under an authorized case.';
    displayName: 'Start Surveillance Observation';
    modifiedEntities: {
      SurveillanceObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: startSurveillanceObservation.ParamsDefinition;
    rid: 'ri.action.start-surveillance-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-surveillance-observation';

    signatures: startSurveillanceObservation.Signatures;
  };
  apiName: 'startSurveillanceObservation';
  type: 'action';
  unsanitizedApiName: 'start-surveillance-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const startSurveillanceObservation: startSurveillanceObservation = {
  apiName: 'startSurveillanceObservation',
  type: 'action',
  unsanitizedApiName: 'start-surveillance-observation',
  osdkMetadata: $osdkMetadata,
};
