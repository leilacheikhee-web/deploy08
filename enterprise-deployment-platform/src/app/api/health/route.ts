import { NextResponse } from 'next/server';

export async function GET() {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    uptime: process.uptime(),
    checks: {
      memory: {
        status: 'healthy',
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        unit: 'MB',
      },
      environment: {
        status: process.env.NODE_ENV === 'production' ? 'production' : 'development',
        nextjs: '14.2.0',
      },
    },
  };
  return NextResponse.json(health, {
    headers: { 'Cache-Control': 'no-store, no-cache' },
  });
}
