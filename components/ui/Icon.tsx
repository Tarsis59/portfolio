import { siWhatsapp, siGithub } from "simple-icons";
import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number };

const stroke = (size: number, rest: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...rest,
});

export const ArrowDownRight = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <path d="M7 7l10 10M17 9v8H9" />
  </svg>
);

export const ArrowUpRight = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export const Download = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" />
  </svg>
);

export const Sun = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </svg>
);

export const Moon = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </svg>
);

export const Mail = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);

export const Linkedin = ({ size = 18, ...rest }: Props) => (
  <svg {...stroke(size, rest)}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.2c0-1.6 1.1-2.7 2.5-2.7S17 11.6 17 13.2V17" />
  </svg>
);

const brand = (path: string, size: number, rest: SVGProps<SVGSVGElement>) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...rest}>
    <path d={path} />
  </svg>
);

export const Whatsapp = ({ size = 18, ...rest }: Props) => brand(siWhatsapp.path, size, rest);
export const Github = ({ size = 18, ...rest }: Props) => brand(siGithub.path, size, rest);
