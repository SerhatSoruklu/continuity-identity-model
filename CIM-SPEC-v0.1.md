# 1. Title

Continuity Identity Model (CIM) Protocol Specification v0.1

## 2. Status of This Document

This document defines version `0.1` of the Continuity Identity Model (CIM).

This document is the frozen v0.1 baseline for review and implementation by systems engineers, security engineers, and protocol designers.

Changes to normative protocol behavior defined in this document MUST result in a new version identifier.

This document defines only the active software-layer protocol surface for 2026 scope. Any behavior not defined here is out of scope for conformance.

## 3. Abstract

CIM is a deterministic continuity protocol for deciding whether a changed
machine actor remains eligible to inherit previously granted authority.

CIM represents machine actor continuity as an ordered continuity chain of trace
steps. Each step commits to a state hash and links to the previous step by
cryptographic hash. Verification succeeds only when the chain is structurally
valid, rooted, and continuous.

CIM defines chain structure, trace step format, verification rules, break
conditions, authority inheritance eligibility semantics, and status outputs.

CIM is a verification protocol. It does not enforce execution behavior.

CIM does not infer intent, meaning, safety, alignment, correctness, or policy compliance.

## 4. Terminology

The key words `MUST`, `MUST NOT`, `SHOULD`, and `MAY` are normative in this document.

`Machine Actor`
A software-controlled entity that can be granted authority and may change over
time. This includes an agent, service, runtime, workflow, or similar subject.

`Root`
The origin step of a continuity chain. It is step index `0`.

`Root Trust Anchor`
An external record that binds a `root_id` to a specific root `step_hash`.

The structure and verification of the root trust anchor are out of scope for v0.1. When a root trust anchor is supplied to a verifier, v0.1 requires only equality matching of `root_id` and `root_step_hash` against the supplied root step.

`Trace Step`
A single immutable continuity record in a chain.

`Continuity Chain`
A full ordered sequence of trace steps beginning at the root.

`Chain Segment`
An ordered subset of a continuity chain that does not include the full rooted history.

`Head Step`
The most recent trace step under evaluation.

`Verifier`
A component that evaluates CIM evidence and returns a CIM status.

`Relying System`
A component that consumes CIM status and applies local authority policy.

`Evidence Set`
The set of CIM trace steps supplied to a verifier for one evaluation.

`State Hash`
A SHA-256 hash of application-defined canonical state bytes.

`Break Event`
A deterministic discontinuity condition defined by this specification.

`ZERO_HASH`
A 64-character lowercase hexadecimal string of all zeroes:
`0000000000000000000000000000000000000000000000000000000000000000`

## 5. Core Invariant

A machine actor remains on the same continuity path only if its state evolution
is continuous. A break in continuity ends authority inheritance eligibility for
the evaluated path.

For this specification, examples such as agents, services, runtimes, and
workflows are all treated as machine actors.

A verifier MUST establish continuity only from valid CIM evidence.

A verifier MUST NOT infer continuity from names, labels, versions, outputs, binary similarity, behavioral similarity, or any other non-CIM signal.

A break in continuity MUST terminate authority inheritance eligibility for the
evaluated continuity path.

## 6. System Model

CIM defines four protocol roles.

`Step Producer`
Generates trace steps for a machine actor.

`Continuity Store`
Persists trace steps in append order.

`Verifier`
Evaluates an evidence set and returns a status.

`Relying System`
Uses verifier output to decide whether previously granted authority remains
eligible to carry forward.

A root trust anchor exists outside the chain and is managed by local authority
policy.

CIM does not require a network, shared ledger, operating system hook, or hardware dependency.

## 7. Primitives

`Root`
The first trace step for a machine actor. It anchors the chain and defines
`root_id`.

`Trace Step`
The immutable unit of continuity. Each trace step contains the fields defined in Section 9.

`Continuity Proof`
The evidence that a head step extends a valid prior chain. In v0.1, this proof consists of valid step hashes, valid previous-step linkage, contiguous step indices, stable `root_id`, and a matching root trust anchor when full verification is required.

`Break Event`
A deterministic failure defined in Section 11. A break event terminates continuity for the evaluated path.

`Authority Inheritance Eligibility`
The rule by which previously granted authority remains eligible to carry
forward only when continuity is verified from a root trust anchor to the
evaluated head step.

## 8. Continuity Chain Definition

