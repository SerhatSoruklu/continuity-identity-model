# cim-core

TypeScript conformance implementation for CIM v0.1.

Normative truth remains the repository root specification and the canonical
vector corpus. This package is an implementation target for those sources.

## Scope

This package verifies:

- step validation
- chain verification
- break detection
- status resolution
- canonical test vector execution

This package does not provide:

- product surfaces
- storage
- network access
- policy logic
- observability
- runtime integration

## Public API

```ts
export function verifyChain(input: {
  evidence_set: TraceStep[];
  root_trust_anchor?: RootTrustAnchor;
}): VerificationResult;
```

`VerificationResult` includes `status`, `reason_code`, and `break_index`.
Current package builds also include deterministic diagnostic detail and
evaluation metadata. Those additional fields are implementation-specific and do
not change CIM core status behavior.

## Running Conformance

Run the full package test suite:

```bash
npm test
```

Run only the canonical vector suite:

```bash
npm run test:vectors
```
