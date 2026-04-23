import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'
import { asyncHandler, createError } from '@/middleware/errorHandler'
import { authValidation } from '@/utils/validation'

const router = Router()
const prisma = new PrismaClient()

const JWT_SECRET = process.env.JWT_SECRET!
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

router.post('/register', authValidation.register, asyncHandler(async (req, res) => {
  const { email, password, name } = req.body

  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    throw createError('User already exists', 409)
  }

  const hashedPassword = await bcrypt.hash(password, 12)

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name
    },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true
    }
  })

  const token = generateToken(user.id)

  res.status(201).json({
    success: true,
    data: {
      user,
      token
    }
  })
}))

router.post('/login', authValidation.login, asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user) {
    throw createError('Invalid credentials', 401)
  }

  const isValidPassword = await bcrypt.compare(password, user.password)

  if (!isValidPassword) {
    throw createError('Invalid credentials', 401)
  }

  const token = generateToken(user.id)

  const { password: _, ...userWithoutPassword } = user

  res.json({
    success: true,
    data: {
      user: userWithoutPassword,
      token
    }
  })
}))

router.get('/me', asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token) {
    throw createError('No token provided', 401)
  }

  const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true
    }
  })

  if (!user) {
    throw createError('User not found', 404)
  }

  res.json({
    success: true,
    data: user
  })
}))

router.post('/refresh', asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token) {
    throw createError('No token provided', 401)
  }

  const decoded = jwt.verify(token, JWT_SECRET, { ignoreExpiration: true }) as { userId: string }

  const newToken = generateToken(decoded.userId)

  res.json({
    success: true,
    data: {
      token: newToken
    }
  })
}))

router.post('/logout', asyncHandler(async (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  })
}))

export { router as authRoutes }
