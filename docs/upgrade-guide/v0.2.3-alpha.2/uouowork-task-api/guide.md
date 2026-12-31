---
kind: upgrade-guide
description: "The Uouo.work Harness API adds authenticated draft Task handoff and owner-only status reads."
---

# Uouo.work Harness Task handoff API

English | [中文](guide.zh.md)

## Change

The Uouo.work Harness API now exposes authenticated draft Task creation and owner-only status reads. Existing clients do not need changes; deployments that enable the connector need a Uouo.Work server with the matching API and Agent Task repository.

## Migration

1. Deploy the Uouo.Work server that provides `POST /api/v1/harness/tenants/:tenantId/tasks` and `GET /api/v1/harness/tenants/:tenantId/tasks/:taskId` before enabling `@deepseek-ai/dsh-uouowork` Task tools.
2. Confirm a Harness Session member can create a draft and read its status. The user must start the Task in Uouo.Work; the API does not plan or execute business work.
