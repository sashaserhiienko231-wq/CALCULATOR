# Calculator Pro - Advanced Math & AI Assistant

![Calculator Pro](https://img.shields.io/badge/Version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Node](https://img.shields.io/badge/Node-18+-green.svg)
![React](https://img.shields.io/badge/React-18+-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)

A production-ready calculator application with advanced features including voice input, AI-powered explanations, real-time synchronization, and comprehensive authentication system.

## ✨ Features

### 🧮 Core Calculator
- **Advanced Math Operations**: Basic arithmetic, parentheses, decimals
- **Expression Parser**: Complex mathematical expressions support
- **Keyboard Support**: Full keyboard navigation and shortcuts
- **History Tracking**: Complete calculation history with search and filtering
- **Favorites System**: Mark and organize important calculations

### 🎤 Voice Input
- **Natural Language Processing**: "Two plus three" → "2 + 3"
- **Real-time Recognition**: Live voice transcription
- **Multi-language Support**: English voice commands
- **Error Handling**: Graceful fallback for unrecognized speech

### 🤖 AI Assistant
- **Step-by-Step Explanations**: Detailed breakdown of calculations
- **Mathematical Concepts**: Educational explanations of methods used
- **Real-world Applications**: Context for when calculations are useful
- **Verification Methods**: Multiple ways to check results

### 🔄 Real-time Sync
- **WebSocket Integration**: Instant synchronization across devices
- **Offline Mode**: Local storage with automatic sync on reconnect
- **Multi-device Support**: Access calculations from anywhere
- **Conflict Resolution**: Smart handling of concurrent changes

### 🔐 Authentication & Security
- **JWT Authentication**: Secure token-based auth system
- **User Management**: Registration, login, profile management
- **Session Handling**: Secure session storage and refresh
- **Rate Limiting**: Protection against abuse
- **Input Validation**: Comprehensive security checks

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on all screen sizes
- **Dark Mode**: Automatic system theme detection
- **Accessibility**: WCAG compliant interface
- **Smooth Animations**: Delightful micro-interactions
- **Mobile Optimized**: Touch-friendly interface

## 🏗️ Architecture

### Technology Stack

**Frontend (Client)**
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **Radix UI** for accessible components
- **Zustand** for state management
- **Socket.io Client** for real-time features
- **IndexedDB** for offline storage

**Backend (Server)**
- **Node.js 18+** with Express.js
- **TypeScript** for type safety
- **PostgreSQL** with Prisma ORM
- **Redis** for session storage
- **Socket.io** for WebSocket connections
- **JWT** for authentication
- **bcrypt** for password hashing
- **Math.js** for expression evaluation

**Infrastructure**
- **Docker** & Docker Compose
- **Nginx** reverse proxy
- **GitHub Actions** CI/CD
- **PostgreSQL** database
- **Redis** caching layer

### Project Structure

```
/calculator
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API and external services
│   │   ├── store/          # State management
│   │   ├── types/          # TypeScript definitions
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   ├── Dockerfile          # Client Docker configuration
│   └── nginx.conf          # Nginx configuration
├── server/                 # Node.js backend application
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript definitions
│   ├── prisma/             # Database schema and migrations
│   ├── Dockerfile          # Server Docker configuration
│   └── package.json        # Server dependencies
├── docker/                 # Docker configurations
│   ├── nginx/              # Nginx reverse proxy config
│   └── postgres/           # PostgreSQL initialization
├── tests/                  # Test suites
│   ├── unit/               # Unit tests
│   ├── api/                # API integration tests
│   └── realtime/          # WebSocket tests
├── .github/workflows/      # GitHub Actions CI/CD
├── docs/                   # Documentation
├── docker-compose.yml      # Multi-container setup
├── .gitignore             # Git ignore rules
├── LICENSE                # MIT License
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** and **npm**
- **Docker** and **Docker Compose**
- **PostgreSQL** (if running locally)
- **Git**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/calculator.git
cd calculator
```

2. **Environment Setup**
```bash
# Copy environment files
cp server/.env.example server/.env
cp client/.env.example client/.env

# Configure your environment variables
# See Environment Variables section below
```

3. **Docker Setup (Recommended)**
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

4. **Local Development Setup**
```bash
# Install server dependencies
cd server
npm install
npx prisma migrate dev
npx prisma generate

# Install client dependencies
cd ../client
npm install

# Start development servers
# Terminal 1 - Server
cd ../server
npm run dev

# Terminal 2 - Client
cd ../client
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 🔧 Configuration

### Environment Variables

**Server Environment (server/.env)**
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/calculator_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=5000
NODE_ENV="development"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN="http://localhost:3000"

# WebSocket
WEBSOCKET_CORS_ORIGIN="http://localhost:3000"
```

**Client Environment (client/.env)**
```env
VITE_API_URL="http://localhost:5000/api"
VITE_WS_URL="http://localhost:5000"
```

### Database Setup

1. **PostgreSQL Setup**
```bash
# Create database
createdb calculator_db

# Run migrations
cd server
npx prisma migrate dev

# Seed database (optional)
npx prisma db seed
```

2. **Redis Setup**
```bash
# Install and start Redis
redis-server

# Or use Docker
docker run -d -p 6379:6379 redis:7-alpine
```

## 📖 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Calculator Endpoints

#### Evaluate Expression
```http
POST /api/calculations/evaluate
Content-Type: application/json
Authorization: Bearer <token>

{
  "expression": "2 + 2 * 3"
}
```

#### Save Calculation
```http
POST /api/calculations
Content-Type: application/json
Authorization: Bearer <token>

{
  "expression": "2 + 2 * 3",
  "result": 8,
  "explanation": "Step-by-step explanation...",
  "isFavorite": false
}
```

#### Get Calculation History
```http
GET /api/calculations?page=1&limit=20&favorite=false
Authorization: Bearer <token>
```

#### Get AI Explanation
```http
POST /api/calculations/explain
Content-Type: application/json
Authorization: Bearer <token>

{
  "expression": "2 + 2 * 3"
}
```

### WebSocket Events

#### Client → Server
- `calculation` - Share calculation with other devices
- `favorite_toggle` - Toggle favorite status
- `history_clear` - Clear calculation history
- `typing` - Broadcast typing status

#### Server → Client
- `calculation_sync` - Receive calculation from other device
- `favorite_sync` - Favorite status update
- `history_cleared` - History cleared notification
- `user_typing` - Typing status from other user

## 🧪 Testing

### Run Tests

```bash
# Client tests
cd client
npm run test

# Server tests
cd server
npm run test

# Integration tests
cd tests
npm run test:integration

# All tests
npm run test:all
```

### Test Coverage

- **Unit Tests**: Core business logic
- **Integration Tests**: API endpoints
- **Real-time Tests**: WebSocket functionality
- **E2E Tests**: Complete user flows

### Test Structure

```
tests/
├── unit/                   # Unit tests
│   ├── calculator.test.ts
│   └── auth.test.ts
├── api/                    # API integration tests
│   ├── auth.test.ts
│   └── calculations.test.ts
├── realtime/              # WebSocket tests
│   └── socket.test.ts
└── setup.ts               # Test configuration
```

## 🐳 Docker Deployment

### Production Deployment

1. **Build and Deploy**
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

2. **Environment Configuration**
```bash
# Production environment variables
export NODE_ENV=production
export DATABASE_URL="postgresql://user:pass@prod-db:5432/calculator"
export JWT_SECRET="your-production-secret"
```

3. **SSL/TLS Setup**
```bash
# Generate SSL certificates
certbot --nginx -d yourdomain.com

# Or use Let's Encrypt with Docker
docker-compose -f docker-compose.ssl.yml up -d
```

### Docker Services

- **client**: Frontend application (Nginx + React)
- **server**: Backend API (Node.js + Express)
- **postgres**: PostgreSQL database
- **redis**: Redis caching and sessions
- **nginx**: Reverse proxy and load balancer

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

The CI/CD pipeline includes:

1. **Code Quality**
   - ESLint and Prettier checks
   - TypeScript compilation
   - Security scanning

2. **Testing**
   - Unit tests
   - Integration tests
   - Real-time tests
   - E2E tests

3. **Build & Deploy**
   - Docker image building
   - Security scanning
   - Production deployment
   - Health checks

### Pipeline Triggers

- **Push to main**: Full pipeline with deployment
- **Push to dev**: Build and test only
- **Pull requests**: Build and test with security checks

## 📱 Mobile Support

The application is fully responsive and works on:

- **iOS Safari** 12+
- **Chrome Mobile** 80+
- **Samsung Internet** 10+
- **Firefox Mobile** 85+

### Mobile Features

- **Touch-optimized buttons**
- **Voice input support**
- **Offline functionality**
- **Progressive Web App** (PWA) ready

## 🔒 Security Features

- **JWT Authentication** with refresh tokens
- **Rate Limiting** on all endpoints
- **Input Validation** and sanitization
- **CORS** configuration
- **Security Headers** (HSTS, CSP, etc.)
- **SQL Injection Prevention** with Prisma ORM
- **XSS Protection** with content security policy

## 📊 Performance

### Optimization Techniques

- **Code Splitting** for faster initial load
- **Image Optimization** and lazy loading
- **Caching Strategy** with Redis
- **Database Indexing** for fast queries
- **WebSocket Optimization** for real-time features
- **Bundle Size Optimization** with tree shaking

### Performance Metrics

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: < 500KB (gzipped)
- **API Response Time**: < 200ms
- **Database Query Time**: < 50ms

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

### Code Standards

- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for code formatting
- **Conventional Commits** for commit messages
- **Semantic Versioning** for releases

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Vercel** for hosting and deployment tools
- **Prisma** for the excellent ORM
- **Socket.io** for real-time functionality
- **TailwindCSS** for the utility-first CSS framework

## 📞 Support

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/your-username/calculator/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/calculator/discussions)
- **Email**: support@calculator-app.com

## 🗺️ Roadmap

### Version 1.1.0 (Planned)
- [ ] Mobile app (React Native)
- [ ] Advanced mathematical functions
- [ ] Graph plotting capabilities
- [ ] Export to PDF/CSV

### Version 1.2.0 (Planned)
- [ ] Collaborative calculations
- [ ] Advanced AI features
- [ ] Plugin system
- [ ] API rate limiting tiers

### Version 2.0.0 (Future)
- [ ] Microservices architecture
- [ ] Machine learning integration
- [ ] Advanced analytics
- [ ] Enterprise features

---

**Built with ❤️ by the Calculator Pro Team**
