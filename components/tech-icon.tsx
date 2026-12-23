import {
  siAndroid,
  siDocker,
  siGit,
  siGoogleanalytics,
  siJavascript,
  siLaravel,
  siNextdotjs,
  siNuxt,
  siPhp,
  siPinia,
  siPostgresql,
  siReact,
  siReacthookform,
  siRedux,
  siSamsung,
  siSass,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

const brand: Record<string, SimpleIcon> = {
  android: siAndroid,
  docker: siDocker,
  git: siGit,
  ga: siGoogleanalytics,
  javascript: siJavascript,
  laravel: siLaravel,
  nextjs: siNextdotjs,
  nuxt: siNuxt,
  php: siPhp,
  pinia: siPinia,
  postgresql: siPostgresql,
  react: siReact,
  rhf: siReacthookform,
  redux: siRedux,
  samsung: siSamsung,
  sass: siSass,
  shadcn: siShadcnui,
  tailwind: siTailwindcss,
  typescript: siTypescript,
  vue: siVuedotjs,
};

/* Near-black brand colours are invisible on the dark UI, so they fall back to paper. */
export function brandColor(icon: string) {
  const hex = brand[icon]?.hex;
  if (!hex) return "#c8ff3d";
  const n = parseInt(hex, 16);
  const luma = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return luma < 60 ? "#f2f1ec" : `#${hex}`;
}

export function TechIcon({ icon, className }: { icon: string; className?: string }) {
  const si = brand[icon];
  if (si) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
        <path d={si.path} />
      </svg>
    );
  }

  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (icon === "api") {
    return (
      <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden>
      <path d="M4 9h11l-3-3M20 15H9l3 3" />
    </svg>
  );
}