A continuity chain `C` is an ordered sequence of trace steps `S0 ... Sn` such that all of the following are true:

`S0.step_index` MUST equal `0`.

`S0.previous_step_hash` MUST equal `ZERO_HASH`.

For every `Si` where `i > 0`, `Si.step_index` MUST equal `S(i-1).step_index + 1`.

For every `Si` where `i > 0`, `Si.previous_step_hash` MUST equal `S(i-1).step_hash`.

All steps in the chain MUST have the same `root_id`.

All steps in the chain MUST have valid `step_hash` values as defined in Section 9.

The evidence set for a full continuity chain MUST be supplied in ascending `step_index` order.

A verifier MUST NOT reorder the evidence set.

A chain segment is not a full continuity chain. A chain segment MAY be evaluated, but it cannot establish full rooted continuity under v0.1.

## 9. Trace Step Specification

A v0.1 trace step contains exactly these mandatory protocol fields for verification:

| Field | Type | Requirement |
| --- | --- | --- |
| `cim_version` | string | MUST equal `0.1` |
| `root_id` | string | MUST match `^[a-z0-9][a-z0-9._:-]{0,127}$` |
| `step_index` | integer | MUST be a non-negative base-10 integer |
| `previous_step_hash` | string | MUST be 64 lowercase hex characters |
| `state_hash` | string | MUST be 64 lowercase hex characters |
| `timestamp_utc` | string | MUST match `YYYY-MM-DDTHH:MM:SSZ` in UTC |
| `step_hash` | string | MUST be 64 lowercase hex characters |

Additional fields MAY exist in a local representation, but a v0.1 verifier MUST ignore them for protocol verification.

`state_hash` MUST be computed as `SHA-256(canonical_state_bytes)`.

`canonical_state_bytes` are application-defined and out of scope for CIM, but they MUST be deterministic for the application that emits the step.

If `canonical_state_bytes` are not deterministic for the producing system, CIM verification results are undefined.

`step_hash` MUST be computed exactly as:

`SHA-256(UTF-8(cim_version + "\n" + root_id + "\n" + step_index + "\n" + previous_step_hash + "\n" + state_hash + "\n" + timestamp_utc))`

The resulting hash value MUST be encoded as 64 lowercase hexadecimal characters.

For the root step, `previous_step_hash` MUST equal `ZERO_HASH`.

`timestamp_utc` is a recorded field. In v0.1 it is not used for ordering, monotonicity checks, or continuity validation beyond format validation.

## 10. Continuity Verification Rules

A verifier evaluates one evidence set for one `root_id` at a time.

A verifier MUST apply the following rules in order:

1. If the evidence set contains no CIM trace steps, the verifier MUST return `UNKNOWN`.
2. Every supplied trace step MUST contain all mandatory fields with valid encodings.
3. Every supplied trace step MUST have `cim_version = 0.1`.
4. The evidence set MUST already be supplied in strictly increasing `step_index` order.
5. A verifier MUST NOT reorder the evidence set.
6. The verifier MUST recompute `step_hash` for every supplied step.
7. If the first supplied step has `step_index = 0`, its `previous_step_hash` MUST equal `ZERO_HASH`.
8. If the first supplied step has `step_index > 0`, the evidence set is a chain segment and full rooted continuity is not established by v0.1.
9. A supplied root trust anchor MUST NOT by itself establish rooted continuity when the evidence set does not include step `0`.
10. For each subsequent step, `step_index` MUST increase by exactly `1`.
11. For each subsequent step, `previous_step_hash` MUST equal the actual `step_hash` of the immediately prior supplied step.
12. All supplied steps MUST have the same `root_id`.
13. If a root trust anchor is supplied and the evidence set includes step `0`, only equality matching of `root_id` and `root_step_hash` against the supplied root step is required by v0.1.
14. If the evidence set includes step `0` but no root trust anchor is supplied, rooted continuity is not fully established by v0.1.
15. If any break condition in Section 11 is met, the verifier MUST return `BROKEN`.
16. If no break condition is met and rooted continuity is established from step `0` with a matching root trust anchor, the verifier MUST return `VERIFIED`.
17. If no break condition is met and CIM data is present, but rooted continuity is not fully established, the verifier MUST return `DEGRADED`.

A verifier MUST NOT fill missing steps, infer omitted roots, interpolate missing hashes, or repair malformed data.

