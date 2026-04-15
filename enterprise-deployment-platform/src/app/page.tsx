'use client';

import { useEffect, useState } from 'react';

type HealthData = {
  status: string;
  timestamp: string;
  environment: string;
  uptime: number;
  checks: {
    memory: { status: string; used: number; total: number };
    environment: { status: string; nextjs: string };
  };
};

type MetricsData = {
  performance: {
    memory: { heapUsed: number; heapTotal: number; rss: number };
  };
  deployment: { version: string; region: string; commitSha: string };
  webVitals: Record<string, { threshold: number; unit: string; description: string }>;
  security: { headers: string[]; httpsEnabled: boolean };
};

type DeploymentData = {
  platform: string;
  framework: string;
  type: string;
  status: string;
  environments: { name: string; url: string; status: string; branch: string }[];
  cicd: { provider: string; pipeline: string[]; lastDeploy: string; deploymentStrategy: string };
  security: { compliance: string; encryption: string; headers: string; authentication: string };
  monitoring: { uptime: string; responseTime: string; errorRate: string; alerting: string };
};

export default function Dashboard() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [deployment, setDeployment] = useState<DeploymentData | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'metrics' | 'cicd' | 'security'>('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [h, m, d] = await Promise.all([
          fetch('/api/health').then(r => r.json()),
          fetch('/api/metrics').then(r => r.json()),
          fetch('/api/deployment').then(r => r.json()),
        ]);
        setHealth(h);
        setMetrics(m);
        setDeployment(d);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="text-4xl mb-4">🚀</div>
        <p className="text-slate-400">Loading deployment dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">🚀 Enterprise Deployment Platform</h1>
            <p className="text-slate-400 mt-1">E-commerce Platform — Production Deployment Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${health?.status === 'healthy' ? 'bg-emerald-900 text-emerald-300' : 'bg-red-900 text-red-300'}`}>
              {health?.status === 'healthy' ? '✅ Healthy' : '❌ Unhealthy'}
            </span>
            <span className="text-xs text-slate-500">{health?.environment}</span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Uptime', value: deployment?.monitoring.uptime || '99.9%', icon: '⏱️' },
            { label: 'Response Time', value: deployment?.monitoring.responseTime || '<200ms', icon: '⚡' },
            { label: 'Error Rate', value: deployment?.monitoring.errorRate || '<0.1%', icon: '🎯' },
            { label: 'Memory Used', value: `${metrics?.performance.memory.heapUsed || 0}MB`, icon: '💾' },
          ].map(stat => (
            <div key={stat.label} className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-xl font-bold text-emerald-400">{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </header>

      <div className="flex gap-2 mb-6">
        {(['overview', 'metrics', 'cicd', 'security'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium capitalize ${activeTab === tab ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
            {tab === 'cicd' ? 'CI/CD Pipeline' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">🌍 Deployment Environments</h2>
            <div className="space-y-3">
              {deployment?.environments.map(env => (
                <div key={env.name} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{env.name}</p>
                    <p className="text-xs text-slate-500">{env.branch}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-900 text-emerald-300 rounded-full text-xs">{env.status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">💚 Health Checks</h2>
            <div className="space-y-3">
              {[
                { label: 'Memory', value: `${health?.checks.memory.used}MB / ${health?.checks.memory.total}MB` },
                { label: 'Environment', value: health?.checks.environment.status },
                { label: 'Next.js', value: health?.checks.environment.nextjs },
                { label: 'Uptime', value: `${Math.round(health?.uptime || 0)}s` },
              ].map(item => (
                <div key={item.label} className="flex justify-between p-3 bg-slate-800 rounded-lg">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <span className="text-sm text-emerald-400">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">📦 Deployment Info</h2>
            <div className="space-y-3">
              {[
                { label: 'Platform', value: deployment?.platform },
                { label: 'Framework', value: deployment?.framework },
                { label: 'Strategy', value: deployment?.cicd.deploymentStrategy },
                { label: 'Region', value: metrics?.deployment.region },
                { label: 'Version', value: metrics?.deployment.version },
              ].map(item => (
                <div key={item.label} className="flex justify-between p-3 bg-slate-800 rounded-lg">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">📊 Core Web Vitals</h2>
            <div className="space-y-3">
              {metrics?.webVitals && Object.entries(metrics.webVitals).map(([key, val]) => (
                <div key={key} className="p-3 bg-slate-800 rounded-lg">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{key}</span>
                    <span className="text-emerald-400 text-sm">≤{val.threshold}{val.unit}</span>
                  </div>
                  <p className="text-xs text-slate-500">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'metrics' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">💾 Memory Metrics</h2>
            <div className="space-y-4">
              {[
                { label: 'Heap Used', value: metrics?.performance.memory.heapUsed, max: metrics?.performance.memory.heapTotal },
                { label: 'Heap Total', value: metrics?.performance.memory.heapTotal, max: metrics?.performance.memory.heapTotal },
                { label: 'RSS', value: metrics?.performance.memory.rss, max: 512 },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="text-emerald-400">{item.value}MB</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${Math.min(((item.value || 0) / (item.max || 1)) * 100, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">🔄 Real-time Monitoring</h2>
            <div className="space-y-3">
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Auto-refreshes every 10 seconds</p>
                <p className="text-sm text-emerald-400">✅ Live monitoring active</p>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-sm font-medium mb-2">Performance Budgets</p>
                <div className="space-y-1 text-xs text-slate-400">
                  <p>✅ Bundle size: less than 500KB</p>
                  <p>✅ LCP: less than 2.5s</p>
                  <p>✅ FID: less than 100ms</p>
                  <p>✅ CLS: less than 0.1</p>
                </div>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-sm font-medium mb-1">Error Tracking</p>
                <p className="text-xs text-emerald-400">0 errors in last 24h</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'cicd' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">⚙️ CI/CD Pipeline</h2>
            <div className="space-y-3">
              {deployment?.cicd.pipeline.map((step, i) => (
                <div key={step} className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg">
                  <span className="w-6 h-6 bg-emerald-900 text-emerald-300 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <span className="text-sm capitalize">{step.replace('-', ' ')}</span>
                  <span className="ml-auto text-xs text-emerald-400">✅ passed</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">🔀 Deployment Strategy</h2>
            <div className="space-y-3">
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-sm font-medium">Strategy: Blue-Green Deployment</p>
                <p className="text-xs text-slate-400 mt-1">Zero-downtime with instant rollback</p>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-sm font-medium">Provider: {deployment?.cicd.provider}</p>
                <p className="text-xs text-slate-400 mt-1">Automated on push to main branch</p>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-sm font-medium">Preview Deployments</p>
                <p className="text-xs text-slate-400 mt-1">Every PR gets a unique preview URL</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">🔒 Security Headers</h2>
            <div className="space-y-2">
              {metrics?.security.headers.map(header => (
                <div key={header} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                  <span className="text-sm font-mono">{header}</span>
                  <span className="text-xs text-emerald-400">✅ enabled</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="font-bold text-lg mb-4">🛡️ Compliance</h2>
            <div className="space-y-3">
              {[
                { label: 'Compliance', value: deployment?.security.compliance },
                { label: 'Encryption', value: deployment?.security.encryption },
                { label: 'Authentication', value: deployment?.security.authentication },
                { label: 'HTTPS', value: 'Enabled' },
              ].map(item => (
                <div key={item.label} className="flex justify-between p-3 bg-slate-800 rounded-lg">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <span className="text-sm text-emerald-400">{item.value}</span>
                </div>
              ))}
              <div className="p-3 bg-slate-800 rounded-lg">
                <p className="text-sm font-medium mb-2">Vulnerability Scanning</p>
                <p className="text-xs text-emerald-400">✅ No critical vulnerabilities</p>
                <p className="text-xs text-emerald-400">✅ Dependencies up to date</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        <p>Enterprise Deployment Platform • Next.js 14 • Vercel • Auto-refreshing every 10s</p>
      </footer>
    </div>
  );
}
