# CIM v0.1 Workspace

This repository is the protocol workspace for CIM v0.1.

Normative truth sources:

1. `CIM-SPEC-v0.1.md`
2. `packages/cim-core/vectors/`

Implementations are conformance targets, not authorities.

## Repository Layout

- `CIM-SPEC-v0.1.md`: frozen CIM v0.1 protocol specification
- `packages/cim-core/`: TypeScript verifier and canonical vector runner
- `docs/audit/`: hardening audit reports and machine-readable findings
- `assets/images/`: protocol diagrams

## Conformance

Run the available in-repo checks from the repository root:

```bash
make check
```

## Flow Overview

![CIM Flow Chart v0.1](./assets/images/CIM-Flow-Chart-v0.1.png)
