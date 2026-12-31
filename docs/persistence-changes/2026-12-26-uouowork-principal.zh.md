---
description: "记录持久化类型更改及其兼容性确认。"
kind: persistence-change
---

# 2026-12-26-uouowork-principal

[English](2026-12-26-uouowork-principal.md) | 中文

## 概述

在持久化的 user 与 retry 消息来源中加入 Uouo.work 用户 principal 类型。

## 目录

- [声明](#declaration)
- [兼容性](#compatibility)
- [验证](#verification)
- [开发备注](#dev-note)

<a id="declaration"></a>
## 声明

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
## 兼容性

Session v4 消息来源仍由既有的 user 或 retry kind 标识。新增 principal 类型是 JSON 元数据，不含凭据；v4 接纳校验要求来源 kind 非空，并保留其余来源字段。不认识此 principal 类型的读取方会将其保留为不透明来源数据；provider 投影只使用消息 role 与 content。新读取方仍可读取缺少 principal 的旧记录；按前序记录约定，缺少 principal 表示 Host owner。这些来源字段的扩展不改变模型可见输入，也不要求提升 Session 格式版本。

<a id="verification"></a>
## 验证

pnpm run test packages/api/session-controller/tests/remote-access.host.spec.ts packages/subagent/subagent/tests/control.spec.ts packages/api/session-controller/tests/session-cold.host.spec.ts packages/session/session-format-catalog/tests/catalog.spec.ts：4 个文件、89 个测试通过。

<a id="dev-note"></a>
## 开发备注

无。
