import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'
import { asyncHandler, createError } from '@/middleware/errorHandler'
import { validate, calculationValidation } from '@/utils/validation'
import { evaluateExpression } from '@/utils/calculator'
import { generateExplanation } from '@/services/aiService'

const router = Router()
const prisma = new PrismaClient()

const JWT_SECRET = process.env.JWT_SECRET!

function getUserIdFromToken(req: any): string | null {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return null
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    return decoded.userId
  } catch {
    return null
  }
}

router.post('/evaluate', asyncHandler(async (req, res) => {
  const { expression } = req.body

  if (!expression) {
    throw createError('Expression is required', 400)
  }

  const result = evaluateExpression(expression)

  if (result === null) {
    throw createError('Invalid expression', 400)
  }

  const userId = getUserIdFromToken(req)

  if (userId) {
    await prisma.calculation.create({
      data: {
        expression,
        result,
        userId
      }
    })
  }

  res.json({
    success: true,
    data: {
      expression,
      result
    }
  })
}))

router.post('/', validate(calculationValidation.create), asyncHandler(async (req, res) => {
  const userId = getUserIdFromToken(req)

  if (!userId) {
    throw createError('Authentication required', 401)
  }

  const { expression, result, explanation, isFavorite } = req.body

  const calculation = await prisma.calculation.create({
    data: {
      expression,
      result,
      explanation,
      isFavorite,
      userId
    }
  })

  res.status(201).json({
    success: true,
    data: calculation
  })
}))

router.get('/', asyncHandler(async (req, res) => {
  const userId = getUserIdFromToken(req)

  if (!userId) {
    throw createError('Authentication required', 401)
  }

  const { page = 1, limit = 20, favorite } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const where: any = { userId }
  
  if (favorite === 'true') {
    where.isFavorite = true
  }

  const calculations = await prisma.calculation.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    skip,
    take: Number(limit)
  })

  const total = await prisma.calculation.count({ where })

  res.json({
    success: true,
    data: {
      calculations,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  })
}))

router.get('/:id', asyncHandler(async (req, res) => {
  const userId = getUserIdFromToken(req)

  if (!userId) {
    throw createError('Authentication required', 401)
  }

  const { id } = req.params

  const calculation = await prisma.calculation.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!calculation) {
    throw createError('Calculation not found', 404)
  }

  res.json({
    success: true,
    data: calculation
  })
}))

router.put('/:id', validate(calculationValidation.update), asyncHandler(async (req, res) => {
  const userId = getUserIdFromToken(req)

  if (!userId) {
    throw createError('Authentication required', 401)
  }

  const { id } = req.params
  const updates = req.body

  const calculation = await prisma.calculation.updateMany({
    where: {
      id,
      userId
    },
    data: updates
  })

  if (calculation.count === 0) {
    throw createError('Calculation not found', 404)
  }

  const updatedCalculation = await prisma.calculation.findUnique({
    where: { id }
  })

  res.json({
    success: true,
    data: updatedCalculation
  })
}))

router.delete('/:id', asyncHandler(async (req, res) => {
  const userId = getUserIdFromToken(req)

  if (!userId) {
    throw createError('Authentication required', 401)
  }

  const { id } = req.params

  const calculation = await prisma.calculation.deleteMany({
    where: {
      id,
      userId
    }
  })

  if (calculation.count === 0) {
    throw createError('Calculation not found', 404)
  }

  res.json({
    success: true,
    message: 'Calculation deleted successfully'
  })
}))

router.post('/explain', asyncHandler(async (req, res) => {
  const { expression } = req.body

  if (!expression) {
    throw createError('Expression is required', 400)
  }

  const result = evaluateExpression(expression)

  if (result === null) {
    throw createError('Invalid expression', 400)
  }

  const explanation = await generateExplanation(expression, result)

  res.json({
    success: true,
    data: {
      expression,
      result,
      explanation
    }
  })
}))

export { router as calculationRoutes }
