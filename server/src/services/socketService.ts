import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import { logger } from '@/utils/logger'

interface AuthenticatedSocket extends Socket {
  userId?: string
}

export function setupSocketHandlers(io: Server): void {
  io.use(async (socket: AuthenticatedSocket, next) => {
    try {
      const token = socket.handshake.auth.token
      
      if (!token) {
        return next(new Error('Authentication token required'))
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
      socket.userId = decoded.userId
      
      next()
    } catch (error) {
      logger.error('Socket authentication error:', error)
      next(new Error('Invalid authentication token'))
    }
  })

  io.on('connection', (socket: AuthenticatedSocket) => {
    logger.info(`User ${socket.userId} connected via WebSocket`)
    
    socket.join(`user_${socket.userId}`)

    socket.on('calculation', (data) => {
      logger.info(`Calculation from user ${socket.userId}:`, data)
      
      socket.to(`user_${socket.userId}`).emit('calculation_sync', {
        ...data,
        userId: socket.userId,
        timestamp: new Date().toISOString()
      })
    })

    socket.on('typing', (data) => {
      socket.to(`user_${socket.userId}`).emit('user_typing', {
        userId: socket.userId,
        isTyping: data.isTyping,
        timestamp: new Date().toISOString()
      })
    })

    socket.on('favorite_toggle', (data) => {
      logger.info(`Favorite toggle from user ${socket.userId}:`, data)
      
      socket.to(`user_${socket.userId}`).emit('favorite_sync', {
        ...data,
        userId: socket.userId,
        timestamp: new Date().toISOString()
      })
    })

    socket.on('history_clear', () => {
      logger.info(`History cleared by user ${socket.userId}`)
      
      socket.to(`user_${socket.userId}`).emit('history_cleared', {
        userId: socket.userId,
        timestamp: new Date().toISOString()
      })
    })

    socket.on('disconnect', (reason) => {
      logger.info(`User ${socket.userId} disconnected: ${reason}`)
      
      socket.to(`user_${socket.userId}`).emit('user_disconnected', {
        userId: socket.userId,
        timestamp: new Date().toISOString()
      })
    })

    socket.on('error', (error) => {
      logger.error(`Socket error for user ${socket.userId}:`, error)
    })
  })

  io.on('connect_error', (error) => {
    logger.error('Socket connection error:', error)
  })
}
