export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8030" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-803-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityinvestigationservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8030" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 8030 Investigation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for community investigation services covering investigator licensing, case authorization, robotics-assisted surveillance, and evidence reporting under a Private Investigation Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-investigation-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InvestigatorLicense": "licenseId",
  "CaseAuthorization": "caseId",
  "SurveillanceObservation": "observationId",
  "EvidenceRecord": "evidenceId",
  "InvestigationPhase": "phaseId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "issue-investigator-license": {
    "objectType": "InvestigatorLicense",
    "primaryKey": "licenseId"
  },
  "authorize-case": {
    "objectType": "CaseAuthorization",
    "primaryKey": "caseId"
  },
  "start-surveillance-observation": {
    "objectType": "SurveillanceObservation",
    "primaryKey": "observationId"
  },
  "capture-evidence": {
    "objectType": "EvidenceRecord",
    "primaryKey": "evidenceId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "complete-investigation-phase": {
    "objectType": "InvestigationPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
