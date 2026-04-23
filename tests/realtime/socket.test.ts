import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest'
import { Server } from 'socket.io'
import { createServer } from 'http'
import { io as ClientIO } from 'socket.io-client'
import jwt from 'jsonwebtoken'

describe('WebSocket Real-time Tests', () => {
  let server: any
  let ioServer: Server
  let serverSocket: any
  let clientSocket: any
  let testToken: string

  beforeAll(async () => {
    // Create test server
    server = createServer()
    ioServer = new Server(server, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    })

    // Setup authentication middleware
    ioServer.use(async (socket, next) => {
      try {
        const token = socket.handshake.auth.token
        if (!token) {
          return next(new Error('Authentication token required'))
        }

        const decoded = jwt.verify(token, 'test-secret') as { userId: string }
        socket.userId = decoded.userId
        next()
      } catch (error) {
        next(new Error('Invalid authentication token'))
      }
    })

    // Setup socket handlers
    ioServer.on('connection', (socket) => {
      socket.join(`user_${socket.userId}`)

      socket.on('calculation', (data) => {
        socket.to(`user_${socket.userId}`).emit('calculation_sync', {
          ...data,
          userId: socket.userId,
          timestamp: new Date().toISOString()
        })
      })

      socket.on('favorite_toggle', (data) => {
        socket.to(`user_${socket.userId}`).emit('favorite_sync', {
          ...data,
          userId: socket.userId,
          timestamp: new Date().toISOString()
        })
      })

      socket.on('history_clear', () => {
        socket.to(`user_${socket.userId}`).emit('history_cleared', {
          userId: socket.userId,
          timestamp: new Date().toISOString()
        })
      })
    })

    await new Promise<void>((resolve) => {
      server.listen(() => {
        resolve()
      })
    })

    // Generate test token
    testToken = jwt.sign({ userId: 'test-user-id' }, 'test-secret')
  })

  afterAll(async () => {
    ioServer.close()
    server.close()
  })

  beforeEach(async () => {
    clientSocket = new ClientIO(`http://localhost:${(server.address() as any).port}`, {
      auth: {
        token: testToken
      }
    })

    await new Promise<void>((resolve) => {
      clientSocket.on('connect', () => {
        resolve()
      })
    })
  })

  afterEach(() => {
    if (clientSocket) {
      clientSocket.disconnect()
    }
  })

  describe('Connection and Authentication', () => {
    it('should connect with valid token', async () => {
      expect(clientSocket.connected).toBe(true)
    })

    it('should reject connection with invalid token', async () => {
      const invalidSocket = new ClientIO(`http://localhost:${(server.address() as any).port}`, {
        auth: {
          token: 'invalid-token'
        }
      })

      await new Promise<void>((resolve) => {
        invalidSocket.on('connect_error', () => {
          resolve()
        })
      })

      expect(invalidSocket.connected).toBe(false)
      invalidSocket.disconnect()
    })
  })

  describe('Calculation Sync', () => {
    it('should broadcast calculation to other clients', async () => {
      const secondClient = new ClientIO(`http://localhost:${(server.address() as any).port}`, {
        auth: {
          token: testToken
        }
      })

      await new Promise<void>((resolve) => {
        secondClient.on('connect', () => {
          resolve()
        })
      })

      const calculationData = {
        expression: '2 + 2',
        result: 4,
        timestamp: new Date().toISOString()
      }

      const syncPromise = new Promise((resolve) => {
        secondClient.on('calculation_sync', (data) => {
          expect(data.expression).toBe(calculationData.expression)
          expect(data.result).toBe(calculationData.result)
          expect(data.userId).toBe('test-user-id')
          resolve(data)
        })
      })

      clientSocket.emit('calculation', calculationData)
      await syncPromise

      secondClient.disconnect()
    })
  })

  describe('Favorite Toggle Sync', () => {
    it('should broadcast favorite toggle to other clients', async () => {
      const secondClient = new ClientIO(`http://localhost:${(server.address() as any).port}`, {
        auth: {
          token: testToken
        }
      })

      await new Promise<void>((resolve) => {
        secondClient.on('connect', () => {
          resolve()
        })
      })

      const favoriteData = {
        id: 'calc-123',
        isFavorite: true
      }

      const syncPromise = new Promise((resolve) => {
        secondClient.on('favorite_sync', (data) => {
          expect(data.id).toBe(favoriteData.id)
          expect(data.isFavorite).toBe(favoriteData.isFavorite)
          expect(data.userId).toBe('test-user-id')
          resolve(data)
        })
      })

      clientSocket.emit('favorite_toggle', favoriteData)
      await syncPromise

      secondClient.disconnect()
    })
  })

  describe('History Clear Sync', () => {
    it('should broadcast history clear to other clients', async () => {
      const secondClient = new ClientIO(`http://localhost:${(server.address() as any).port}`, {
        auth: {
          token: testToken
        }
      })

      await new Promise<void>((resolve) => {
        secondClient.on('connect', () => {
          resolve()
        })
      })

      const clearPromise = new Promise((resolve) => {
        secondClient.on('history_cleared', (data) => {
          expect(data.userId).toBe('test-user-id')
          expect(data.timestamp).toBeDefined()
          resolve(data)
        })
      })

      clientSocket.emit('history_clear')
      await clearPromise

      secondClient.disconnect()
    })
  })
})
