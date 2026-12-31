// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { brandString } from '@deepseek-ai/dsh-brand'
import type { UouoTenantId, UouoUserId } from '@deepseek-ai/dsh-uouowork-account/types'
import type { WorkspaceHeaderControlsProps } from '../src/client/WorkspaceHeaderControls.tsx'
import { WorkspaceHeaderControls } from '../src/client/WorkspaceHeaderControls.tsx'
import type { UouoAccountUiState } from '../src/client/account-ui.ts'
import { zh } from '../src/client/locales.ts'

afterEach(cleanup)

it('shows the Office and Agent modes in order with the reference icons', () => {
  const account: UouoAccountUiState = {
    snapshot: { status: 'signed-out', user: null, tenants: [], activeTenantId: null, attempt: null },
    loading: false, logoutPending: false, error: null, avatarError: null, loginRequest: null, avatarSrc: null,
  }
  const props = {
    ...({} as WorkspaceHeaderControlsProps),
    compact: false,
    useAccount: <T,>(select: (value: UouoAccountUiState) => T): T => select(account),
    isDesktop: true,
    switchTenant: async () => {},
    openOffice: async () => {},
    retryTenants: async () => {},
    t: (key: string) => zh[key as keyof typeof zh] ?? key,
  } satisfies WorkspaceHeaderControlsProps

  const { container } = render(<WorkspaceHeaderControls {...props} />)
  const modeGroup = screen.getByRole('group', { name: '当前模式: Agent 模式' })
  expect(modeGroup.textContent).toBe('办公模式Agent 模式')
  expect(container.querySelector('[data-icon="dsw-icon-briefcase-outline-regular"]')).not.toBeNull()
  expect(container.querySelector('[data-icon="dsw-icon-sparkle-regular"]')).not.toBeNull()
  expect(container.querySelector('span[class*="groupDivider"]')).toBeNull()
})

it('places the group divider between the tenant switcher and the mode switch when signed in', () => {
  const account: UouoAccountUiState = {
    snapshot: {
      status: 'signed-in',
      user: { id: brandString<UouoUserId>('user-1'), email: 'user@example.com', name: 'u2' },
      tenants: [{
        tenantId: brandString<UouoTenantId>('tenant-1'),
        name: '中国电信',
        tenantSlug: 'uouo.work',
        role: 'owner',
        status: 'active',
      }],
      activeTenantId: brandString<UouoTenantId>('tenant-1'),
      attempt: null,
    },
    loading: false, logoutPending: false, error: null, avatarError: null, loginRequest: null, avatarSrc: null,
  }
  const props = {
    ...({} as WorkspaceHeaderControlsProps),
    compact: false,
    useAccount: <T,>(select: (value: UouoAccountUiState) => T): T => select(account),
    isDesktop: false,
    switchTenant: async () => {},
    openOffice: async () => {},
    openPlatformPage: async () => '',
    retryTenants: async () => {},
    t: (key: string) => zh[key as keyof typeof zh] ?? key,
  } satisfies WorkspaceHeaderControlsProps

  const { container } = render(<WorkspaceHeaderControls {...props} />)
  const divider = container.querySelector<HTMLSpanElement>('span[class*="groupDivider"]')
  if (divider === null) throw new Error('Group divider was not rendered')
  expect(divider.getAttribute('aria-hidden')).toBe('true')

  const tenantTrigger = container.querySelector('button[aria-haspopup="menu"]')
  if (tenantTrigger === null) throw new Error('Tenant switcher trigger was not rendered')
  const modeGroup = screen.getByRole('group', { name: '当前模式: Agent 模式' })
  expect(tenantTrigger.compareDocumentPosition(divider) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  expect(divider.compareDocumentPosition(modeGroup) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})
