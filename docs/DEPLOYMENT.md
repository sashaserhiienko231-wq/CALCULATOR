# Deployment Guide

This guide covers various deployment options for the Calculator Pro application.

## 🐳 Docker Deployment (Recommended)

### Prerequisites
- Docker 20.10+
- Docker Compose 2.0+
- At least 2GB RAM
- 10GB disk space

### Quick Start

1. **Clone and Setup**
```bash
git clone https://github.com/your-username/calculator.git
cd calculator
cp server/.env.example server/.env
cp client/.env.example client/.env
```

2. **Configure Environment**
```bash
# Edit server/.env
DATABASE_URL="postgresql://calculator_user:calculator_password@postgres:5432/calculator_db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
CORS_ORIGIN="https://yourdomain.com"
WEBSOCKET_CORS_ORIGIN="https://yourdomain.com"
```

3. **Deploy**
```bash
# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

4. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: localhost:5432

### Production Docker Setup

1. **Create Production Compose File**
```bash
cp docker-compose.yml docker-compose.prod.yml
```

2. **Edit Production Configuration**
```yaml
# docker-compose.prod.yml
services:
  client:
    environment:
      - NODE_ENV=production
    restart: always
  
  server:
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://prod_user:prod_pass@postgres:5432/calculator_prod
    restart: always
  
  postgres:
    environment:
      - POSTGRES_DB=calculator_prod
      - POSTGRES_USER=prod_user
      - POSTGRES_PASSWORD=prod_pass
    restart: always
  
  nginx:
    profiles:
      - production
    restart: always
```

3. **Deploy Production**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## ☁️ Cloud Deployment

### Vercel (Frontend Only)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy Frontend**
```bash
cd client
vercel --prod
```

3. **Configure Environment**
```bash
vercel env add VITE_API_URL production
vercel env add VITE_WS_URL production
```

### Railway (Full Stack)

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Login and Deploy**
```bash
railway login
railway init
railway up
```

3. **Configure Environment Variables**
```bash
railway variables set NODE_ENV=production
railway variables set DATABASE_URL=postgresql://...
railway variables set JWT_SECRET=your-secret
```

### DigitalOcean App Platform

1. **Create App**
```bash
doctl apps create --name calculator-pro
```

2. **Configure Components**
```yaml
# .do/app.yaml
name: calculator-pro
services:
- name: server
  source_dir: /server
  github:
    repo: your-username/calculator
    branch: main
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  envs:
  - key: NODE_ENV
    value: production
  - key: DATABASE_URL
    value: ${db.DATABASE_URL}

- name: client
  source_dir: /client
  github:
    repo: your-username/calculator
    branch: main
  build_command: npm run build
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs

databases:
- name: db
  engine: PG
  version: "15"
```

3. **Deploy**
```bash
doctl apps create --spec .do/app.yaml
```

## 🚀 Kubernetes Deployment

### Prerequisites
- kubectl configured
- Kubernetes cluster
- Helm 3.0+

### 1. Create Namespace
```bash
kubectl create namespace calculator-pro
```

### 2. Deploy Database
```yaml
# k8s/postgres.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: postgres
  namespace: calculator-pro
spec:
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
      - name: postgres
        image: postgres:15
        env:
        - name: POSTGRES_DB
          value: calculator_db
        - name: POSTGRES_USER
          value: calculator_user
        - name: POSTGRES_PASSWORD
          valueFrom:
            secretKeyRef:
              name: postgres-secret
              key: password
        ports:
        - containerPort: 5432
        volumeMounts:
        - name: postgres-storage
          mountPath: /var/lib/postgresql/data
      volumes:
      - name: postgres-storage
        persistentVolumeClaim:
          claimName: postgres-pvc
---
apiVersion: v1
kind: Service
metadata:
  name: postgres-service
  namespace: calculator-pro
spec:
  selector:
    app: postgres
  ports:
  - port: 5432
    targetPort: 5432
```

### 3. Deploy Application
```yaml
# k8s/app.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: calculator-server
  namespace: calculator-pro
spec:
  replicas: 3
  selector:
    matchLabels:
      app: calculator-server
  template:
    metadata:
      labels:
        app: calculator-server
    spec:
      containers:
      - name: server
        image: calculator-app/server:latest
        env:
        - name: NODE_ENV
          value: production
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: database-url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: jwt-secret
        ports:
        - containerPort: 5000
        livenessProbe:
          httpGet:
            path: /health
            port: 5000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 5000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: calculator-server-service
  namespace: calculator-pro
spec:
  selector:
    app: calculator-server
  ports:
  - port: 5000
    targetPort: 5000
  type: ClusterIP
