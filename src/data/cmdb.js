// Données fictives de la CMDB (en dur, comme les chambres de WaveStay).
// L'identifiant d'un CI est aussi son nom : un slug lisible (ex. « srv-web-01 »).

export const TYPES = {
  application: 'Application',
  service: 'Service',
  database: 'Base de données',
  server: 'Serveur',
}

export const ENVIRONMENTS = {
  prod: 'Production',
  staging: 'Préproduction',
  dev: 'Développement',
}

export const STATUSES = {
  planned: 'Prévu',
  active: 'Actif',
  retired: 'Retiré',
}

// label : « source <label> cible » · inverse : « cible <inverse> source »
export const RELATION_TYPES = {
  depends_on: { label: 'dépend de', inverse: 'est utilisé par' },
  hosted_on: { label: 'est hébergé sur', inverse: 'héberge' },
  connects_to: { label: 'communique avec', inverse: 'reçoit des appels de' },
}

export const items = [
  // --- Applications ---
  {
    id: 'app-crm',
    type: 'application',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-ventes',
    description: 'CRM interne',
  },
  {
    id: 'app-crm-stg',
    type: 'application',
    environment: 'staging',
    status: 'active',
    owner: 'equipe-ventes',
    description: 'CRM interne, instance de préproduction',
  },
  {
    id: 'app-portail-client',
    type: 'application',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-digital',
    description: 'Portail client',
  },

  // --- Services transverses ---
  {
    id: 'svc-auth',
    type: 'service',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-securite',
    description: 'Authentification SSO',
  },
  {
    id: 'svc-mail',
    type: 'service',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-infra',
    description: "Relais d'envoi d'e-mails",
  },

  // --- Bases de données ---
  {
    id: 'db-crm-prod',
    type: 'database',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-dba',
    description: 'Base PostgreSQL du CRM',
  },

  // --- Serveurs ---
  {
    id: 'srv-web-01',
    type: 'server',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-infra',
    description: 'Serveur web applicatif',
  },
  {
    id: 'srv-web-02',
    type: 'server',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-infra',
    description: 'Serveur web applicatif (secours)',
  },
  {
    id: 'srv-db-01',
    type: 'server',
    environment: 'prod',
    status: 'active',
    owner: 'equipe-dba',
    description: 'Serveur de bases de données',
  },
  {
    id: 'srv-web-stg-01',
    type: 'server',
    environment: 'staging',
    status: 'active',
    owner: 'equipe-infra',
    description: 'Serveur web de préproduction',
  },
  {
    id: 'srv-legacy-01',
    type: 'server',
    environment: 'prod',
    status: 'retired',
    owner: 'equipe-infra',
    description: 'Ancien serveur, décommissionné',
  },
]

// Relation orientée : source --type--> target
export const relations = [
  { source: 'app-crm', type: 'hosted_on', target: 'srv-web-01' },
  { source: 'app-crm', type: 'hosted_on', target: 'srv-web-02' },
  { source: 'app-crm', type: 'depends_on', target: 'db-crm-prod' },
  { source: 'app-crm', type: 'depends_on', target: 'svc-auth' },
  { source: 'app-crm', type: 'connects_to', target: 'svc-mail' },
  { source: 'db-crm-prod', type: 'hosted_on', target: 'srv-db-01' },
  { source: 'app-portail-client', type: 'hosted_on', target: 'srv-web-02' },
  { source: 'app-portail-client', type: 'depends_on', target: 'svc-auth' },
  { source: 'app-portail-client', type: 'connects_to', target: 'app-crm' },
  { source: 'app-crm-stg', type: 'hosted_on', target: 'srv-web-stg-01' },
]

export function getItemById(id) {
  return items.find((item) => item.id === id)
}

export function getRelationsOf(id) {
  return {
    outgoing: relations.filter((r) => r.source === id),
    incoming: relations.filter((r) => r.target === id),
  }
}
