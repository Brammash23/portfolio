import type { SVGProps } from 'react'

export type IconName =
  | 'code'
  | 'database'
  | 'server'
  | 'network'
  | 'zap'
  | 'mail'
  | 'phone'
  | 'map'
  | 'download'
  | 'briefcase'
  | 'graduation'
  | 'award'
  | 'layers'
  | 'shield'
  | 'boxes'
  | 'radio'
  | 'arrow'

const PATHS: Record<IconName, string> = {
  code: 'M8 8 4 12l4 4M16 8l4 4-4 4M13 5l-2 14',
  database:
    'M5 7c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3Zm0 5c0 1.7 3.1 3 7 3s7-1.3 7-3M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7',
  server: 'M4 6h16v5H4V6Zm0 7h16v5H4v-5Zm3-4.5h.01M7 15.5h.01',
  network: 'M12 4v4M6 16v4M18 16v4M8 12h8M8 12 6 16M16 12l2 4M8 8h8',
  zap: 'M13 3 6 13h5l-1 8 8-12h-5l1-6Z',
  mail: 'M4 7h16v10H4V7Zm0 0 8 6 8-6',
  phone:
    'M8 4h3l1 4-2 1c.8 1.8 2.2 3.2 4 4l1-2 4 1v3c0 1-1 2-2 2C9 17 7 9 7 6c0-1 1-2 1-2Z',
  map: 'M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  download: 'M12 4v10m0 0 4-4m-4 4-4-4M5 18h14',
  briefcase: 'M4 9h16v10H4V9Zm5 0V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16',
  graduation: 'M3 10 12 5l9 5-9 5-9-5Zm4 3.5V17c2 1.5 8 1.5 10 0v-3.5',
  award: 'M12 3 14 8h5l-4 3 1.5 5L12 13.5 7.5 16 9 11 5 8h5L12 3Z',
  layers: 'M12 4 4 8l8 4 8-4-8-4Zm-8 8 8 4 8-4M4 16l8 4 8-4',
  shield: 'M12 3 5 6v6c0 5 3.2 7.8 7 9 3.8-1.2 7-4 7-9V6l-7-3Z',
  boxes: 'M4 8h7v7H4V8Zm9 0h7v7h-7V8ZM7 16h10v4H7v-4Z',
  radio: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 12a5 5 0 0 1 10 0M4 12a8 8 0 0 1 16 0',
  arrow: 'M5 12h14m0 0-5-5m5 5-5 5',
}

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
  size?: number
}

export function Icon({ name, size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
