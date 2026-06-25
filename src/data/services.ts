export type ServiceType   = 'Compute' | 'Storage' | 'Networking' | 'Database' | 'Security'
export type ServiceStatus = 'Active' | 'Provisioning' | 'Error'
export type Region        = 'us-east-1' | 'us-west-2' | 'eu-west-1' | 'ap-southeast-1'

export interface Service {
  id: string
  name: string
  type: ServiceType
  status: ServiceStatus
  region: Region
  cost: number
  specs: string
  createdAt: string
}

export const SERVICES: Service[] = [
  { id: '1',  name: 'prod-web-server-01',     type: 'Compute',    status: 'Active',       region: 'us-east-1',      cost: 120,  specs: '4 vCPU · 16 GB RAM',      createdAt: '2024-09-12' },
  { id: '2',  name: 'media-storage-bucket',   type: 'Storage',    status: 'Active',       region: 'us-west-2',      cost: 45,   specs: '2 TB · S3-compatible',     createdAt: '2024-08-04' },
  { id: '3',  name: 'vpc-prod-us-east',       type: 'Networking', status: 'Active',       region: 'us-east-1',      cost: 25,   specs: '10 Gbps · Private VPC',    createdAt: '2024-07-20' },
  { id: '4',  name: 'postgres-primary',       type: 'Database',   status: 'Active',       region: 'us-east-1',      cost: 200,  specs: '8 vCPU · 32 GB · 500 GB',  createdAt: '2024-06-15' },
  { id: '5',  name: 'waf-prod',               type: 'Security',   status: 'Active',       region: 'us-east-1',      cost: 80,   specs: 'WAF · DDoS protection',    createdAt: '2024-10-01' },
  { id: '6',  name: 'staging-app-server',     type: 'Compute',    status: 'Provisioning', region: 'us-west-2',      cost: 60,   specs: '2 vCPU · 8 GB RAM',        createdAt: '2024-11-28' },
  { id: '7',  name: 'backup-archive-cold',    type: 'Storage',    status: 'Active',       region: 'eu-west-1',      cost: 12,   specs: '10 TB · Cold archive',     createdAt: '2024-05-10' },
  { id: '8',  name: 'cdn-edge-global',        type: 'Networking', status: 'Error',        region: 'us-east-1',      cost: 95,   specs: 'Edge · 50 PoPs global',    createdAt: '2024-10-18' },
  { id: '9',  name: 'redis-cache-prod',       type: 'Database',   status: 'Active',       region: 'us-east-1',      cost: 75,   specs: '4 GB · In-memory cache',   createdAt: '2024-09-05' },
  { id: '10', name: 'secrets-vault-prod',     type: 'Security',   status: 'Active',       region: 'us-west-2',      cost: 50,   specs: 'KMS · Secrets Manager',    createdAt: '2024-08-22' },
  { id: '11', name: 'ml-training-cluster',    type: 'Compute',    status: 'Provisioning', region: 'us-west-2',      cost: 480,  specs: '8× GPU · 256 GB RAM',      createdAt: '2024-11-29' },
  { id: '12', name: 'logs-hot-storage',       type: 'Storage',    status: 'Active',       region: 'us-east-1',      cost: 68,   specs: '500 GB · NVMe SSD',        createdAt: '2024-07-08' },
  { id: '13', name: 'private-link-eu',        type: 'Networking', status: 'Active',       region: 'eu-west-1',      cost: 30,   specs: 'Private Link · VLAN',      createdAt: '2024-09-30' },
  { id: '14', name: 'analytics-warehouse',    type: 'Database',   status: 'Error',        region: 'us-east-1',      cost: 340,  specs: '64 TB · Columnar store',   createdAt: '2024-06-01' },
  { id: '15', name: 'ddos-shield-apac',       type: 'Security',   status: 'Active',       region: 'ap-southeast-1', cost: 65,   specs: 'Layer 3/4 · Always-on',    createdAt: '2024-10-12' },
  { id: '16', name: 'api-gateway-prod',       type: 'Networking', status: 'Active',       region: 'us-east-1',      cost: 40,   specs: 'API GW · 100K req/s',      createdAt: '2024-08-15' },
  { id: '17', name: 'dev-sandbox-01',         type: 'Compute',    status: 'Active',       region: 'us-west-2',      cost: 20,   specs: '1 vCPU · 2 GB RAM',        createdAt: '2024-11-01' },
  { id: '18', name: 'mysql-replica-eu',       type: 'Database',   status: 'Active',       region: 'eu-west-1',      cost: 150,  specs: '4 vCPU · 16 GB · 1 TB',    createdAt: '2024-07-25' },
  { id: '19', name: 'iam-enterprise',         type: 'Security',   status: 'Active',       region: 'us-east-1',      cost: 120,  specs: 'SSO · RBAC · MFA',         createdAt: '2024-04-18' },
  { id: '20', name: 'object-store-apac',      type: 'Storage',    status: 'Provisioning', region: 'ap-southeast-1', cost: 55,   specs: '5 TB · Multi-region sync', createdAt: '2024-11-27' },
]

export const SERVICE_TYPES: ServiceType[]   = ['Compute', 'Storage', 'Networking', 'Database', 'Security']
export const SERVICE_STATUSES: ServiceStatus[] = ['Active', 'Provisioning', 'Error']
export const REGIONS: Region[] = ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1']
