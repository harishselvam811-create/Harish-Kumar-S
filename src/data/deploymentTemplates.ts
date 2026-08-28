export interface DeploymentPlatformInfo {
  id: string;
  name: string;
  category: string;
  badge: string;
  icon: string;
  configFile: string;
  configLanguage: string;
  configContent: string;
  deploySteps: string[];
  features: string[];
  cliCommand: string;
}

export const DEPLOYMENT_PLATFORMS: DeploymentPlatformInfo[] = [
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Edge Network & Serverless',
    badge: 'Recommended for Edge / Next',
    icon: 'Triangle',
    configFile: 'vercel.json',
    configLanguage: 'json',
    cliCommand: 'npx vercel --prod',
    configContent: `{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "handle": "filesystem"
    },
    {
      "src": "/assets/(.*)",
      "headers": {
        "cache-control": "public, max-age=31536000, immutable"
      },
      "dest": "/assets/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}`,
    deploySteps: [
      'Install Vercel CLI via "npm i -g vercel" or link GitHub repo directly at vercel.com',
      'Set Build Command: "npm run build" and Output Directory: "dist"',
      'Inject Secret Environment Variable: GEMINI_API_KEY into Project Settings > Environment Variables',
      'Deploy automatically on Git push or execute "npx vercel --prod"'
    ],
    features: [
      'Global Anycast Edge CDN with sub-30ms static asset delivery',
      'Automated preview URLs for every pull request branch',
      'Instant Cache Invalidation & Brotli compression standard'
    ]
  },
  {
    id: 'netlify',
    name: 'Netlify',
    category: 'Jamstack & Serverless CDN',
    badge: 'Instant Git CI/CD',
    icon: 'Globe',
    configFile: 'netlify.toml',
    configLanguage: 'toml',
    cliCommand: 'npx netlify deploy --prod',
    configContent: `[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
    X-Content-Type-Options = "nosniff"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    Referrer-Policy = "strict-origin-when-cross-origin"`,
    deploySteps: [
      'Connect your repository in Netlify Dashboard (App > Import an existing project)',
      'Select Base directory: "." and Publish directory: "dist"',
      'Add GEMINI_API_KEY under Site Configuration > Environment variables',
      'Deploy with 1-click or run "netlify deploy --prod --dir=dist"'
    ],
    features: [
      'Built-in Netlify Edge CDN & serverless functions',
      'Form handling and split testing / branch previews out of the box',
      'Immutable asset caching with automated gzip/brotli encodings'
    ]
  },
  {
    id: 'render',
    name: 'Render',
    category: 'Full-Stack Web Services & Containers',
    badge: 'Native Node.js / Docker',
    icon: 'Server',
    configFile: 'render.yaml',
    configLanguage: 'yaml',
    cliCommand: 'render blueprints create',
    configContent: `services:
  - type: web
    name: apex-ecommerce-capstone
    env: node
    plan: starter
    region: oregon
    buildCommand: npm install && npm run build
    startCommand: npm start
    autoDeploy: true
    envVars:
      - key: NODE_ENV
        value: production
      - key: PORT
        value: 3000
      - key: GEMINI_API_KEY
        sync: false
    healthCheckPath: /api/health`,
    deploySteps: [
      'Create a new Web Service on dashboard.render.com linked to your Git repo',
      'Set Build Command: "npm install && npm run build" and Start Command: "npm start"',
      'Add GEMINI_API_KEY in Environment Variables tab',
      'Render automatically provisions SSL certificate and deploys with live zero-downtime rolling updates'
    ],
    features: [
      'Full Express.js custom server execution with WebSocket/SSE support',
      'Zero-downtime rolling deployments with automated healthchecks',
      'Automatic TLS/SSL certificate generation and custom domains'
    ]
  },
  {
    id: 'docker',
    name: 'Google Cloud Run / Docker',
    category: 'Containerized Cloud Infrastructure',
    badge: 'Cloud Native Container',
    icon: 'Box',
    configFile: 'Dockerfile',
    configLanguage: 'dockerfile',
    cliCommand: 'gcloud run deploy --source .',
    configContent: `# Multi-stage High-Performance Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3000

USER node
CMD ["node", "dist/server.cjs"]`,
    deploySteps: [
      'Verify local build test with "npm run build"',
      'Deploy container directly using Google Cloud SDK: "gcloud run deploy apex-store --source . --port 3000"',
      'Set runtime secrets: "gcloud run services update apex-store --set-env-vars GEMINI_API_KEY=xxx"',
      'Access live globally auto-scaled Cloud Run service URL with automatic HTTPS'
    ],
    features: [
      'Scale to zero cost savings with rapid sub-second container cold-starts',
      'Standardized OCI container image running identically in dev, staging, and production',
      'Direct integration with Google Cloud Load Balancing and VPC networking'
    ]
  }
];

export const ARCHITECTURE_LAYERS = [
  {
    layer: 'Presentation & UI Layer',
    tech: 'React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons',
    description: 'Modular component architecture with responsive layout, zero-CLS image loading, accessible semantic HTML5, and client-side route transitions.'
  },
  {
    layer: 'Client Routing & State Management',
    tech: 'History/Hash State, React Context API, LocalStorage Persistence',
    description: 'Reactive global store managing shopping cart, product wishlist, filter state, active orders, currency conversion, and AI shopping advisor interactions.'
  },
  {
    layer: 'Full-Stack Server & REST API',
    tech: 'Node.js, Express.js 4.21, Vite Middleware, esbuild Bundler',
    description: 'Unified full-stack server serving static optimized bundles in production and providing REST API endpoints (/api/products, /api/orders, /api/reviews, /api/gemini/advisor).'
  },
  {
    layer: 'AI Intelligence & GenAI Engine',
    tech: 'Google GenAI SDK (@google/genai), Gemini 3.7 Flash',
    description: 'Server-side AI product advisor, real-time customer review sentiment synthesizer, smart search assistance with telemetry user-agent headers.'
  },
  {
    layer: 'Asset Optimization & Performance',
    tech: 'Vite Rollup Chunk Splitting, Unsplash CDN WebP, CSS Minification',
    description: 'Sub-100ms first contentful paint, lazy-loaded offscreen images, 1-year immutable cache headers on static assets, and tree-shaken production bundles.'
  }
];
