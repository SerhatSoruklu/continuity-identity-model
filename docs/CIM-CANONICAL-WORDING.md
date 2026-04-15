# CIM Canonical Wording

## Locked Definition

CIM is a deterministic continuity protocol for deciding whether a changed machine
actor remains eligible to inherit previously granted authority.

## Locked Problem Statement

Production systems often allow a changed machine actor to inherit previously
granted authority without structural proof of continuity, enabling silent
replacement and authority carry-forward.

## Locked Scope Definition

CIM owns continuity-gated authority for machine actors. CIM decides only whether
a changed machine actor remains eligible to inherit previously granted
authority based on continuity.

## Locked Non-Goals

CIM does not:

- identity creation
- authentication
- authorization policy
- execution control
- payment rails
- consensus systems
- general-purpose security platform

## Locked Status Interpretation

- `VERIFIED` -> authority inheritance is eligible
- `DEGRADED` / `BROKEN` / `UNKNOWN` -> authority inheritance is not eligible

## Wording Control Rule

No alternative phrasings are allowed for the locked definition in canonical CIM
documents.

Use only the locked definition exactly as written in this document.

Do not substitute synonyms, shorten the sentence, expand the sentence, or
reframe CIM outside the locked scope definition.
