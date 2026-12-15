export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2641" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-264-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.independentwritingpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2641" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Writing Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 2641 (Authors and Related Writers): manages manuscripts, serialization schedules, rights records, and robot-assisted fulfilment under a Writing Governor gate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/independent-writing-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Manuscript": "entityId",
  "SerializationSchedule": "entityId",
  "RightsRecord": "entityId",
  "FulfilmentOrder": "entityId",
  "WritingGovernorPolicy": "entityId",
  "PlagiarismFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-manuscript": {
    "objectType": "Manuscript",
    "primaryKey": "entityId"
  },
  "publish-rights-override": {
    "objectType": "RightsRecord",
    "primaryKey": "entityId"
  },
  "dispatch-fulfilment-order": {
    "objectType": "FulfilmentOrder",
    "primaryKey": "entityId"
  },
  "activate-serialization-schedule": {
    "objectType": "SerializationSchedule",
    "primaryKey": "entityId"
  },
  "resolve-plagiarism-flag": {
    "objectType": "PlagiarismFlag",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "WritingGovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