## 11. Break Conditions

All break conditions in this section are evaluated only against the supplied evidence set in v0.1.

A verifier MUST return `BROKEN` if any of the following conditions is true:

1. A mandatory field is missing.
2. A mandatory field has an invalid type or invalid encoding.
3. `cim_version` is not exactly `0.1`.
4. `step_hash` does not match the recomputed value.
5. `state_hash` is not 64 lowercase hexadecimal characters.
6. `previous_step_hash` is not 64 lowercase hexadecimal characters.
7. The first supplied step has `step_index = 0` and `previous_step_hash != ZERO_HASH`.
8. A supplied non-root step has `previous_step_hash = ZERO_HASH`.
9. The evidence set is not supplied in strictly increasing `step_index` order.
10. `step_index` is duplicated.
11. `step_index` is not strictly increasing by `1`.
12. `root_id` changes within the evidence set.
13. A supplied step does not link to the actual `step_hash` of the immediately prior supplied step.
14. The evidence set contains conflicting steps for the same `root_id` and `step_index`.
15. The evidence set contains multiple distinct child steps that reference the same `previous_step_hash`.
16. A supplied root trust anchor does not match the supplied root step.
17. `timestamp_utc` does not match the required UTC format.

A break condition is terminal for that evaluation result.

## 12. Authority Inheritance Model

CIM does not create authority. CIM only determines whether previously granted
authority remains eligible to carry forward.

Authority originates outside the chain.

A relying system MUST treat a head step as continuity-equivalent to the root
only when the verifier returns `VERIFIED`.

A relying system MUST NOT treat `DEGRADED`, `BROKEN`, or `UNKNOWN` as eligible
for authority inheritance.

If continuity is broken, any subsequent continuity path MUST begin from a new
root.

A new root created after a break MUST NOT inherit previously granted authority
from the prior broken chain.

## 13. Status Model

| Status | Meaning | Protocol Effect |
| --- | --- | --- |
| `VERIFIED` | Full rooted continuity is established from step `0` to the evaluated head step, and the root trust anchor matches. | Authority inheritance is eligible. |
| `DEGRADED` | CIM data is present and internally valid for the supplied evidence, but full rooted continuity is not established. | Authority inheritance is not eligible. |
| `BROKEN` | A break condition is detected. | Authority inheritance is not eligible. |
| `UNKNOWN` | No CIM data is supplied. | Authority inheritance is not eligible. |

`DEGRADED` does not establish continuity from a root trust anchor under any
circumstance.

A chain segment, with or without a supplied root trust anchor, MUST resolve to `DEGRADED` unless a break condition is met.

A rooted continuity chain without a supplied root trust anchor MUST resolve to `DEGRADED`.

A verifier MUST determine status by this precedence order:

1. If any break condition is met, return `BROKEN`.
2. Else if full rooted continuity is established, return `VERIFIED`.
3. Else if CIM data is present, return `DEGRADED`.
4. Else return `UNKNOWN`.

## 14. Protocol Behavior

`Root Creation`

1. A producer creates a new `root_id`.
2. The producer computes `state_hash` from deterministic canonical state bytes.
3. The producer creates step `0` with `previous_step_hash = ZERO_HASH`.
4. The producer computes `step_hash` as defined in Section 9.
5. If external authority anchoring is required, a root trust anchor binds
   `root_id` to the root `step_hash`.

`Step Emission`

1. The producer reads the latest accepted step for the machine actor.
2. The producer computes the next `state_hash`.
3. The producer sets `step_index = previous.step_index + 1`.
4. The producer sets `previous_step_hash = previous.step_hash`.
5. The producer sets `timestamp_utc` in required UTC format.
6. The producer computes `step_hash`.
7. The producer appends the new step exactly once.

`Verification`

1. The verifier accepts one evidence set and an optional root trust anchor.
2. The verifier applies Section 10.
3. The verifier returns exactly one status.
4. The verifier SHOULD return a stable machine-readable reason code and deterministic diagnostic detail when status is `BROKEN` or `DEGRADED`.
5. If diagnostic output is returned, it MUST correspond to the first status-determining condition encountered in the protocol evaluation order defined in Section 10.

`Relying System Handling`

1. A relying system MUST treat `VERIFIED` as the only status for which
   authority inheritance is eligible.
