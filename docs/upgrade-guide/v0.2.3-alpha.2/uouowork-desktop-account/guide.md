---
kind: upgrade-guide
description: "Desktop sign-in and tenant model selection move from DeepSeek Account to Uouo.work."
---

# Uouo.work replaces Desktop account sign-in

English | [中文](guide.zh.md)

## Change

Desktop now signs in with a Uouo.work account and uses its active tenant for new Harness Sessions. The `deepseek-account` login and model route are removed from the Desktop bundle. DeepSeek API Key and user-configured third-party model routes remain available. An older Harness Session without a tenant binding can show the active tenant's models in its model picker; explicitly selecting one binds that Session to the tenant. Uouo Edge conversation history is not imported.

## Migration

1. Start the updated Desktop app and sign in with your Uouo.work account.
2. Select an active tenant in the account menu. Choose a tenant AI Service Center model in Models, or keep using a configured third-party provider.
3. Start a new Harness task, or open the model picker in an older unbound task and explicitly select a Uouo model to bind that task to the active tenant. A model picker read alone does not bind it.
4. If a custom `cordis.patch.yml` references `@deepseek-ai/dsh-deepseek-account`, `@deepseek-ai/dsh-llm-deepseek-account`, or `llm-deepseek-account`, remove those rows and use the Uouo.work Desktop profile. Keep `llm-deepseek` for DeepSeek API Key access.
5. To confirm migration, check that the account menu shows the Uouo.work identity and tenant, then select a tenant model in a new or older task.
