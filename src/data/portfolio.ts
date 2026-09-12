export type PortfolioItem = {
  id: string; name: string; titleLines: [string, string]; category: string
  description: string; detail: string; image: string; video?: string; tags: string[]
  status?: 'LIVE' | 'BETA' | 'INTERNAL' | 'ARCHIVED'
  statusLabel?: string; liveUrl?: string; liveVerifiedOn?: string; designUrl?: string
}
// Source: supplied CONTENT.md section 06 and existing media. LIVE needs a checked URL.
export const portfolioItems: PortfolioItem[] = [
  { id: 'ai-platform', name: 'NEPTABOLT AI PLATFORM', titleLines: ['NEPTABOLT', 'AI PLATFORM'], category: 'AI INFRASTRUCTURE', description: 'Enterprise AI infrastructure.', detail: 'Controlled foundations for model access, retrieval, security boundaries, and enterprise AI integration.', image: '/media/labs/neptabolt-ai-platform.jpeg', video: '/media/labs/neptabolt-ai-platform.mp4', tags: ['LLM GATEWAY', 'RAG', 'ENTERPRISE SECURITY'] },
  { id: 'devops-accelerator', name: 'DEVOPS ACCELERATOR', titleLines: ['DEVOPS', 'ACCELERATOR'], category: 'DELIVERY INFRASTRUCTURE', description: 'Production infrastructure and CI/CD foundations.', detail: 'Reusable infrastructure and release foundations for teams that need to ship without beginning from an empty environment.', image: '/media/labs/devops-accelerator.jpeg', video: '/media/labs/devops-accelerator.mp4', tags: ['TERRAFORM', 'KUBERNETES', 'CI/CD'] },
  { id: 'saas-starter-kit', name: 'SAAS STARTER KIT', titleLines: ['SAAS', 'STARTER KIT'], category: 'SAAS FOUNDATION', status: 'BETA', statusLabel: 'PRIVATE BETA', description: 'Foundation for modern multi-tenant B2B SaaS products.', detail: 'A production-minded starting structure for the repeated engineering beneath authentication, tenancy, billing, administration, and deployment.', image: '/media/labs/saas-starter-kit.jpeg', video: '/media/labs/saas-starter-kit.mp4', tags: ['NEXT.JS', 'MULTI-TENANT', 'STRIPE'] },
]
export const liveProducts = portfolioItems.filter(item => item.status === 'LIVE' && item.liveUrl && item.liveVerifiedOn)
