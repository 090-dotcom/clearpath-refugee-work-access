import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { authRouter } from './routes/auth.js'
import { userRouter } from './routes/users.js'
import { opportunityRouter } from './routes/opportunities.js'
import { errorHandler } from './middleware/errorHandler.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT ?? 3001

app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json({ limit: '10kb' }))

// Routes
app.use('/api/auth', authRouter)
app.use('/api/users', userRouter)
app.use('/api/opportunities', opportunityRouter)

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', version: '1.0.0', service: 'clearpath-api' })
})

// Error handler
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ ClearPath API running on http://localhost:${PORT}`)
})
