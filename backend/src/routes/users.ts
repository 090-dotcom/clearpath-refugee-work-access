import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { authenticate, type AuthRequest } from '../middleware/auth.js'
import { createError } from '../middleware/errorHandler.js'

const router = Router()
const prisma = new PrismaClient()

// GET /api/users/me
router.get('/me', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    })
    if (!user) return next(createError('User not found', 404, 'NOT_FOUND'))
    res.json(user)
  } catch (err) {
    next(err)
  }
})

// GET /api/users/me/tasks
router.get('/me/tasks', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.userId! },
      orderBy: { createdAt: 'desc' },
    })
    res.json(tasks)
  } catch (err) {
    next(err)
  }
})

// PATCH /api/users/me/tasks/:id
router.patch('/me/tasks/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { status } = req.body
    const task = await prisma.task.findFirst({
      where: { id: req.params.id, userId: req.userId! },
    })
    if (!task) return next(createError('Task not found', 404, 'NOT_FOUND'))

    const updated = await prisma.task.update({
      where: { id: req.params.id },
      data: { status, updatedAt: new Date() },
    })
    res.json(updated)
  } catch (err) {
    next(err)
  }
})

export { router as userRouter }
