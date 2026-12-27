import { z } from 'zod'

export const durationUnitSchema = z.enum(['ms', 's', 'min'])

export const metricValueSchema = z.object({
  value: z.number().nonnegative(),
  unit: durationUnitSchema,
  display: z.string().optional(),
  range: z
    .object({
      min: z.number().nonnegative(),
      max: z.number().nonnegative(),
    })
    .optional(),
  under: z.boolean().optional(),
})

export const profileSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  headlineSkills: z.string().min(1),
  location: z.object({
    city: z.string().min(1),
    country: z.string().min(1),
  }),
  openTo: z.object({
    status: z.boolean(),
    label: z.string().min(1),
    targets: z.array(z.string().min(1)).min(1),
  }),
  summary: z.string().min(1),
  summaryLong: z.string().min(1),
  strongestArea: z.string().min(1),
  currentlyBuilding: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    stack: z.array(z.string()).min(1),
  }),
  links: z.object({
    github: z.string().url(),
    email: z.string().min(1),
    linkedin: z.string().min(1),
    phone: z.string().min(1),
    resumePdf: z.string().min(1),
  }),
  seo: z.object({
    defaultTitle: z.string().min(1),
    defaultDescription: z.string().min(1),
    siteUrl: z.string().min(1),
    ogImage: z.string().min(1),
  }),
  selfReportedFootnote: z.string().min(1),
  codeDisclaimer: z.string().min(1),
  education: z.object({
    school: z.string().min(1),
    location: z.string().min(1),
    program: z.string().min(1),
    startDate: z.string().min(1),
    endDate: z.string().min(1),
    cgpa: z.string().min(1),
  }),
  certifications: z
    .array(
      z.object({
        name: z.string().min(1),
        issuer: z.string().min(1),
        url: z.string().url(),
      }),
    )
    .min(1),
})

export const achievementSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  before: metricValueSchema.nullable(),
  after: metricValueSchema,
  caseStudySlug: z.string().min(1),
  scaleTags: z.array(z.string()).default([]),
  notes: z.string().optional(),
})

export const achievementsFileSchema = z.object({
  scaleChips: z.array(z.string()).min(1),
  items: z.array(achievementSchema).min(1),
})

export const experienceAchievementSchema = z.object({
  id: z.string().min(1),
  headline: z.string().min(1),
  problem: z.string().min(1),
  action: z.string().min(1),
  result: z.string().min(1),
  caseStudySlug: z.string().optional(),
})

export const experienceSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  isCurrent: z.boolean(),
  title: z.string().min(1),
  company: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().nullable(),
  location: z.string().min(1),
  stack: z.array(z.string()).min(1),
  products: z.array(z.string()).default([]),
  summary: z.string().min(1),
  achievements: z.array(experienceAchievementSchema).default([]),
  notes: z.string().optional(),
})

export const experienceFileSchema = z.object({
  entries: z.array(experienceSchema).min(1),
})

export const depthSchema = z.enum(['production', 'professional-growing', 'familiar'])

export const expertiseItemSchema = z.object({
  name: z.string().min(1),
  depth: depthSchema,
  caseStudySlugs: z.array(z.string()).default([]),
})

export const expertiseGroupSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  items: z.array(expertiseItemSchema).min(1),
})

export const askMeAboutSchema = z.object({
  question: z.string().min(1),
  caseStudySlug: z.string().min(1),
})

export const expertiseFileSchema = z.object({
  groups: z.array(expertiseGroupSchema).min(1),
  askMeAbout: z.array(askMeAboutSchema).min(1),
})

export const projectStatusSchema = z.enum([
  'completed',
  'in-progress',
  'planned',
  'professional-work',
])

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  purpose: z.string().min(1),
  stack: z.array(z.string()).min(1),
  status: projectStatusSchema,
  completedItems: z.array(z.string()).default([]),
  plannedItems: z.array(z.string()).default([]),
  designDecisions: z.array(z.string()).default([]),
  repoUrl: z.string().min(1).nullable(),
  caseStudySlug: z.string().optional(),
  professionalLabel: z.string().optional(),
})

export const projectsFileSchema = z.object({
  items: z.array(projectSchema).min(1),
})

export const articleCategorySchema = z.enum([
  'PostgreSQL',
  'SQL Optimization',
  'Laravel',
  'C# / .NET',
  'Backend Architecture',
  'System Design',
  'Performance Engineering',
])

export const articleSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  category: articleCategorySchema,
  description: z.string().min(1),
  publishedAt: z.string().min(1),
  tags: z.array(z.string()).default([]),
  content: z.string().min(1),
  featured: z.boolean(),
})

export const articlesFileSchema = z.object({
  items: z.array(articleSchema),
})

export const caseStudyDecisionSchema = z.object({
  decision: z.string().min(1),
  alternativesRejected: z.array(z.string()).default([]),
})

export const caseStudyDiagramSchema = z.enum([
  'n1',
  'crm',
  'export-pipeline',
  'outbox-cursor',
  'idempotency',
  'inventory-lock',
  'lan-hub',
])

export const caseStudySchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  priority: z.number().int().positive(),
  featured: z.boolean(),
  role: z.string().min(1),
  scope: z.string().min(1),
  stack: z.array(z.string()).min(1),
  headlineResult: z.string().min(1),
  teaser: z.string().min(1),
  relatedAchievementIds: z.array(z.string()).default([]),
  sections: z.object({
    problem: z.string().min(1),
    businessContext: z.string().min(1),
    previousImplementation: z.string().min(1),
    investigation: z.string().min(1),
    architectureNotes: z.string().min(1),
    decisions: z.array(caseStudyDecisionSchema).default([]),
    databaseConsiderations: z.string().min(1),
    outcome: z.object({
      text: z.string().min(1),
      selfReported: z.literal(true),
      exportVsTransferNote: z.string().optional(),
    }),
    tradeoffsFailureModes: z.string().min(1),
    lessonsLearned: z.string().min(1),
  }),
  diagram: caseStudyDiagramSchema.nullable(),
  disclaimer: z.string().min(1),
})

export const caseStudiesFileSchema = z.object({
  items: z.array(caseStudySchema).min(1),
})

export type Profile = z.infer<typeof profileSchema>
export type Achievement = z.infer<typeof achievementSchema>
export type AchievementsFile = z.infer<typeof achievementsFileSchema>
export type Experience = z.infer<typeof experienceSchema>
export type ExperienceFile = z.infer<typeof experienceFileSchema>
export type ExpertiseFile = z.infer<typeof expertiseFileSchema>
export type Project = z.infer<typeof projectSchema>
export type ProjectsFile = z.infer<typeof projectsFileSchema>
export type Article = z.infer<typeof articleSchema>
export type ArticlesFile = z.infer<typeof articlesFileSchema>
export type CaseStudy = z.infer<typeof caseStudySchema>
export type CaseStudiesFile = z.infer<typeof caseStudiesFileSchema>
export type MetricValue = z.infer<typeof metricValueSchema>
export type Depth = z.infer<typeof depthSchema>
