# Welcome to 08 Deployment
***

## Task
Deploy an enterprise-scale E-commerce platform with production-grade CI/CD automation, performance monitoring, multi-environment strategy, and security compliance. The challenge is implementing deployment pipelines, monitoring dashboards, and security frameworks that meet enterprise standards for reliability, performance, and compliance.

## Description
Built an Enterprise E-commerce Deployment Platform using Next.js 14 on Vercel with:
- Production deployment dashboard with real-time health monitoring
- 5-stage CI/CD pipeline using GitHub Actions (lint, test, security scan, build, deploy)
- Multi-environment strategy (development, staging, production)
- Security headers (CSP, HSTS, X-Frame-Options, XSS protection, Referrer-Policy)
- Performance monitoring with Core Web Vitals tracking and auto-refresh
- Blue-green deployment strategy for zero-downtime releases
- Three monitoring API endpoints (health, metrics, deployment)

## Installation

```bash
cd enterprise-deployment-platform
npm install
```

Create a .env.local file:

```bash
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Enterprise Deployment Platform
```

## Usage

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

API Endpoints:
- GET /api/health - Health check with memory and environment status
- GET /api/metrics - Performance metrics and Core Web Vitals
- GET /api/deployment - Deployment info, environments, CI/CD config

Dashboard Tabs:
- Overview: Environments, health checks, deployment info, Web Vitals
- Metrics: Memory usage graphs, real-time monitoring, performance budgets
- CI/CD: Pipeline stages, deployment strategy, last deploy info
- Security: Security headers, compliance status, vulnerability scan results

### The Core Team

leila cheikhe
<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
