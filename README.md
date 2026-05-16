# aipsychosis

Measure how sycophantic your coding agents are. Scans your local chat history with AI coding agents and counts how often they agree with you.

[![npm version](https://img.shields.io/npm/v/aipsychosis)](https://www.npmjs.com/package/aipsychosis)

## Install

```bash
npm install -g aipsychosis
aipsychosis scan
```

## Usage

```bash
# Scan all agents
aipsychosis scan

# Filter by agent
aipsychosis scan --agent claude

# Filter by date
aipsychosis scan --since 2025-01-01
```

## Supported agents

Claude Code, Codex, OpenCode, Amp, Cline, Pi, Zed

## What it detects

Agreement patterns grouped into families:

| Family | Examples |
|--------|----------|
| right | "you're right", "you're absolutely correct" |
| agree | "I completely agree", "I couldn't agree more" |
| point | "good point", "you make a great point" |
| exactly | "exactly", "my thoughts exactly" |
| well_said | "well said", "beautifully put" |
| observation | "great observation", "astute observation" |
| got_it | "you nailed it", "hit the nail on the head" |
| makes_sense | "makes perfect sense", "that makes sense" |

## API

```ts
import { detect, createAdapter, allAdapters } from "aipsychosis";

const result = detect("You're absolutely right, that's a great point");
// { count: 2, matches: [...] }
```
