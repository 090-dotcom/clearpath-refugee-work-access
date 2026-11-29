/**
 * ClearPath Database Seed
 * Run: npm run db:seed
 */
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding ClearPath database...')

  // Create demo refugee user
  const refugeePassword = await bcrypt.hash('demo1234', 12)
  const refugee = await prisma.user.upsert({
    where: { email: 'amara.nkosi@demo.clearpath.app' },
    update: {},
    create: {
      name: 'Amara Nkosi',
      email: 'amara.nkosi@demo.clearpath.app',
      passwordHash: refugeePassword,
      role: 'refugee',
      refugeeProfile: {
        create: {
          nationality: 'South Sudanese',
          languages: ['English', 'Arabic', 'Dinka'],
          location: 'Nairobi, Kenya',
          profession: 'Software Developer',
          skills: ['JavaScript', 'Python', 'React', 'Node.js', 'Data Analysis'],
          yearsExperience: 4,
          educationLevel: "Bachelor's Degree in Computer Science",
          workAuthorizationStatus: 'in_progress',
          readinessScore: 68,
        },
      },
    },
  })

  // Create demo employer user
  const employerPassword = await bcrypt.hash('demo1234', 12)
  const employer = await prisma.user.upsert({
    where: { email: 'sarah.kamau@techcorp-demo.co.ke' },
    update: {},
    create: {
      name: 'Sarah Kamau',
      email: 'sarah.kamau@techcorp-demo.co.ke',
      passwordHash: employerPassword,
      role: 'employer',
      employerProfile: {
        create: {
          companyName: 'TechCorp Kenya',
          industry: 'Technology',
          size: '50-200',
          location: 'Nairobi, Kenya',
          complianceScore: 42,
          inclusiveHiringStage: 'onboarding',
        },
      },
    },
  })

  // Seed tasks for refugee
  const tasks = [
    {
      title: 'Renew UNHCR Mandate Refugee Certificate',
      description: 'Your refugee certificate expires in 60 days. Begin renewal process.',
      category: 'documents',
      status: 'in_progress' as const,
      priority: 'high' as const,
      dueDate: new Date('2024-02-15'),
    },
    {
      title: 'Apply for Class G Work Permit',
      description: 'Submit Form 36 to the Department of Immigration Services.',
      category: 'legal',
      status: 'not_started' as const,
      priority: 'high' as const,
      dueDate: new Date('2024-03-01'),
    },
    {
      title: 'Register with KRA for PIN Certificate',
      description: 'Tax registration required for formal employment.',
      category: 'financial',
      status: 'completed' as const,
      priority: 'medium' as const,
    },
    {
      title: 'Open M-Pesa Account',
      description: 'Mobile money account enables salary payments.',
      category: 'financial',
      status: 'completed' as const,
      priority: 'medium' as const,
    },
  ]

  for (const task of tasks) {
    await prisma.task.create({ data: { ...task, userId: refugee.id } })
  }

  // Seed opportunities
  const opportunities = [
    {
      title: 'Junior Software Developer',
      type: 'job' as const,
      organization: 'Andela Kenya',
      location: 'Nairobi, Kenya',
      remote: true,
      description: 'Join a distributed team building software solutions. Refugee-inclusive hiring process.',
      skills: ['JavaScript', 'React', 'Node.js', 'Git'],
      sector: 'Technology',
      deadline: new Date('2024-02-28'),
    },
    {
      title: 'Data Analysis Fellow',
      type: 'fellowship' as const,
      organization: 'UNHCR Innovation Lab',
      location: 'Nairobi, Kenya',
      remote: false,
      description: '6-month fellowship analysing displacement data. Full stipend provided.',
      skills: ['Python', 'Data Analysis', 'SQL'],
      sector: 'Humanitarian',
      deadline: new Date('2024-02-15'),
    },
    {
      title: 'Community Health Worker',
      type: 'job' as const,
      organization: 'IRC Kenya',
      location: 'Kakuma, Kenya',
      remote: false,
      description: 'Provide primary healthcare in refugee communities. Training provided.',
      skills: ['Healthcare', 'Community Outreach', 'First Aid'],
      sector: 'Healthcare',
      deadline: new Date('2024-02-20'),
    },
  ]

  for (const opp of opportunities) {
    await prisma.opportunity.upsert({
      where: { id: `seed-${opp.title.toLowerCase().replace(/\s+/g, '-')}` },
      update: {},
      create: { ...opp, id: `seed-${opp.title.toLowerCase().replace(/\s+/g, '-')}` },
    })
  }

  console.log(`✅ Seeded:`)
  console.log(`   - Refugee user: ${refugee.email}`)
  console.log(`   - Employer user: ${employer.email}`)
  console.log(`   - ${tasks.length} tasks`)
  console.log(`   - ${opportunities.length} opportunities`)
  console.log(`\n🔑 Demo credentials: password is 'demo1234' for both users`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
