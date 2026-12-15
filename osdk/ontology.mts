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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8030 under ADR-2608130100 and ADR-0093.",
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

export const objInvestigatorLicense = defineObject({
  apiName: "InvestigatorLicense",
  displayName: "Investigator License",
  pluralDisplayName: "Investigator Licenses",
  description: "A licensed private investigator authorized to conduct ISIC Rev.5 8030 activities.",
  primaryKeyPropertyApiName: "licenseId",
  titlePropertyApiName: "licenseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    licenseId: str(),
    holderName: str(),
    licenseClass: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    active: bool(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseAuthorization = defineObject({
  apiName: "CaseAuthorization",
  displayName: "Case Authorization",
  pluralDisplayName: "Case Authorizations",
  description: "An authorized investigation case with scope, subject, and assigned investigator.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    subjectName: str(),
    scopeDescription: str(),
    authorizedAt: ts(),
    status: str(),
    riskLevel: str(),
    observationId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurveillanceObservation = defineObject({
  apiName: "SurveillanceObservation",
  displayName: "Surveillance Observation",
  pluralDisplayName: "Surveillance Observations",
  description: "A robotics-assisted observation or surveillance operation conducted under case authorization.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    platformType: str(),
    startedAt: ts(),
    endedAt: ts(),
    covert: bool(),
    durationSeconds: int(),
    evidenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A captured piece of evidence linked to a case and observation.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    captureMethod: str(),
    capturedAt: ts(),
    chainOfCustodyHash: str(),
    verified: bool(),
    fileSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvestigationPhase = defineObject({
  apiName: "InvestigationPhase",
  displayName: "Investigation Phase",
  pluralDisplayName: "Investigation Phases",
  description: "A defined phase within an investigation workflow (intake, planning, execution, reporting).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorApprovalRequired: bool(),
    progressPercent: dbl(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record from the Private Investigation Governor gating actions or phases.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    decidedAt: ts(),
    rationale: str(),
    humanSignOff: bool(),
    safetyCritical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseAssignedToInvestigator = defineLink({
  apiName: "caseAssignedToInvestigator",
  one: {
    object: objCaseAuthorization,
    metadata: {
      apiName: "assignedCases",
      displayName: "assignedCases",
      pluralDisplayName: "assignedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestigatorLicense,
    metadata: {
      apiName: "assignedCaseAuthorizations",
      displayName: "assignedCaseAuthorizations",
      pluralDisplayName: "assignedCaseAuthorizations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkObservationUnderCase = defineLink({
  apiName: "observationUnderCase",
  one: {
    object: objSurveillanceObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseAuthorization,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkEvidenceFromObservation = defineLink({
  apiName: "evidenceFromObservation",
  one: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveillanceObservation,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evidenceId",
});

export const linkPhaseBelongsToCase = defineLink({
  apiName: "phaseBelongsToCase",
  one: {
    object: objInvestigationPhase,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseAuthorization,
    metadata: {
      apiName: "parentCaseRef4",
      displayName: "parentCaseRef4",
      pluralDisplayName: "parentCaseRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernorDecisionGatesPhase = defineLink({
  apiName: "governorDecisionGatesPhase",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestigationPhase,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionIssueInvestigatorLicense = defineCreateObjectAction({
  objectType: objInvestigatorLicense,
  apiName: "issue-investigator-license",
  displayName: "Issue Investigator License",
  description: "Issue a new investigator license with class, validity period, and holder details.",
  status: "active",
  parameterConfiguration: {
    licenseId: reqStr(),
    holderName: reqStr(),
    licenseClass: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeCase = defineCreateObjectAction({
  objectType: objCaseAuthorization,
  apiName: "authorize-case",
  displayName: "Authorize Case",
  description: "Authorize a new investigation case with scope, subject, and assigned investigator.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    subjectName: reqStr(),
    scopeDescription: reqStr(),
    authorizedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartSurveillanceObservation = defineCreateObjectAction({
  objectType: objSurveillanceObservation,
  apiName: "start-surveillance-observation",
  displayName: "Start Surveillance Observation",
  description: "Initiate a robotics-assisted surveillance observation under an authorized case.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    platformType: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureEvidence = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "capture-evidence",
  displayName: "Capture Evidence",
  description: "Record captured evidence with chain-of-custody hash and verification status.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    captureMethod: reqStr(),
    capturedAt: reqTs(),
    chainOfCustodyHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Record a governor approval or denial for a gated investigation phase or action.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    decidedAt: reqTs(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteInvestigationPhase = defineCreateObjectAction({
  objectType: objInvestigationPhase,
  apiName: "complete-investigation-phase",
  displayName: "Complete Investigation Phase",
  description: "Mark an investigation phase as completed with final progress and timestamp.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
