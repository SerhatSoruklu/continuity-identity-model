# CIM-P1: Machine Continuity Profile (Draft)

Draft version: `0.1`

## 1. Abstract (Normative)

CIM-P1 will define the minimum interoperable deployment profile for CIM in the
domain of machine actor continuity.

CIM-P1 will standardize the contract surfaces required to exchange, verify, and
evaluate machine actor continuity evidence without changing CIM core semantics,
status behavior, reason codes, break precedence, or hashing rules.

CIM-P1 will define profile requirements for canonical state input, step envelope
structure, authorship contract surface, root trust anchor contract surface,
verifier input and output, head selection, and freshness expectations.

CIM-P1 will not define transport, storage, execution policy, or a complete
cryptographic system.

## 2. Status of This Document (Normative)

This document is a draft profile specification.

This document is not yet a final standard.

This document is limited to profile definition for machine actor continuity
deployments.

This document MUST be interpreted consistently with `CIM-SPEC-v0.1.md`.

If a conflict exists between this document and `CIM-SPEC-v0.1.md`, the core
protocol specification MUST take precedence.

## 3. Canonical Definition (Normative)

CIM is a deterministic continuity protocol for deciding whether a changed
machine actor remains eligible to inherit previously granted authority.

## 4. Terminology (Normative)

`Machine Actor`
A software-controlled entity that can be granted authority and may change over
time. A machine actor MAY be an AI agent, backend service, deployment
controller, workflow engine, operator bot, or similar automated system.

`Continuity Chain`
An ordered sequence of CIM steps for one machine actor beginning at the root and
ending at the evaluated head.

`Step`
One immutable continuity record within a continuity chain.

`Root`
The first step in a continuity chain. The root anchors the continuity path for
the evaluated machine actor.

`Verifier`
A component that evaluates a continuity chain and returns CIM outputs without
reordering, repairing, or interpreting execution policy.

`Authority Inheritance Eligibility`
The binary eligibility signal derived from CIM status. Under CIM-P1,
`VERIFIED` means authority inheritance is eligible. `DEGRADED`, `BROKEN`, and
`UNKNOWN` mean authority inheritance is not eligible.

`Head`
The currently selected terminal step of the continuity chain supplied for one
evaluation.

`Trust Anchor`
An external record that binds a continuity root to an external anchor. A trust
anchor is outside the chain and outside CIM core semantics.

## 5. Scope (Normative)

CIM-P1 will apply only to machine actors.

CIM-P1 will apply only to continuity verification for authority inheritance
eligibility.

CIM-P1 will not define:

- identity creation
- authentication
- authorization policy
- execution control
- payment rails
- consensus systems
- general-purpose security platform

## 6. Conformance (Normative)

An implementation is CIM-P1 compliant only if all of the following are true:

- it conforms to `CIM-SPEC-v0.1.md`
- it conforms to the profile requirements in this document
- it consumes the canonical vector corpus defined for CIM
- it produces deterministic outputs for identical inputs
- it preserves `status`, `reason_code`, and `break_index` parity with the
  canonical vectors
- it preserves CIM break precedence and first-break-wins behavior

Implementations MUST produce identical outputs for identical inputs across
compliant environments.

A CIM-P1 implementation MUST NOT alter CIM core semantics, statuses, reason
codes, break precedence, or hashing rules.

## 7. Data Model (Normative)

### 7.1 Canonical State Bytes

For CIM-P1, `canonical_state_bytes` MUST be defined by the deployment profile
for the evaluated machine actor class.

`canonical_state_bytes` MUST be deterministic, application-bound, and
byte-exact.

`canonical_state_bytes` MUST NOT rely on implicit normalization, lossy
re-encoding, unstable field ordering, locale-sensitive rendering, or hidden
repair.

Two conforming producers evaluating the same machine actor state under the same
deployment profile MUST derive identical `canonical_state_bytes`.

### 7.2 Step Envelope (Structure Only)

A CIM-P1 step envelope MUST include all mandatory CIM v0.1 protocol fields.

A CIM-P1 step envelope MUST also provide profile-defined contract fields for
authorship and profile identification.

At minimum, the step envelope contract MUST include:

| Field | Type | Requirement |
| --- | --- | --- |
| `cim_version` | string | MUST equal the CIM core version in use |
| `root_id` | string | MUST satisfy CIM core constraints |
| `step_index` | integer | MUST satisfy CIM core constraints |
| `previous_step_hash` | string | MUST satisfy CIM core constraints |
| `state_hash` | string | MUST satisfy CIM core constraints |
| `timestamp_utc` | string | MUST satisfy CIM core constraints |
| `step_hash` | string | MUST satisfy CIM core constraints |
| `profile_id` | string | MUST identify `CIM-P1` |
| `issuer_id` | string | MUST identify the attributed issuer |
| `signature` | object or string | MUST exist as the authorship contract field |

The order of supplied steps in a continuity chain MUST remain deterministic and
MUST follow CIM core ordering rules.

A step envelope MUST be immutable after emission.

### 7.3 Continuity Chain

A CIM-P1 continuity chain MUST be an ordered sequence of steps for one machine
actor continuity path.

Each non-root step MUST link to the immediately prior supplied step through
`previous_step_hash` as defined by CIM core rules.

All steps in a CIM-P1 continuity chain MUST share one `root_id`.

The root MUST have `step_index = 0`.

The head MUST be selected deterministically according to Section 12.

## 8. Hashing and Determinism (Normative)

SHA-256 MUST be used for `state_hash` and `step_hash`.

No alternate hashing algorithm is permitted under CIM-P1.

