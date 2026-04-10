import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const experienceCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    type: z.enum(['stage', 'emploi', 'alternance', 'formation']),
    startDate: z.string(),
    endDate: z.string().optional(),
    current: z.boolean().default(false),
    skills: z.array(z.string()),
    description: z.string(),
  }),
});

const certificationsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    issuerLogo: z.string().optional(),
    date: z.string(),
    credentialUrl: z.string().url().optional(),
    tags: z.array(z.string()),
  }),
});

export const collections = {
  projects: projectsCollection,
  experience: experienceCollection,
  certifications: certificationsCollection,
};
