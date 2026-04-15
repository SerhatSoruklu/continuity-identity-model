# What is CIM?

## One-Sentence Definition

CIM is a deterministic continuity protocol for deciding whether a changed machine
actor remains eligible to inherit previously granted authority.

## The Problem

Production systems often allow a changed machine actor to inherit previously
granted authority without structural proof of continuity, enabling silent
replacement and authority carry-forward.

A machine actor may keep the same token, role, name, or account while its code,
configuration, runtime, ownership, or deployment state changes underneath it.
Without continuity verification, old authority can continue without proof that
the changed actor remains on the same continuity path.

## Simple Analogy

CIM is like a chain-of-custody record for authority handoff.

If each handoff in the record is intact, the current actor may remain eligible
to inherit previously granted authority. If the chain is incomplete, malformed,
or broken, authority inheritance must not continue automatically.

## What CIM Does

CIM verifies continuity for authority inheritance eligibility.

It answers one question:

If this machine actor changed, does it remain eligible to inherit previously
granted authority?

## What CIM Does Not Do

CIM does not:

- identity creation
- authentication
- authorization policy
- execution control
- payment rails
- consensus systems
- general-purpose security platform

## Real-World Examples

CIM applies wherever a changed machine actor might otherwise keep authority
without proof of continuity, including:

- AI agents
- backend services
- CI/CD systems
- workflow engines
- operator bots
- payments infrastructure
- regulated automation

## Core Rule

A machine actor MUST NOT inherit previously granted authority unless its
continuity is VERIFIED.

## Current Status

CIM is currently a protocol foundation. Its first deployment profile is not yet
defined.
