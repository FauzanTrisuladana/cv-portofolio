import type { IconType } from 'react-icons'
import {
  SiGo,
  SiPostgresql,
  SiCloudflare,
  SiCaddy,
  SiDebian,
  SiGit,
  SiLinux,
  SiRust,
  SiBruno,
  SiPodman,
  SiTanstack,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiLaravel,
  SiMysql,
  SiApachekafka,
  SiApache,
  SiAstro,
  SiBun,
  SiCss,
  SiCucumber,
  SiDocker,
  SiDrizzle,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFastify,
  SiFedora,
  SiFlask,
  SiFlutter,
  SiGin,
  SiGitea,
  SiGithubactions,
  SiGooglecloud,
  SiGrafana,
  SiHono,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiMinio,
  SiNeon,
  SiCisco,
  SiNginx,
  SiOpenapiinitiative,
  SiOpenstreetmap,
  SiPandas,
  SiPhp,
  SiPostman,
  SiPrisma,
  SiPrometheus,
  SiPython,
  SiReact,
  SiRedhat,
  SiScikitlearn,
  SiShadcnui,
  SiSolidity,
  SiSupabase,
  SiSwagger,
  SiTensorflow,
  SiVercel,
  SiVuedotjs,
  SiWordpress,
  SiKotlin,
  SiPusher,
  SiFigma,
  SiObsstudio,
  SiGithub,
  SiNotion,
  SiTrello,
  SiGooglesheets,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { Code2 } from 'lucide-react'

export interface TechIconProps {
  name: string
  className?: string
}

// Map tool name to official Simple Icons component
const iconMap: Partial<Record<string, IconType>> = {
  // Core Stack / Daily Drivers
  go: SiGo,
  sqlc: SiGo,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  cloudflare: SiCloudflare,
  caddy: SiCaddy,
  debian: SiDebian,
  git: SiGit,
  linux: SiLinux,
  rustfs: SiRust,
  rust: SiRust,
  bruno: SiBruno,
  podman: SiPodman,
  'tanstack start': SiTanstack,
  tanstack: SiTanstack,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  'next.js': SiNextdotjs,
  'tailwind css': SiTailwindcss,
  tailwind: SiTailwindcss,
  laravel: SiLaravel,
  mysql: SiMysql,

  // Other Tools & Ecosystem
  'apache kafka': SiApachekafka,
  kafka: SiApachekafka,
  apache2: SiApache,
  apache: SiApache,
  astro: SiAstro,
  bun: SiBun,
  css: SiCss,
  cucumber: SiCucumber,
  docker: SiDocker,
  drizzle: SiDrizzle,
  expo: SiExpo,
  expressjs: SiExpress,
  express: SiExpress,
  fastapi: SiFastapi,
  fastify: SiFastify,
  fedora: SiFedora,
  flask: SiFlask,
  flutter: SiFlutter,
  gherkin: SiCucumber,
  gin: SiGin,
  gitea: SiGitea,
  'github actions': SiGithubactions,
  'go fiber': SiGo,
  'google cloud': SiGooglecloud,
  gcp: SiGooglecloud,
  goose: SiGo,
  grafana: SiGrafana,
  hono: SiHono,
  html: SiHtml5,
  java: FaJava,
  javascript: SiJavascript,
  joblib: SiPython,
  junit: SiJunit5,
  minio: SiMinio,
  neon: SiNeon,
  networking: SiCisco,
  nginx: SiNginx,
  openapi: SiOpenapiinitiative,
  openstreetmap: SiOpenstreetmap,
  pandas: SiPandas,
  php: SiPhp,
  postgis: SiPostgresql,
  postman: SiPostman,
  prisma: SiPrisma,
  prometheus: SiPrometheus,
  python: SiPython,
  'react native': SiReact,
  react: SiReact,
  'red hat': SiRedhat,
  'scikit-learn': SiScikitlearn,
  'shadcn/ui': SiShadcnui,
  shadcn: SiShadcnui,
  solidity: SiSolidity,
  supabase: SiSupabase,
  swagger: SiSwagger,
  tensorflow: SiTensorflow,
  vercel: SiVercel,
  'vue.js': SiVuedotjs,
  vuejs: SiVuedotjs,
  vue: SiVuedotjs,
  wordpress: SiWordpress,
  kotlin: SiKotlin,
  'pusher / websocket': SiPusher,
  pusher: SiPusher,
  reverb: SiPusher,
  figma: SiFigma,
  'adobe illustrator / figma': SiFigma,
  'obs studio': SiObsstudio,
  'github projects': SiGithub,
  trello: SiTrello,
  notion: SiNotion,
  spreadsheet: SiGooglesheets,
  'google sheets': SiGooglesheets,
  'go (golang)': SiGo,
  'laravel / php': SiLaravel,
  'restful apis': SiOpenapiinitiative,
  'linux (debian)': SiLinux,
  'git / ci-cd': SiGit,
}

export function TechIcon({
  name,
  className = 'size-4 shrink-0',
}: TechIconProps) {
  const norm = name.toLowerCase().trim()
  const IconComponent = iconMap[norm]

  if (IconComponent) {
    return <IconComponent className={className} />
  }

  // Fallback for special or unmapped items like Monad
  if (norm === 'monad') {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    )
  }

  return <Code2 className={className} />
}
