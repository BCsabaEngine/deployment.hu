import type { StackGroup } from '~/types';

export const frontend: StackGroup = {
  title: 'Nyelv és frontend',
  items: [
    { name: 'TypeScript', icon: 'tabler:brand-typescript' },
    { name: 'React', icon: 'tabler:brand-react' },
    { name: 'Angular', icon: 'tabler:brand-angular' },
    { name: 'Svelte(Kit)', icon: 'tabler:brand-svelte' },
    { name: 'Next.js', icon: 'tabler:brand-nextjs' },
    { name: 'Astro', icon: 'tabler:brand-astro' },
    { name: 'Micro frontends', icon: 'tabler:forms' },
  ],
};

export const backend: StackGroup = {
  title: 'Backend és architektúra',
  items: [
    { name: 'Node.js', icon: 'tabler:brand-nodejs' },
    { name: 'Bun', icon: 'tabler:bread' },
    { name: 'NestJS', icon: 'tabler:server' },
    { name: 'Microservices', icon: 'tabler:topology-star-3' },
    { name: 'Backend for Frontend', icon: 'tabler:arrows-split' },
    { name: 'API', icon: 'tabler:api' },
    { name: 'MCP', icon: 'tabler:plug-connected' },
    { name: 'GraphQL', icon: 'tabler:brand-graphql' },
    { name: 'Kafka', icon: 'tabler:broadcast' },
    { name: 'Service Bus', icon: 'tabler:bus' },
  ],
};

export const data: StackGroup = {
  title: 'Adatréteg',
  items: [
    { name: 'PostgreSQL', icon: 'tabler:database' },
    { name: 'MySQL', icon: 'tabler:brand-mysql' },
    { name: 'Oracle', icon: 'tabler:database' },
    { name: 'Redis', icon: 'tabler:database-bolt' },
    { name: 'Vektoradatbázis', icon: 'tabler:database-ai' },
    { name: 'ORM', icon: 'tabler:brand-prisma' },
  ],
};

export const infra: StackGroup = {
  title: 'Felhő és infrastruktúra',
  items: [
    { name: 'AWS', icon: 'tabler:brand-aws' },
    { name: 'Azure', icon: 'tabler:brand-azure' },
    { name: 'Kubernetes (k8s)', icon: 'tabler:steering-wheel' },
    { name: 'Docker', icon: 'tabler:brand-docker' },
    { name: 'Terraform', icon: 'tabler:brand-terraform' },
    { name: 'Argo CD', icon: 'tabler:git-merge' },
    { name: 'Helm', icon: 'tabler:anchor' },
    { name: 'Prometheus', icon: 'tabler:flame' },
    { name: 'Grafana', icon: 'tabler:chart-area-line' },
  ],
};

export const ai: StackGroup = {
  title: 'Mesterséges intelligencia',
  items: [
    { name: 'RAG', icon: 'tabler:file-search' },
    { name: 'LLM harness', icon: 'tabler:adjustments-code' },
    { name: 'AI-ügynökök', icon: 'tabler:robot' },
    { name: 'Embedding', icon: 'tabler:vector-triangle' },
    { name: 'Helyi modellfuttatás', icon: 'tabler:cpu' },
    { name: 'OCR', icon: 'tabler:text-scan-2' },
    { name: 'Beszédfelismerés (speech-to-text)', icon: 'tabler:microphone' },
  ],
};

export const workflow: StackGroup = {
  title: 'Fejlesztési folyamat',
  items: [
    { name: 'Git', icon: 'tabler:brand-git' },
    { name: 'CI/CD', icon: 'tabler:infinity' },
    { name: 'Monorepo', icon: 'tabler:folders' },
    { name: 'Nx', icon: 'tabler:binary-tree' },
  ],
};
