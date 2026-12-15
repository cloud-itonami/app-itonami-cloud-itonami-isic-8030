import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionType: {
      displayName: 'DecisionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    humanSignOff: {
      displayName: 'HumanSignOff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyCritical: {
      displayName: 'SafetyCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Record a governor approval or denial for a gated investigation phase or action.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanSignOff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly safetyCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a governor approval or denial for a gated investigation phase or action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a governor approval or denial for a gated investigation phase or action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanSignOff]
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyCritical]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorDecision extends ActionDefinition<approveGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorDecision';
    description: 'Record a governor approval or denial for a gated investigation phase or action.';
    displayName: 'Approve Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorDecision.ParamsDefinition;
    rid: 'ri.action.approve-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-decision';

    signatures: approveGovernorDecision.Signatures;
  };
  apiName: 'approveGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'approve-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorDecision: approveGovernorDecision = {
  apiName: 'approveGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'approve-governor-decision',
  osdkMetadata: $osdkMetadata,
};
