import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InvestigatorLicense } from './InvestigatorLicense.js';
import type { SurveillanceObservation } from './SurveillanceObservation.js';
import type { InvestigationPhase } from './InvestigationPhase.js';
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

export namespace CaseAuthorization {
  export type PropertyKeys =
    | 'authorizedAt'
    | 'caseId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'observationId'
    | 'phaseId'
    | 'riskLevel'
    | 'scopeDescription'
    | 'status'
    | 'subjectName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCases: InvestigatorLicense.ObjectSet;
    readonly parentCase: $SingleLinkAccessor<SurveillanceObservation>;
    readonly parentCaseRef4: $SingleLinkAccessor<InvestigationPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorizedAt'
     */
    readonly authorizedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'];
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
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeDescription'
     */
    readonly scopeDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubjectName'
     */
    readonly subjectName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CaseAuthorization, CaseAuthorization.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseAuthorization.Props = keyof CaseAuthorization.Props,
  > = $Osdk.Instance<CaseAuthorization, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseAuthorization.Props = keyof CaseAuthorization.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CaseAuthorization extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CaseAuthorization';
  primaryKeyApiName: 'caseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CaseAuthorization.ObjectSet;
    props: CaseAuthorization.Props;
    linksType: CaseAuthorization.Links;
    strictProps: CaseAuthorization.StrictProps;
    requiredProps: 'caseId';
    apiName: 'CaseAuthorization';
    description: 'An authorized investigation case with scope, subject, and assigned investigator.';
    displayName: 'Case Authorization';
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
      assignedCases: $ObjectMetadata.Link<InvestigatorLicense, true>;
      parentCase: $ObjectMetadata.Link<SurveillanceObservation, false>;
      parentCaseRef4: $ObjectMetadata.Link<InvestigationPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'caseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorizedAt'
       */
      authorizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeDescription'
       */
      scopeDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubjectName'
       */
      subjectName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CaseAuthorization';
    status: 'ACTIVE';
    titleProperty: 'caseId';
    type: 'object';
    visibility: undefined;
  };
}

export const CaseAuthorization = {
  type: 'object',
  apiName: 'CaseAuthorization',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'caseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CaseAuthorization',
  },
} satisfies CaseAuthorization & { internalDoNotUseMetadata: { rid: string } } as CaseAuthorization;
