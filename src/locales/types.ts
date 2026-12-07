export type Locale = 'en' | 'id'

export interface UiMessages {
  nav: {
    subtitle: string
    projects: string
    experience: string
    stack: string
    aboutMemoir: string
    contact: string
    downloadCv: string
    downloadCvFull: string
    downloadCvTitle: string
    cvHref: string
    cvDownloadName: string
    openMenu: string
    closeMenu: string
    mobileFooter: string
  }
  hero: {
    subtitlePrefix: string
    subtitleDelivery: string
    subtitleAnd: string
    subtitleArchitecture: string
    viewFlagshipWork: string
    readMemoir: string
    portraitCaption: string
    portraitLocation: string
  }
  projects: {
    indexLabel: string
    title: string
    description: string
    documentedSuffix: string
    moreShippedTitle: string
    clickRowHint: string
    artifactSlot: string
    rolePrefix: string
    captureSingular: string
    capturePlural: string
    caseStudyBtn: string
    systemDesignBtn: string
    liveDemoBtn: string
    repoTooltip: string
    moreSuffix: string
    openCaseStudyTooltip: string
  }
  github: {
    indexLabel: string
    contributionsSuffix: string
    activeDaysLabel: string
    bestStreakLabel: string
    activityFallbackTitle: string
    hoverPrompt: string
    contributionSingular: string
    contributionPlural: string
    onWord: string
    less: string
    more: string
    unavailableMessage: string
    viewProfileBtn: string
    months: readonly string[]
    weekdays: readonly string[]
  }
  experience: {
    indexLabel: string
    title: string
    description: string
    tabLeadership: string
    tabCreative: string
    tabAll: string
    viewCaseStudy: string
  }
  stack: {
    indexLabel: string
    title: string
    description: string
    metaRight: string
    explorePrefix: string
    exploreSuffix: string
    dailyDriversHeading: string
    primaryToolingLabel: string
    extendedEcosystemHeading: string
  }
  about: {
    indexLabel: string
    title: string
    description: string
    educationLabel: string
    competitionsLabel: string
    philosophyLabel: string
    quote: string
    interestsLabel: string
  }
  memoir: {
    badge: string
    readOnDocs: string
  }
  contact: {
    indexLabel: string
    headingLead: string
    headingAccent: string
    headingTail: string
    description: string
  }
  footer: {
    rightsAndCraft: string
  }
  status: {
    live: string
    development: string
    completed: string
  }
  theme: {
    switchToDark: string
    switchToLight: string
  }
  language: {
    switchTooltip: string
  }
  scrollToTop: {
    label: string
  }
  projectDetail: {
    backToIndex: string
    headerTag: string
    openLivePlatform: string
    adminConsole: string
    systemDesignSpec: string
    frontendRepo: string
    backendRepo: string
    githubRepo: string
    documentId: string
    roleOwnership: string
    deliveryTimeline: string
    documentation: string
    artifactsSuffix: string
    problemHeading: string
    deliverablesHeading: string
    architectureHeading: string
    topologyPrefix: string
    stageFlowLabel: string
    stagePrefix: string
    galleryHeading: string
    galleryHint: string
    downloadPdf: string
    expandCapture: string
    previousCapture: string
    nextCapture: string
    closeLightbox: string
  }
  experienceDetail: {
    backToIndex: string
    headerTag: string
    openLivePlatform: string
    githubRepo: string
    indexCode: string
    tenure: string
    domain: string
    contributionsHeading: string
    toolingHeading: string
  }
}
