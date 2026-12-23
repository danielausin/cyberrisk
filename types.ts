
export enum AssetSecurityDimension {
  Confidentiality = 'Confidencialidad',
  Integrity = 'Integridad',
  Availability = 'Disponibilidad',
  Authenticity = 'Autenticidad',
  Traceability = 'Trazabilidad',
}

export interface Asset {
  id: string;
  name: string;
  description: string;
  group: string;
  owner: string;
  valuation: {
    [key in AssetSecurityDimension]: number;
  };
  totalValue: number;
  passesToPhaseII: boolean;
}

export interface HistoricalRiskData {
  year: number;
  intrinsicRisk: number;
  residualRisk: number;
}

export interface TreatmentPlanStatus {
  status: 'T1' | 'T2' | 'T3' | 'T4' | 'Completed' | 'Pending';
  count: number;
}

export interface GRCCompliance {
  framework: 'ISO 27002' | 'ENS';
  coverage: number;
  assetGroup: string;
}

export enum OpportunityStatus {
  InProgress = 'En Progreso',
  Closed = 'Cerrada',
}

export interface Opportunity {
  id: string;
  name: string;
  viability: 'Alta' | 'Media' | 'Baja';
  action: string;
  owner: string;
  dueDate: string;
  status: OpportunityStatus;
}

export type ViewType = 'dashboard' | 'assets' | 'risks' | 'opportunities' | 'controls';

export interface Control {
  id: string;
  name: string;
  framework: 'ISO 27002' | 'ENS';
  description: string;
  impactReduction: number;
  probabilityReduction: number;
}

export interface Risk {
  id: string;
  assetId: string;
  threat: string;
  intrinsicImpact: number;
  intrinsicProbability: number;
  treatmentAction: string;
  appliedControlIds: string[];
  residualImpact: number;
  residualProbability: number;
}