```

### 4. Deploy with Helm
```bash
# Create Helm chart
helm create calculator-chart

# Deploy
helm install calculator-pro ./calculator-chart \
  --namespace calculator-pro \
  --set image.tag=latest \
  --set replicaCount=3
```

## 🔧 Environment Configuration

### Production Environment Variables

#### Server Environment
```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database"
REDIS_URL="redis://host:6379"

# Security
JWT_SECRET="your-super-secret-jwt-key-256-bits-long"
JWT_EXPIRES_IN="7d"

# Server
NODE_ENV="production"
PORT=5000

# CORS
CORS_ORIGIN="https://yourdomain.com"
WEBSOCKET_CORS_ORIGIN="https://yourdomain.com"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL="info"
```

#### Client Environment
```env
VITE_API_URL="https://api.yourdomain.com"
VITE_WS_URL="https://api.yourdomain.com"
```

### Security Configuration

#### SSL/TLS Setup
```bash
# Let's Encrypt with Certbot
certbot certonly --webroot -w /var/www/html -d yourdomain.com

# Or use Cloudflare SSL
# Upload certificates to /etc/nginx/ssl/
```

#### Nginx SSL Configuration
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;
    ssl_session_timeout 1d;
    ssl_session_cache shared:MozTLS:10m;
    ssl_session_tickets off;

    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
    ssl_prefer_server_ciphers off;

    # HSTS
    add_header Strict-Transport-Security "max-age=63072000" always;

    location / {
        proxy_pass http://client:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /api/ {
        proxy_pass http://server:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 📊 Monitoring & Logging

### Application Monitoring

#### Health Checks
```bash
# Application health
curl https://api.yourdomain.com/health

# Database health
curl https://api.yourdomain.com/health/db

# Redis health
curl https://api.yourdomain.com/health/redis
```

#### Prometheus Metrics
```yaml
# prometheus.yml
scrape_configs:
  - job_name: 'calculator-pro'
    static_configs:
      - targets: ['localhost:5000']
    metrics_path: '/metrics'
```

#### Log Aggregation
```yaml
# docker-compose.logging.yml
version: '3.8'
x-logging: &default-logging
  driver: json-file
  options:
    max-size: "10m"
    max-file: "3"

services:
  server:
    logging: *default-logging
    environment:
      - LOG_LEVEL=info
      - LOG_FORMAT=json
```

### Error Tracking

#### Sentry Configuration
```javascript
// server/src/sentry.js
import * as Sentry from '@sentry/node'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
})
```

## 🔄 CI/CD Integration

### GitHub Actions Deployment

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Deploy to production
      run: |
        docker-compose -f docker-compose.prod.yml up -d
      env:
        DATABASE_URL: ${{ secrets.DATABASE_URL }}
        JWT_SECRET: ${{ secrets.JWT_SECRET }}
```

### Automated Testing

```bash
# Pre-deployment tests
npm run test:integration
npm run test:e2e

# Performance tests
npm run test:performance

# Security scans
npm audit
trivy fs .
```

## 🚨 Troubleshooting

### Common Issues

#### Database Connection
```bash
# Check database connectivity
docker-compose exec postgres pg_isready

# View database logs
docker-compose logs postgres

# Reset database
docker-compose down -v
docker-compose up -d postgres
```

#### SSL Certificate Issues
```bash
# Check certificate expiry
openssl x509 -in /etc/nginx/ssl/cert.pem -text -noout

# Renew certificate
certbot renew

# Test SSL configuration
openssl s_client -connect yourdomain.com:443
```

#### Performance Issues
```bash
# Check resource usage
docker stats

# Monitor database queries
docker-compose exec postgres psql -U calculator_user -d calculator_db -c "SELECT * FROM pg_stat_activity;"

# Analyze slow queries
docker-compose exec postgres psql -U calculator_user -d calculator_db -c "SELECT query, mean_time, calls FROM pg_stat_statements ORDER BY mean_time DESC LIMIT 10;"
```

### Debug Mode

```bash
# Enable debug logging
export LOG_LEVEL=debug

# Run with debugger
node --inspect dist/index.js

# Docker debug mode
docker-compose -f docker-compose.debug.yml up
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Nginx Configuration](https://nginx.org/en/docs/)
- [PostgreSQL Performance](https://wiki.postgresql.org/wiki/Performance_Optimization)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## 🆘 Support

For deployment issues:

1. Check the [FAQ](FAQ.md)
2. Search [GitHub Issues](https://github.com/your-username/calculator/issues)
3. Create a new issue with detailed information
4. Contact support at deploy@calculator-app.com
