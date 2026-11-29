import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

// GET /api/opportunities?type=job&sector=Technology&q=developer
router.get('/', async (req, res, next) => {
  try {
    const { type, sector, q } = req.query as Record<string, string>
    const opportunities = await prisma.opportunity.findMany({
      where: {
        ...(type ? { type } : {}),
        ...(sector ? { sector } : {}),
        ...(q
          ? {
              OR: [
                { title: { contains: q, mode: 'insensitive' } },
                { organization: { contains: q, mode: 'insensitive' } },
                { description: { contains: q, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { postedAt: 'desc' },
    })
    res.json(opportunities)
  } catch (err) {
    next(err)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const opp = await prisma.opportunity.findUnique({ where: { id: req.params.id } })
    if (!opp) return res.status(404).json({ error: { message: 'Not found' } })
    res.json(opp)
  } catch (err) {
    next(err)
  }
})

export { router as opportunityRouter }
