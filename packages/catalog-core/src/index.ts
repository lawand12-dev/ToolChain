export type {
  AdoptionPack,
  BuildAdoptionPackOptions,
  PrincipalDecisionSignals,
  ReversibilityAssessment,
  ReversibilityDoor,
} from "./adopt.js";
export {
  buildAdoptionPack,
  classifyReversibility,
  extractDecisionSignals,
  formatAdoptionPackHuman,
} from "./adopt.js";
export type {
  AdvisoryFinding,
  AuditProjectManifestsOptions,
  CycloneDxComponent,
  LicenseAlert,
  LockComparableDependency,
  LockDriftFinding,
  LockPin,
  ManifestInput,
  ManifestKind,
  ParsedDependency,
  ProjectAuditReport,
  ResolvedDependencyAudit,
} from "./audit.js";
export {
  auditProjectManifests,
  checkLockDrift,
  detectManifestKind,
  extractVersionFromSpec,
  formatAuditMarkdown,
  parseCargoLockManifest,
  parseCargoTomlManifest,
  parseGemfileLockManifest,
  parseGemfileManifest,
  parseGoModManifest,
  parseGoSumManifest,
  parsePackageJsonManifest,
  parsePackageLockManifest,
  parsePipfileLockManifest,
  parsePipfileManifest,
  parsePnpmWorkspaceManifest,
  parsePoetryLockManifest,
  parsePomXmlManifest,
  parsePyprojectTomlManifest,
  parseRequirementsTxtManifest,
  parseYarnBerryLockManifest,
  parseYarnLockManifest,
} from "./audit.js";
export {
  parseBunLockManifest,
  parseComposerManifest,
  parseCsprojManifest,
  parseDenoManifest,
  parseGradleManifest,
  parsePnpmLockManifest,
  parseUvLockManifest,
} from "./audit-parsers-extra.js";
export type {
  BreakingChangeNote,
  PatchChange,
  ProposeUpgradePatchInput,
  UpgradePatchProposal,
} from "./auto-fix.js";
export { buildUnifiedDiff, proposeUpgradePatch } from "./auto-fix.js";
export type {
  BlueprintCandidate,
  BlueprintLayer,
  BlueprintRequest,
  BlueprintSetupSuggestion,
  ProjectBlueprint,
} from "./blueprint.js";
export { formatBlueprintMarkdown, prepareProjectBlueprint } from "./blueprint.js";
export { COMPARE_DIMENSION_CATALOG, compareResources } from "./compare.js";
export type { CompatibilityProof } from "./compat-proof.js";
export { parseNpmResolveProof, parseUvResolveProof } from "./compat-proof.js";
export type {
  ContextPackOptions,
  ContextPackResult,
  LockPinEntry,
  LockPinsInput,
} from "./context-pack.js";
export { contextPack } from "./context-pack.js";
export type { SelectedStack, StackRejection, UpgradePlan } from "./decide.js";
export { buildUpgradePlan, revisitTriggersFor, selectStack } from "./decide.js";
export type {
  CostStageForecast,
  GeneratedAdr,
  McpPrivilegeRing,
  MigrationPlan,
  StackCostEstimate,
  StackHealthReport,
  StackRecipeDef,
  WatchlistEvent,
  WatchlistPin,
} from "./decision-intel.js";
export {
  analyzeStackHealth,
  classifyMcpPrivilegeRing,
  diffStackWatchlist,
  estimateStackCost,
  formatMigrationPlaybookMarkdown,
  formatStackMarkdown,
  generateDecisionAdr,
  getStackRecipe,
  listStackRecipes,
  planMigration,
  STACK_RECIPES,
} from "./decision-intel.js";
export type { AdvisoryDeltaEntry } from "./deltas.js";
export {
  applyDeltasToFirewallResults,
  parseDeltasNdjson,
  verifySignedDeltas,
} from "./deltas.js";
export type { DependencyGraph, RemediationPath } from "./dep-graph.js";
export {
  findRemediationPath,
  parseLockfileGraph,
  parsePackageLockGraph,
  parsePnpmLockGraph,
  parseTomlLockGraph,
} from "./dep-graph.js";
export type { DisputeInput, DisputeResult } from "./dispute.js";
export { buildEvidenceDispute } from "./dispute.js";
export type { EcosystemSummary, EcosystemToolCard } from "./ecosystems.js";
export {
  getEcosystemView,
  inferManifestFile,
  inferRecordEcosystems,
  matchesEcosystem,
  normalizeEcosystemSlug,
  TARGET_ECOSYSTEMS,
} from "./ecosystems.js";
export {
  deriveMcpControlLinks,
  materializeSymmetricEdges,
  recordEdges,
  SYMMETRIC_RELATIONS,
} from "./edges.js";
export type {
  EnrichOptions,
  McpHealthEntry,
  McpHealthIndex,
  OsvAdvisoryIndex,
  OsvHydrationRecord,
  TrapIntelligenceEntry,
  TrapIntelligenceIndex,
} from "./enrich.js";
export { enrichCatalogRecords } from "./enrich.js";
export type { CompetitorLink, ToolDecisionDossier } from "./evaluate.js";
export { evaluateToolDecision, formatHumanComparisonBrief } from "./evaluate.js";
export { filterResources, maxAdvisorySeverity } from "./filter.js";
export type {
  DependencyCheck,
  DependencyProposal,
  EvaluateDependencyProposalsOptions,
  FirewallVerdict,
  LicensePolicy,
  PreflightReceipt,
  PreflightReceiptEntry,
} from "./firewall.js";
export {
  buildPreflightReceipt,
  evaluateDependencyProposals,
  maintenanceRiskFor,
} from "./firewall.js";
export type {
  FounderAuditOptions,
  FounderStackAudit,
  GeoOrTalentRisk,
  OneWayDoorFinding,
} from "./founder-audit.js";
export { buildFounderStackAudit, formatFounderAuditMarkdown } from "./founder-audit.js";
export type { Freshness } from "./freshness.js";
export { recordFreshness } from "./freshness.js";
export type { GraphConflict, GraphEdge, GraphHealth } from "./graph-health.js";
export { conflictsFor, graphHealth } from "./graph-health.js";
export type {
  EntityMatchKind,
  EntityResolutionCandidate,
  EntityResolutionResult,
  IdentityCollision,
} from "./identity.js";
export { detectIdentityCollisions, resolveEntity } from "./identity.js";
export type {
  ChangeEvent,
  ChangeEventKind,
  ChangeImpactReport,
  GraphHop,
  GraphTraversalResult,
  LocalChoiceRef,
  StackConflict,
} from "./impact.js";
export {
  analyzeChangeImpact,
  detectStackConflicts,
  findDependencyPath,
  traverseCompatibilityGraph,
} from "./impact.js";
export { makeTestRecord } from "./make-test-record.js";
export type {
  AuditMcpConfigsOptions,
  McpConfigAuditResult,
  McpConfigAuditSummary,
  McpConfigEntry,
  McpConfigFinding,
  McpConfigFindingCode,
  McpConfigInventory,
  McpConfigServerSummary,
  McpConfigSeverity,
  McpConfigSeverityCounts,
  McpConfigTransport,
  McpConfigVetResult,
  McpConfigVetServer,
} from "./mcp-config.js";
export { auditMcpConfigs, MCP_CONFIG_FINDING_CODES } from "./mcp-config.js";
export {
  MCP_PROMPT_NAMES,
  MCP_TOOL_NAMES,
  MCP_URI_TEMPLATES,
} from "./mcp-contract.js";
export type { ModelFitCandidate, ModelFitResult, ModelTaskClass } from "./model-fit.js";
export { fitModelsForTask } from "./model-fit.js";
export type { OnboardingStarterKit, ToolchainLockToolPin } from "./onboarding.js";
export {
  buildOnboardingStarterKit,
  formatAgentsMd,
  formatMcpJson,
  formatStackAdr,
  formatToolchainLockJson,
} from "./onboarding.js";
export type { CatalogOverlay, OverlayRecordOverride } from "./overlay.js";
export { applyCatalogOverlay, parseCatalogOverlay } from "./overlay.js";
export type {
  EliteTrack,
  PerfectTarget,
  PerfectTier,
  PopularityCounts,
  RecordClassification,
} from "./perfect.js";
export {
  buildPopularity,
  classifyRecord,
  countPerfectGaps,
  countPerfectTiers,
  inferDeliveryModel,
  isClosedSourceDelivery,
  isPerfectTier,
  PERFECT_TIERS,
  parseCliArgs,
  rankTargets,
} from "./perfect.js";
export type {
  NeverUseForOptions,
  NeverUseItem,
  NeverUseResult,
  PinForOptions,
  PinRangeStyle,
  PinResult,
} from "./pin.js";
export { isProseVersionString, neverUseFor, pinFor, resolveMachinePin } from "./pin.js";
export type {
  MaxLockInLevel,
  PolicyComplianceReport,
  PolicyDecision,
  PolicyViolation,
  RepoPolicy,
  RepoPolicyParseResult,
} from "./policy.js";
export {
  evaluatePolicyCompliance,
  parseRepoPolicy,
  parseRepoPolicyObject,
  validatePolicy,
} from "./policy.js";
export type {
  PreflightPinCard,
  PreflightRequest,
  PreflightResult,
  PreflightTrap,
} from "./preflight.js";
export { preflightTask } from "./preflight.js";
export type {
  ProvenanceReport,
  SlsaProvenanceStatement,
  TrustTier,
} from "./provenance.js";
export {
  buildSlsaProvenanceStatement,
  computeProvenanceScore,
  generateEd25519KeyPair,
  sha256Digest,
  signArtifactBuffer,
  verifyArtifactBuffer,
} from "./provenance.js";
export type { MatchClassifier, MatchConfidence } from "./rank.js";
export {
  applyFiltersAndRank,
  classifyMatch,
  createMatchClassifier,
  rankResources,
} from "./rank.js";
export type {
  ConsolidationOpportunity,
  RepoContext,
  RepoContextFileInput,
  RepoFitAssessment,
  RepoFitVerdict,
} from "./repo-context.js";
export {
  detectRepoContext,
  evaluateRepoFit,
  findConsolidationOpportunities,
} from "./repo-context.js";
export type { SarifLog, SarifResult } from "./sarif.js";
export { buildSarifLog } from "./sarif.js";
export type {
  BuildSbomInput,
  BuildSpdxInput,
  CycloneDxBom,
  CycloneDxComponent as SbomCycloneDxComponent,
  CycloneDxDependency,
  CycloneDxMetadata,
  CycloneDxProperty,
  CycloneDxSeverity,
  CycloneDxTool,
  CycloneDxVulnerability,
  SbomAdvisoryInput,
  SbomDirectness,
  SbomResolvedDependencyInput,
  SbomRootComponentInput,
  SbomToolInput,
  SbomUnresolvedDependencyInput,
  SpdxDocument,
  SpdxExternalRef,
  SpdxPackage,
  SpdxRelationship,
} from "./sbom.js";
export {
  buildCycloneDxBom,
  buildSbomPurl,
  buildSpdxDocument,
  isLockfileManifestKind,
  SBOM_TOOL_NAME,
  SBOM_TOOL_VERSION,
} from "./sbom.js";
export type {
  CatalogSearchResult,
  MatchSummary,
  SearchDiagnostics,
  SearchFacets,
  SearchResultItem,
} from "./search.js";
export {
  candidateRecords,
  computeFacets,
  searchResources,
  searchResourcesWithMeta,
  toSearchResult,
  zeroHitDiagnostics,
} from "./search.js";
export {
  computeBinaryVector256,
  decodeBinaryVector,
  encodeBinaryVector,
  fuseReciprocalRank,
  hammingSimilarity256,
} from "./semantic.js";
export type {
  DependencyIdentity,
  DependencyIdentityDiff,
  StackLockPinIdentity,
  TakeoverField,
  TakeoverFinding,
  TakeoverFindingCode,
  TakeoverSeverity,
} from "./takeover.js";
export { diffDependencyIdentity, diffStackLockPin, hasTakeoverSignals } from "./takeover.js";
export { containsQueryTerm, synonymsFor, tokenizeQuery } from "./tokenize.js";
export * from "./types.js";
export type { TyposquatMatch } from "./typosquat.js";
export { damerauDistance, findTyposquatCandidates } from "./typosquat.js";
export type {
  VerifyCompletionAdvisory,
  VerifyCompletionAdvisoryFinding,
  VerifyCompletionAuditInput,
  VerifyCompletionAuditSummary,
  VerifyCompletionCheckId,
  VerifyCompletionCheckInput,
  VerifyCompletionCheckStatus,
  VerifyCompletionInput,
  VerifyCompletionItem,
  VerifyCompletionItemStatus,
  VerifyCompletionLicenseAlert,
  VerifyCompletionLock,
  VerifyCompletionLockFinding,
  VerifyCompletionLockInput,
  VerifyCompletionLockPin,
  VerifyCompletionPolicyInput,
  VerifyCompletionResult,
  VerifyCompletionScore,
  VerifyCompletionStatus,
  VerifyCompletionUnresolvedPackage,
} from "./verify-completion.js";
export { VERIFY_COMPLETION_CHECK_IDS, verifyCompletion } from "./verify-completion.js";
export type {
  InstalledMajorStatus,
  VersionDeltaEntry,
  VersionDeltaReport,
  VersionStatusReport,
} from "./version.js";
export { checkVersionStatus, extractMajorVersion, getVersionDelta } from "./version.js";
export type {
  BuildLockToolPinsOptions,
  LockToolPin,
  PublisherMatch,
  PublisherVerdict,
  ToolCollision,
  ToolDescriptionDimension,
  ToolDescriptionDimensionName,
  ToolDimensionStatus,
  ToolHashFn,
  ToolLike,
  ToolNameServer,
  ToolPinningFinding,
  ToolPinningFindingCode,
  VetMcpResult,
  VetMcpServerOptions,
  VetMcpVerdict,
} from "./vet-mcp.js";
export {
  buildLockToolPins,
  canonicalToolFingerprint,
  canonicalToolJson,
  checkToolDimensions,
  checkToolPinning,
  MIN_TOOL_DESCRIPTION_LENGTH,
  publisherMatch,
  sha256Hex,
  toolFingerprints,
  toolNameCollisions,
  vetMcpServer,
} from "./vet-mcp.js";
export type {
  AuditSkillsResult,
  SkillFileInput,
  SkillFinding,
  SkillFindingCode,
  SkillFindingSeverity,
  VetSkillResult,
  VetSkillVerdict,
} from "./vet-skill.js";
export { auditSkills, vetSkillContent } from "./vet-skill.js";
export type { PersonaView } from "./views.js";
export {
  isPersonaView,
  PERSONA_VIEWS,
  personaCompareDimensions,
  sliceResourceView,
} from "./views.js";
