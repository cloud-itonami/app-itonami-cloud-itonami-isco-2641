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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2641 under ADR-2608130100 and ADR-0093.",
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

export const objManuscript = defineObject({
  apiName: "Manuscript",
  displayName: "Manuscript",
  pluralDisplayName: "Manuscripts",
  description: "A long-form written work owned by the author; body text is stored as a blob reference, never as a datom.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    genre: str(),
    wordCount: int(),
    blobRef: str(),
    lastModified: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSerializationSchedule = defineObject({
  apiName: "SerializationSchedule",
  displayName: "Serialization Schedule",
  pluralDisplayName: "Serialization Schedules",
  description: "A time-bound plan for releasing manuscript episodes to readers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleName: str(),
    episodeIntervalDays: int(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRightsRecord = defineObject({
  apiName: "RightsRecord",
  displayName: "Rights Record",
  pluralDisplayName: "Rights Records",
  description: "A legal rights entry attached to a manuscript, tracking ownership, licensing, and disclosure status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rightsType: str(),
    licenseIdentifier: str(),
    isDisclosed: bool(),
    registeredAt: ts(),
    overrideCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfilmentOrder = defineObject({
  apiName: "FulfilmentOrder",
  displayName: "Fulfilment Order",
  pluralDisplayName: "Fulfilment Orders",
  description: "A physical print-and-ship order executed by the fulfilment robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    quantity: int(),
    bindingType: str(),
    shippingStatus: str(),
    robotAssigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWritingGovernorPolicy = defineObject({
  apiName: "WritingGovernorPolicy",
  displayName: "Writing Governor Policy",
  pluralDisplayName: "Writing Governor Policys",
  description: "A governance rule that gates high-risk or safety-critical actions on manuscripts and rights.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    enforcedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlagiarismFlag = defineObject({
  apiName: "PlagiarismFlag",
  displayName: "Plagiarism Flag",
  pluralDisplayName: "Plagiarism Flags",
  description: "An automated or manual flag raised against a manuscript for potential plagiarism concerns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagSource: str(),
    similarityScore: dbl(),
    isResolved: bool(),
    flaggedAt: ts(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManuscriptHasRightsRecord = defineLink({
  apiName: "manuscriptHasRightsRecord",
  one: {
    object: objManuscript,
    metadata: {
      apiName: "rightsRecords",
      displayName: "rightsRecords",
      pluralDisplayName: "rightsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRightsRecord,
    metadata: {
      apiName: "manuscript",
      displayName: "manuscript",
      pluralDisplayName: "manuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManuscriptScheduledBy = defineLink({
  apiName: "manuscriptScheduledBy",
  one: {
    object: objManuscript,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSerializationSchedule,
    metadata: {
      apiName: "manuscript",
      displayName: "manuscript",
      pluralDisplayName: "manuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFulfilmentOrderForManuscript = defineLink({
  apiName: "fulfilmentOrderForManuscript",
  one: {
    object: objFulfilmentOrder,
    metadata: {
      apiName: "fulfilmentOrders",
      displayName: "fulfilmentOrders",
      pluralDisplayName: "fulfilmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManuscript,
    metadata: {
      apiName: "manuscript",
      displayName: "manuscript",
      pluralDisplayName: "manuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesManuscript = defineLink({
  apiName: "governorPolicyGatesManuscript",
  one: {
    object: objWritingGovernorPolicy,
    metadata: {
      apiName: "governedManuscripts",
      displayName: "governedManuscripts",
      pluralDisplayName: "governedManuscripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManuscript,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlagiarismFlagOnManuscript = defineLink({
  apiName: "plagiarismFlagOnManuscript",
  one: {
    object: objPlagiarismFlag,
    metadata: {
      apiName: "plagiarismFlags",
      displayName: "plagiarismFlags",
      pluralDisplayName: "plagiarismFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManuscript,
    metadata: {
      apiName: "manuscriptRef5",
      displayName: "manuscriptRef5",
      pluralDisplayName: "manuscriptRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterManuscript = defineCreateObjectAction({
  objectType: objManuscript,
  apiName: "register-manuscript",
  displayName: "Register Manuscript",
  description: "Registers a new manuscript with its title, genre, word count, and blob reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    genre: reqStr(),
    wordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRightsOverride = defineCreateObjectAction({
  objectType: objRightsRecord,
  apiName: "publish-rights-override",
  displayName: "Publish Rights Override",
  description: "Overrides a rights disclosure restriction; requires human sign-off when risk level is high or safety-critical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rightsType: reqStr(),
    licenseIdentifier: reqStr(),
    isDisclosed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFulfilmentOrder = defineCreateObjectAction({
  objectType: objFulfilmentOrder,
  apiName: "dispatch-fulfilment-order",
  displayName: "Dispatch Fulfilment Order",
  description: "Assigns a fulfilment robot to a pending order and initiates physical print-and-ship.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    quantity: reqInt(),
    bindingType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSerializationSchedule = defineCreateObjectAction({
  objectType: objSerializationSchedule,
  apiName: "activate-serialization-schedule",
  displayName: "Activate Serialization Schedule",
  description: "Activates a serialization schedule so episodes are released on their configured interval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleName: reqStr(),
    episodeIntervalDays: reqInt(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolvePlagiarismFlag = defineCreateObjectAction({
  objectType: objPlagiarismFlag,
  apiName: "resolve-plagiarism-flag",
  displayName: "Resolve Plagiarism Flag",
  description: "Marks a plagiarism flag as resolved after review; safety-critical resolutions require governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagSource: reqStr(),
    similarityScore: reqDbl(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objWritingGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies the risk level or sign-off requirement of an existing governor policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
