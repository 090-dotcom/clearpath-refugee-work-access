import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { PrismaClient } from '@prisma/client'
import { createError } from '../middleware/errorHandler.js'

const router = Router()
const prisma = new PrismaClient()

const RegisterSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  role: z.enum(['refugee', 'employer']),
})

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

function signToken(userId: string, role: string) {
  const secret = process.env.JWT_SECRET ?? 'dev-secret-change-in-production'
  return jwt.sign({ userId, role }, secret, { expiresIn: '7d' })
}

router.post('/register', async (req, res, next) => {
  try {
    const body = RegisterSchema.parse(req.body)
    const existing = await prisma.user.findUnique({ where: { email: body.email } })
    if (existing) {
      return next(createError('Email already registered', 409, 'EMAIL_EXISTS'))
    }
    const passwordHash = await bcrypt.hash(body.password, 12)
    const user = await prisma.user.create({
      data: { name: body.name, email: body.email, passwordHash, role: body.role },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    })
    const token = signToken(user.id, user.role)
    res.status(201).json({ token, user })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return next(createError(err.errors[0].message, 400, 'VALIDATION_ERROR'))
    }
    next(err)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const body = LoginSchema.parse(req.body)
    const user = await prisma.user.findUnique({ where: { email: body.email } })
    if (!user) {
      return next(createError('Invalid email or password', 401, 'INVALID_CREDENTIALS'))
    }
    const valid = await bcrypt.compare(body.password, user.passwordHash)
    if (!valid) {
      return next(createError('Invalid email or password', 401, 'INVALID_CREDENTIALS'))
    }
    const token = signToken(user.id, user.role)
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt },
    })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return next(createError(err.errors[0].message, 400, 'VALIDATION_ERROR'))
    }
    next(err)
  }
})

export { router as authRouter }
