import type { ComponentType, SVGProps } from 'react'

export type EcosystemCustomIcon = ComponentType<SVGProps<SVGSVGElement>>

const ICON_PROPS = {
  'aria-hidden': true,
  fill: 'none',
  focusable: 'false',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 1.7,
  viewBox: '0 0 24 24',
} as const

export function RestfulApisIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <circle cx="5" cy="7" r="2" />
      <circle cx="19" cy="7" r="2" />
      <circle cx="5" cy="17" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M7 7h10M7 17h10M12 7v10" />
      <path d="m14 14-2 3-2-3" />
    </svg>
  )
}

export function RagPipelinesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M4.5 4.5h8l3 3v4.25" />
      <path d="M12.5 4.5v3h3M7 10h5M7 13h3.5" />
      <path d="M4.5 4.5v13h5" />
      <circle cx="16.5" cy="16.5" r="3" />
      <path d="m18.75 18.75 2 2M10 18h2.5" />
    </svg>
  )
}

export function SkillsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <rect width="6" height="6" x="4" y="4" rx="1.5" />
      <rect width="6" height="6" x="14" y="4" rx="1.5" />
      <rect width="6" height="6" x="4" y="14" rx="1.5" />
      <path d="M17 14v6M14 17h6" />
    </svg>
  )
}

export function AgenticWorkflowsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="19" cy="18" r="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M7 12h3M14 11l3.5-3.5M14 13l3.5 3.5" />
      <path d="m15.5 6.5 2 .5-.5 2M15.5 17.5l2-.5-.5-2" />
    </svg>
  )
}

export function HarnessEngineeringIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M12 3.5 19 6v5.5c0 4.25-2.75 7.25-7 9-4.25-1.75-7-4.75-7-9V6z" />
      <path d="M9 8v7M15 8v7M9 10.5h6M9 13h6" />
    </svg>
  )
}

export function CodexIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="m8.5 7-4 5 4 5M15.5 7l4 5-4 5M13.5 5l-3 14" />
    </svg>
  )
}
