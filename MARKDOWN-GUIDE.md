# Markdown Guide

This repository uses standard Markdown headings and aims to stay clean under `markdownlint`.

## Required Rules

1. The first line of every Markdown file MUST be a top-level heading.
2. Do not use bold or italic text as a fake heading.
3. Use real heading syntax: `#`, `##`, `###`.
4. When a new markdownlint rule appears during work, fix it in the file
   being edited.
5. When a new markdownlint rule appears during work, add it to the recurring
   rules list in this file.

## Recurring Rules List

### MD041

`first-line-heading` / `first-line-h1`

Requirement:
The first line in a Markdown file must be a level-1 heading.

Repository rule:
Start every new `.md` file with exactly one `#` heading on line 1.

### MD036

`no-emphasis-as-heading`

Requirement:
Do not use emphasis such as `**bold**` or `_italic_` as a heading substitute.

Repository rule:
If text is acting as a section title, convert it to a real Markdown heading.

### MD013

`line-length`

Requirement:
Lines should stay within the configured width.

Repository rule:
Do not rewrite protocol or governance text just to satisfy a strict column
limit. Wrap lines when it improves readability, but prefer stable wording over
aggressive reflow.

### MD032

`blanks-around-lists`

Requirement:
Lists should be surrounded by blank lines.

Repository rule:
Insert one blank line before and after a list unless it is already inside a
structure that defines its spacing.

## Authoring Checklist

Before finishing a Markdown edit:

1. Confirm line 1 is an `#` heading.
2. Confirm no section title is written as bold-only text.
3. Confirm section hierarchy uses real headings.
4. If a new markdownlint rule was encountered, add a short entry for it under
   `Recurring Rules List`.

## Update Procedure

When a future agent or contributor encounters a new Markdown lint failure:

1. Fix the lint issue in the edited file.
2. Add the rule code and repository-specific rule to this guide.
3. Keep the rule description short and operational.
