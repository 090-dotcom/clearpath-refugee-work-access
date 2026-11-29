import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { createError } from './errorHandler.js'

export interface AuthRequest extends Request {
  userId?: string
  userRole?: string
}

export function authenticate(req: AuthRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return next(createError('Unauthorized', 401, 'UNAUTHORIZED'))
  }

  const token = header.slice(7)
  try {
    const secret = process.env.JWT_SECRET ?? 'dev-secret-change-in-production'
    const payload = jwt.verify(token, secret) as { userId: string; role: string }
    req.userId = payload.userId
    req.userRole = payload.role
    next()
  } catch {
    next(createError('Invalid or expired token', 401, 'INVALID_TOKEN'))
  }
}
