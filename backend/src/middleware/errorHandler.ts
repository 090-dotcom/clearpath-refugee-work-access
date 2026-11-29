import type { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
  statusCode?: number
  code?: string
}

export function errorHandler(err: AppError, _req: Request, res: Response, _next: NextFunction) {
  const statusCode = err.statusCode ?? 500
  const message = statusCode < 500 ? err.message : 'Internal server error'

  if (statusCode >= 500) {
    console.error('[ERROR]', err)
  }

  res.status(statusCode).json({
    error: { message, code: err.code ?? 'UNKNOWN_ERROR' },
  })
}

export function createError(message: string, statusCode: number, code?: string): AppError {
  const err = new Error(message) as AppError
  err.statusCode = statusCode
  err.code = code
  return err
}
