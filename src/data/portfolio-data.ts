import enProfileRaw from './en/profile.yml'
import enEducationRaw from './en/education.yml'
import enCapabilitiesRaw from './en/capabilities.yml'
import enExperiencesRaw from './en/experiences.yml'
import enProjectsRaw from './en/projects.yml'

import idProfileRaw from './id/profile.yml'
import idEducationRaw from './id/education.yml'
import idCapabilitiesRaw from './id/capabilities.yml'
import idExperiencesRaw from './id/experiences.yml'
import idProjectsRaw from './id/projects.yml'

import type { Locale } from '#/locales'

export interface SocialLink {
  name: string
  url: string
  label?: string
}

export interface EducationItem {
  institution: string
  period: string
  degree?: string
  major?: string
  notes?: string
}

export interface ExperienceItem {
  id: string
  indexCode: string
  tabGroup: 'leadership' | 'creative'
  slug: string
  title: string
  role: string
  period: string
  category: 'organization' | 'committee' | 'project' | 'creative' | 'academic'
  logoUrl?: string
  summary: string
  responsibilities: string[]
  technologies: string[]
  liveUrl?: string
  adminUrl?: string
  repoUrl?: string
  gallery?: {
    title: string
    imageUrl: string
  }[]
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface TechToolItem {
  name: string
  category: 'daily' | 'other'
}

export interface TechStackData {
  title: string
  totalCount: number
  dailyDrivers: TechToolItem[]
  otherTools: TechToolItem[]
}

export interface AutobiographyItem {
  title: string
  volume: string
  author: string
  writtenYear: string
  writtenLocation: string
  coverImageUrl: string
  googleDocsUrl: string
  synopsis: string
  highlights: string[]
}

export interface CreativeMediaItem {
  id: string
  title: string
  category: string
  imageUrl: string
  description: string
}

export interface ProjectGalleryItem {
  title: string
  imageUrl: string
  caption?: string
  type?: 'image' | 'pdf'
}

export interface ArchitectureNode {
  layer: string
  detail: string
}

export interface ProjectItem {
  id: string
  code: string
  tier: 'flagship' | 'index'
  categoryLabel: string
  slug: string
  title: string
  role: string
  period: string
  category: 'web' | 'mobile' | 'system' | 'iot' | 'network'
  summary: string
  overview?: string
  keyFeatures?: string[]
  technologies: string[]
  featuredTags?: string[]
  problemStatement?: string
  architectureNodes?: ArchitectureNode[]
  gallery?: ProjectGalleryItem[]
  liveUrl?: string
  adminUrl?: string
  repoUrl?: string
  feRepoUrl?: string
  beRepoUrl?: string
  systemDesignUrl?: string
  status?: 'Live' | 'Development' | 'Completed'
}

export interface CompetitionItem {
  id: string
  title: string
  organizer: string
  year: string
  division: string
  achievement: string
  isFinalist?: boolean
  summary: string
}

export interface CapabilityPillar {
  code: string
  title: string
  subtitle: string
  items: string[]
}

export interface QuickProofItem {
  label: string
  value: string
}

export interface ProfileData {
  name: string
  headline: string
  about: string
  extendedPhilosophy: string[]
  location: string
  photoUrl: string
  badgeStatus: string
  fastFacts: QuickProofItem[]
  education: EducationItem[]
  socials: SocialLink[]
  skills: SkillCategory[]
  techStack: TechStackData
  hobbies: string[]
  featuredAutobiography: AutobiographyItem
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  competitions: CompetitionItem[]
}

interface ProfileYml {
  name: string
  headline: string
  badgeStatus: string
  location: string
  photoUrl: string
  about: string
  extendedPhilosophy: string[]
  fastFacts: QuickProofItem[]
  quickProofItems: QuickProofItem[]
  socials: SocialLink[]
  hobbies: string[]
  featuredAutobiography: AutobiographyItem
}

interface EducationYml {
  education: EducationItem[]
  competitions: CompetitionItem[]
}

interface CapabilitiesYml {
  capabilityPillars: CapabilityPillar[]
  skills: SkillCategory[]
  techStack: {
    title: string
    dailyDrivers: string[]
    otherTools: string[]
  }
}

interface ExperiencesYml {
  experiences: ExperienceItem[]
}

interface ProjectsYml {
  projects: ProjectItem[]
}

function assembleLocaleData(
  profileRaw: unknown,
  educationRaw: unknown,
  capabilitiesRaw: unknown,
  experiencesRaw: unknown,
  projectsRaw: unknown,
): {
  portfolioData: ProfileData
  quickProofItems: QuickProofItem[]
  capabilityPillars: CapabilityPillar[]
} {
  const profile = profileRaw as ProfileYml
  const education = educationRaw as EducationYml
  const capabilities = capabilitiesRaw as CapabilitiesYml
  const experiences = experiencesRaw as ExperiencesYml
  const projects = projectsRaw as ProjectsYml

  const dailyDrivers: TechToolItem[] = capabilities.techStack.dailyDrivers.map(
    (name) => ({
      name,
      category: 'daily',
    }),
  )

  const otherTools: TechToolItem[] = capabilities.techStack.otherTools.map(
    (name) => ({
      name,
      category: 'other',
    }),
  )

  return {
    portfolioData: {
      name: profile.name,
      headline: profile.headline,
      about: profile.about,
      extendedPhilosophy: profile.extendedPhilosophy,
      location: profile.location,
      photoUrl: profile.photoUrl,
      badgeStatus: profile.badgeStatus,
      fastFacts: profile.fastFacts,
      education: education.education,
      socials: profile.socials,
      skills: capabilities.skills,
      techStack: {
        title: capabilities.techStack.title,
        totalCount: dailyDrivers.length + otherTools.length,
        dailyDrivers,
        otherTools,
      },
      hobbies: profile.hobbies,
      featuredAutobiography: profile.featuredAutobiography,
      experiences: experiences.experiences,
      projects: projects.projects,
      competitions: education.competitions,
    },
    quickProofItems: profile.quickProofItems,
    capabilityPillars: capabilities.capabilityPillars,
  }
}

const dataByLocale: Record<
  Locale,
  {
    portfolioData: ProfileData
    quickProofItems: QuickProofItem[]
    capabilityPillars: CapabilityPillar[]
  }
> = {
  en: assembleLocaleData(
    enProfileRaw,
    enEducationRaw,
    enCapabilitiesRaw,
    enExperiencesRaw,
    enProjectsRaw,
  ),
  id: assembleLocaleData(
    idProfileRaw,
    idEducationRaw,
    idCapabilitiesRaw,
    idExperiencesRaw,
    idProjectsRaw,
  ),
}

export const portfolioData: ProfileData = dataByLocale.en.portfolioData
export const quickProofItems: QuickProofItem[] = dataByLocale.en.quickProofItems
export const capabilityPillars: CapabilityPillar[] =
  dataByLocale.en.capabilityPillars

export function getPortfolioData(locale: Locale = 'en'): ProfileData {
  return dataByLocale[locale].portfolioData
}

export function getQuickProofItems(locale: Locale = 'en'): QuickProofItem[] {
  return dataByLocale[locale].quickProofItems
}

export function getCapabilityPillars(
  locale: Locale = 'en',
): CapabilityPillar[] {
  return dataByLocale[locale].capabilityPillars
}

export function getExperienceBySlug(
  slug: string,
  locale: Locale = 'en',
): ExperienceItem | undefined {
  return dataByLocale[locale].portfolioData.experiences.find(
    (item) => item.slug === slug,
  )
}

export function getProjectBySlug(
  slug: string,
  locale: Locale = 'en',
): ProjectItem | undefined {
  return dataByLocale[locale].portfolioData.projects.find(
    (item) => item.slug === slug || item.id === slug,
  )
}