2. A relying system MUST treat `DEGRADED`, `BROKEN`, and `UNKNOWN` as not
   eligible for authority inheritance.
3. Freshness, authorization policy, and business policy remain local
   responsibilities.
4. A relying system SHOULD expose verifier status and deterministic diagnostic output to developers or operators for audit and debugging purposes.

## 15. Non-Goals

CIM does not define or provide any of the following:

Identity creation, authentication, authorization policy, execution control,
payment rails, consensus systems, and a general-purpose security platform are
all out of scope for v0.1.

1. Intent inference.
2. Meaning inference.
3. AI alignment.
4. Safety guarantees.
5. Correctness guarantees.
6. Authorization or access control.
7. Policy compliance.
8. Transport security.
9. Storage replication.
10. Distributed consensus.
11. Confidentiality.
12. Economic enforcement.
13. Physical enforcement.
14. Thermodynamic enforcement.
15. Hardware attestation.
16. Browser, kernel, or operating system requirements.
17. Global uniqueness beyond local `root_id` management.
18. Recovery or repair of broken chains.

## 16. Security Considerations

CIM depends on the integrity of the root trust anchor. If the root trust anchor
is compromised, authority inheritance eligibility derived from that root is
compromised.

CIM depends on deterministic state serialization. If canonical state bytes are not deterministic, `state_hash` is not stable and continuity results are invalid.

CIM depends on SHA-256 preimage and collision resistance.

CIM does not authenticate the producer beyond local configuration. If an
attacker can write valid new steps under authority accepted by the relying
system, the chain can continue in a form that still verifies structurally.

`VERIFIED` establishes continuity only. It does not, by itself, establish
safety, legitimacy, authentication, authorization, or execution approval.

CIM does not provide confidentiality. Trace steps and hashes are integrity artifacts only.

CIM does not guarantee freshness. A relying system SHOULD persist the latest accepted head step or equivalent freshness state if rollback detection is required.

Fork detection is limited to the supplied evidence set. A verifier cannot detect hidden conflicting branches that are not present in the evaluation input.

`timestamp_utc` is a recorded value. In v0.1 it is not a trusted time-attestation mechanism.

## 17. Implementation Notes

The active v0.1 layer is software-only.

A conforming v0.1 implementation MUST use hash-linked trace steps and deterministic verification as defined in this document.

A conforming v0.1 implementation SHOULD treat machine-readable diagnostic reason codes as a stable surface within a released implementation.

Diagnostic reason codes do not affect status resolution. Status resolution is defined only by Sections 10 through 13.

If an implementation emits a reason code, it SHOULD distinguish at minimum the following condition classes:

1. No CIM data supplied.
2. Rooted continuity verified.
3. Chain segment only.
4. Root trust anchor missing.
5. Missing required field.
6. Invalid field type or invalid field encoding.
7. Unsupported CIM version.
8. Evidence ordering violation.
9. Step hash mismatch.
10. Invalid root previous hash.
11. Invalid non-root zero hash.
12. Duplicate or non-contiguous step index.
13. `root_id` change within the evidence set.
14. Previous hash link mismatch.
15. Conflicting step at a single index.
16. Fork detected in the supplied evidence set.
17. Root trust anchor mismatch.

A conforming v0.1 implementation SHOULD use a single writer per `root_id`. Multi-writer coordination is not defined in v0.1.

A conforming v0.1 implementation MAY store trace steps in a file, database table, append-only log, service event stream, or similar software storage.

A verifier MAY run locally or remotely. Verification logic MUST remain identical in either case.

Operating system hooks, kernel modules, browser integration, device attestation, remote enclave attestation, and hardware roots are out of scope for v0.1.

Energy weighting, physics-bound enforcement, and non-software continuity
anchors are out of scope for v0.1.

## 18. Future Extensions

The following areas are reserved for later specifications. They are not defined in v0.1. No conformance claim to these areas is made by this document.

1. Algorithm agility for hashes and encodings.
2. Signed trace steps and key rotation.
3. External timestamp authorities.
4. Version transition rules across CIM protocol versions.
5. Cross-system continuity handoff.
6. Multi-writer coordination models.
7. Distributed ledger replication profiles.
8. Hardware-backed trust anchors.
9. Standard transport and API profiles.
10. Extended evidence formats for fork discovery.
11. Physical or non-software continuity anchors.
