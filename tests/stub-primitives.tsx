/** Test-only stand-ins for the shared primitives the seat renders through. */
import type { ReactNode } from 'react'

/** Props every stub icon accepts; only the class name reaches the DOM. */
interface IconProps { className?: string; size?: number }

/** One stub icon factory, keyed by the primitive it replaces. */
const icon = (name: string) => function StubIcon({ className }: IconProps) {
  return <span data-icon={name} className={className} />
}

export const IconCheckOutlineRegular = icon('check')
export const IconChevronDownOutlineRegular = icon('chevron-down')
export const IconChevronRightOutlineRegular = icon('chevron-right')
export const IconDataOutlineRegular = icon('data')
export const IconRefreshOutlineRegular = icon('refresh')
export const IconUsersOutlineRegular = icon('users')
export const IconWarningOutlineRegular = icon('warning')

/** @returns the state marker the seat asserts on. */
export function StateDot({ state }: { state: string }) {
  return <span data-state-dot={state} />
}

/** @returns the banner text as an alert, without the real fade lifecycle. */
export function Toast({ text }: { text: string; icon?: ReactNode; anchor?: unknown; onDone: () => void }) {
  return <div role="alert">{text}</div>
}

/** @returns the anchor unchanged, annotated with the label it would show. */
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return <span data-tooltip={label}>{children}</span>
}

/** @returns the modal chrome the seat expects, without the real portal/focus layer. */
export function Modal({ open, onClose, title, description, closeLabel, footer }: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  closeLabel: string
  footer?: ReactNode
}) {
  if (!open) return null
  return (
    <div role="dialog" aria-label={title}>
      <h2>{title}</h2>
      {description !== undefined && <p>{description}</p>}
      {footer}
      <button type="button" aria-label={closeLabel} onClick={onClose}>x</button>
    </div>
  )
}

/** @returns a token-free button that exposes its variant to the assertions. */
export function Button({ variant, children, onClick, disabled, 'data-modal-autofocus': autofocus }: {
  variant?: string
  children?: ReactNode
  onClick?: () => void
  disabled?: boolean
  'data-modal-autofocus'?: string
}) {
  return (
    <button type="button" data-variant={variant} data-modal-autofocus={autofocus} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
