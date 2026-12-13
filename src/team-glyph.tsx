/**
 * Two-person glyph for the Agent Teams switch: a plain outline while Team mode
 * is off and a solid silhouette while it is on, mirroring the Codex fast-mode
 * toggle's outline/filled pair. Drawn locally because the shared icon set has
 * no filled users glyph.
 */

/** Props of {@link TeamGlyph}. */
export interface TeamGlyphProps {
  /** Whether to render the solid state. */
  readonly filled: boolean
  /** Rendered edge length in px; the glyph is square. */
  readonly size?: number
  /** Extra class for layout placement. */
  readonly className?: string
}

/**
 * Render the Agent Teams switch glyph.
 * @param props - outline/solid choice, edge length, and placement class.
 * @returns an aria-hidden SVG carrying `data-filled` for tests and styling.
 */
export function TeamGlyph({ filled, size = 18, className }: TeamGlyphProps) {
  return (
    <svg
      className={className}
      data-filled={filled ? '' : undefined}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      {filled
        ? (
          <g fill="currentColor">
            <circle cx="11.1" cy="4.95" r="1.75" />
            <path d="M11.1 8.85c2.05 0 3.7 1.75 3.7 4.05 0 .32-.26.58-.58.58h-2.18c.14-.4.22-.83.22-1.28 0-1.35-.6-2.55-1.55-3.35Z" />
            <circle cx="5.4" cy="5.35" r="2.2" />
            <path d="M5.4 8.55c2.35 0 4.25 2.1 4.25 4.7 0 .3-.24.55-.55.55H1.7c-.31 0-.55-.25-.55-.55 0-2.6 1.9-4.7 4.25-4.7Z" />
          </g>
        )
        : (
          <g fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11.1" cy="4.95" r="1.75" />
            <path d="M9.5 9.15c1.95.1 3.5 1.7 3.5 3.7" />
            <circle cx="5.4" cy="5.35" r="2.2" />
            <path d="M1.85 13.4c0-2.45 1.65-4.3 3.55-4.3s3.55 1.85 3.55 4.3" />
          </g>
        )}
    </svg>
  )
}
