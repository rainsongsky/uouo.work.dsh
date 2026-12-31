---
description: "Records a persistence type transition and its compatibility acknowledgement."
kind: persistence-change
---

# 2026-12-26-uouowork-principal

English | [中文](2026-12-26-uouowork-principal.zh.md)

## Summary

Adds the Uouo.work user principal variant to persisted user and retry message sources.

## Table of Contents

- [Declaration](#declaration)
- [Compatibility](#compatibility)
- [Verification](#verification)
- [Dev Note](#dev-note)

<a id="declaration"></a>
## Declaration

```yaml persistence-change
schemaVersion: 1
id: 2026-12-26-uouowork-principal
baseline: false
changes:
  - root: "event:agent/inbox/spliced"
    previous: "2026-11-25-latest-reminder-source"
    after: "c58d88bab1021dffc27c4156baa2f7246154cb423b0c40f32dfd781d6c38603e"
    decision: same-version
  - root: "event:developer/message"
    previous: "2026-11-25-latest-reminder-source"
    after: "d8c893959dcc6c87f8a1dabf26b8351b67346215c4f4317f2626019e1cbd8596"
    decision: same-version
  - root: "event:session/title-llm-request"
    previous: "2026-11-25-latest-reminder-source"
    after: "ea505c71bd64b27b59a78d30ca4a06acc3d91cefe1afaebfc336ae4fac47125f"
    decision: same-version
  - root: "event:user/message"
    previous: "2026-11-25-latest-reminder-source"
    after: "4a7896491420a6ffc9037194c54269440065783e92864d51be4bcceb13a11df4"
    decision: same-version
```

<a id="compatibility"></a>
## Compatibility

The Session v4 message source remains identified by its existing user or retry kind. The new principal variant is JSON metadata with no credential; v4 admission requires a nonempty source kind and preserves the remaining source fields. Readers that do not know this principal variant retain it as opaque source data, while provider projection uses message role and content only. New readers continue to read older records where principal is absent; as established by the predecessor record, absence means the Host owner. These source additions do not alter model-visible input or require a Session format version change.

<a id="verification"></a>
## Verification

pnpm run test packages/api/session-controller/tests/remote-access.host.spec.ts packages/subagent/subagent/tests/control.spec.ts packages/api/session-controller/tests/session-cold.host.spec.ts packages/session/session-format-catalog/tests/catalog.spec.ts: 4 files and 89 tests passed.

<a id="dev-note"></a>
## Dev Note

None.
