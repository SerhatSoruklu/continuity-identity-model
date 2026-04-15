# CIM Direction Memo

## Title

CIM Direction Memo

## Locked Thesis

CIM owns continuity-gated authority for machine actors.

CIM is a deterministic continuity protocol for deciding whether a changed
machine actor remains eligible to inherit previously granted authority.

## Problem Definition

Production systems often allow a changed machine actor to inherit previously
granted authority without structural proof of continuity, enabling silent
replacement and authority carry-forward.

This creates two immediate failures:

- silent replacement
- authority carry-forward without proof

## Scope

CIM is limited to:

- machine actors only
- continuity only
- authority inheritance eligibility only

## Non-Goals

CIM does not:

- identity creation
- authentication
- authorization policy
- execution control
- payment rails
- consensus systems
- general-purpose security platform

## Threat Model

CIM addresses continuity failures in which a machine actor changes but continues
to inherit previously granted authority without proof of continuity.

Primary scenarios:

- unauthorized change with inherited authority
- rollback scenarios
- hidden mutation scenarios

## Operational Model

- `VERIFIED` -> authority inheritance is eligible
- `DEGRADED` / `BROKEN` / `UNKNOWN` -> authority inheritance is not eligible

Enforcement is external to CIM.

## First Use Case

The first use case is continuity-gated authority for:

- AI agents
- backend services
- deployment controllers

## Enforcement Points

High-leverage enforcement points include:

- gateways
- runtimes
- CI/CD systems
- orchestrators

## Why It Matters

If continuity is not verified, systems can continue granting authority to a
changed machine actor without proof that it remains on the same continuity
path.

That increases:

- security incident risk
- operational audit cost
- manual verification cost
- financial exposure in automated systems

## Roadmap Overview

The next step is CIM-P1.

CIM-P1 will define the first deployment profile without changing CIM core
semantics or status behavior.
