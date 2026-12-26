# printmarkers — Agent & System Manifest

1. Core Purpose & Scope
- Primary Goal: Define core capabilities, external connectors, and execution guardrails for `printmarkers`.
- Consolidator Link: Synced with `InnoventiveLLC/gas-ai-consolidator`.
- Protected Branch: `main` (Never push unreviewed AI changes directly).

2. Functionality Abilities
- Entry Points: Inspect root scripts and manifest files before proposing edits.
- Shared Libraries: Reuse centralized helpers from `gas-ai-consolidator` instead of duplicating code.

3. Connectivity & Integrations
- Inbound Triggers: Manual runs, GitHub Actions, or MCP tool calls.
- Outbound APIs: GitHub REST/GraphQL, Google Workspace / Apps Script services.
- Secrets Management: Store credentials in `PropertiesService` or GitHub Secrets—never hardcode.

4. Thinking & Execution Tiers
- Low / Fast Tier: Formatting, documentation updates, routine log parsing.
- Medium Tier: Single-module feature updates and API wrapper additions.
- High / Deep Reasoning Tier: Cross-file refactoring, schema migrations, and auth/security flows.

5. Guardrails & Verification
- Branch Rule: Write all generated updates to a feature branch and open a Pull Request against `main`.