No optional hashing behavior is permitted under CIM-P1.

An implementation MUST preserve CIM core step hashing rules exactly.

An implementation MUST preserve first-break-wins precedence exactly.

An implementation MUST NOT reorder evidence, repair malformed data, or infer
omitted continuity material.

## 9. Authorship Contract (Normative Surface, No Implementation)

Each CIM-P1 step MUST be attributable to a designated issuer.

Each CIM-P1 step envelope MUST contain an `issuer_id` field and a `signature`
field.

The `signature` field MUST be present as a contract surface even though this
document does not define the complete cryptographic system.

A CIM-P1 deployment MUST define how an issuer is designated to emit steps for a
given continuity path.

A CIM-P1 deployment MUST define how signature verification is invoked at the
contract level.

This document does not define:

- signature algorithms
- key distribution
- key rotation mechanics
- certificate systems
- PKI architecture

## 10. Root Trust Anchor Model (Normative Surface)

The root of a CIM-P1 continuity chain MUST be externally anchored.

A CIM-P1 trust anchor format MUST define, at minimum, the interface fields
required to bind the root to the external anchor.

The trust anchor contract MUST be sufficient to bind the root `root_id` and the
root `step_hash`.

The trust anchor contract MAY include deployment-specific metadata, but such
metadata MUST NOT change CIM core verification behavior.

This document does not define a PKI system, certificate hierarchy, hardware
anchoring system, or transport for trust anchor distribution.

## 11. Verifier Contract (Normative)

### 11.1 Inputs

A CIM-P1 verifier MUST accept:

- one continuity chain
- one trust anchor or an explicit absence of trust anchor
- optional bounded context required by the deployment profile

Optional context, if supplied, MUST be bounded, deterministic, and external to
CIM core status resolution.

A verifier MUST NOT require non-deterministic inputs.

### 11.2 Outputs

A CIM-P1 verifier MUST produce:

- `status`
- `reason_code`
- `break_index`

A CIM-P1 verifier MUST NOT add additional interpretation to these outputs within
the CIM result itself.

Any deployment-specific metadata, if emitted, MUST remain separate from the CIM
result contract.

## 12. Head Selection Rules (Normative)

Head selection MUST be deterministic for identical supplied input.

For one supplied continuity chain, the head MUST be the last validly ordered
supplied step under CIM core ordering rules.

A verifier MUST NOT rely on wall-clock race conditions, external ordering
services, opportunistic cache state, network agreement, or any other
non-deterministic source to select the head.

If multiple candidate heads are presented without a deterministic ordering rule,
the evidence set MUST be treated as non-conforming to CIM-P1 input
requirements.

## 13. Freshness and Replay Expectations (Normative Surface)

Freshness is required for safe CIM-P1 deployment, but it is not defined by CIM
core.

This document does not define a global clock, distributed consensus, or
universal freshness mechanism.

A CIM-P1 deployment MUST define local policy expectations for detecting stale or
replayed continuity evidence.

A verifier contract MUST permit local policy to treat stale or replayed evidence
as unsafe for deployment use, even though this document does not define the
complete mechanism.

Freshness handling MUST remain external to CIM core status semantics unless and
until incorporated by a future profile revision.

## 14. Authority Inheritance Rule (Normative)

Under CIM-P1:

- `VERIFIED` -> authority inheritance is eligible
- `DEGRADED` / `BROKEN` / `UNKNOWN` -> authority inheritance is not eligible

A machine actor MUST NOT inherit previously granted authority unless its
continuity is VERIFIED.

CIM-P1 MUST NOT enforce execution decisions.

Execution control, denial, sandboxing, re-approval, escalation, and business
policy remain external to CIM-P1.

## 15. Error Handling (Normative)

Failure handling MUST be deterministic.

An implementation MUST NOT silently repair malformed data.

An implementation MUST NOT auto-correct field values, missing steps, root
material, ordering, or linkage.

For identical inputs, an implementation MUST return identical CIM outputs.

## 16. Security Considerations (Normative)

Continuity and authorship are distinct concerns.

A structurally valid chain does not, by itself, establish valid authorship.

Continuity does not, by itself, establish legitimacy.

Continuity does not, by itself, establish safety.

Replay remains a deployment risk if freshness is not handled by local policy.

Root compromise remains a deployment-critical failure because authority
inheritance eligibility depends on the root anchor.

CIM-P1 remains limited to continuity and authority inheritance eligibility. It
does not provide transport security, execution enforcement, general
authorization policy, or complete cryptographic management.

## 17. Non-Goals (Normative)

This document does not define:

- identity creation
- authentication
- authorization policy
- execution control
- payment rails
- consensus systems
- general-purpose security platform
- transport protocols
- SDK interfaces
- storage systems

## 18. Implementation Notes (Informative)

This section is informative only.

Implementations may represent profile-specific context, authorship material, and
trust anchor material in local types, provided the normative contracts in this
document remain unchanged.

Implementations may stage CIM core verification separately from profile-level
deployment checks, provided CIM core outputs remain deterministic and unchanged.

## 19. Conformance Testing (Normative)

A CIM-P1 implementation MUST pass the canonical vector corpus.

A CIM-P1 implementation MUST match canonical outputs exactly for:

- `status`
- `reason_code`
- `break_index`

Cross-language implementations MUST preserve output parity for identical inputs.

A CIM-P1 implementation MUST treat canonical vectors as conformance inputs, not
as advisory examples.

## 20. Future Work (Informative)

This section is informative only.

Future work may define:

- signature details
- freshness extensions
- additional deployment profiles
