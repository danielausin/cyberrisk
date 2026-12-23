
import { Asset, HistoricalRiskData, TreatmentPlanStatus, GRCCompliance, Opportunity, OpportunityStatus, AssetSecurityDimension, Control, Risk } from './types';

const calculateAssetValue = (valuation: { [key in AssetSecurityDimension]: number }): { totalValue: number, passesToPhaseII: boolean } => {
  const totalValue = Object.values(valuation).reduce((sum, val) => sum + val, 0);
  const passesToPhaseII = totalValue >= 13 || Object.values(valuation).some(v => v === 4);
  return { totalValue, passesToPhaseII };
};

const rawAssets: Omit<Asset, 'totalValue' | 'passesToPhaseII'>[] = [
  { id: 'ACT-001', name: 'Servidor de Base de Datos Principal', description: 'Contiene datos de clientes y transacciones', group: 'Infraestructura Crítica', owner: 'Equipo de TI', valuation: { [AssetSecurityDimension.Confidentiality]: 4, [AssetSecurityDimension.Integrity]: 4, [AssetSecurityDimension.Availability]: 4, [AssetSecurityDimension.Authenticity]: 3, [AssetSecurityDimension.Traceability]: 3 } },
  { id: 'ACT-002', name: 'Plataforma CRM', description: 'Software para gestión de relaciones con clientes', group: 'Aplicaciones de Negocio', owner: 'Departamento de Ventas', valuation: { [AssetSecurityDimension.Confidentiality]: 3, [AssetSecurityDimension.Integrity]: 3, [AssetSecurityDimension.Availability]: 4, [AssetSecurityDimension.Authenticity]: 2, [AssetSecurityDimension.Traceability]: 2 } },
  { id: 'ACT-003', name: 'Firewall Perimetral', description: 'Protege la red interna de amenazas externas', group: 'Seguridad de Red', owner: 'Equipo de Seguridad', valuation: { [AssetSecurityDimension.Confidentiality]: 2, [AssetSecurityDimension.Integrity]: 4, [AssetSecurityDimension.Availability]: 4, [AssetSecurityDimension.Authenticity]: 3, [AssetSecurityDimension.Traceability]: 3 } },
  { id: 'ACT-004', name: 'Sistema de Ficheros Departamental', description: 'Almacena documentos de marketing y ventas', group: 'Almacenamiento de Datos', owner: 'Departamento de Marketing', valuation: { [AssetSecurityDimension.Confidentiality]: 2, [AssetSecurityDimension.Integrity]: 2, [AssetSecurityDimension.Availability]: 3, [AssetSecurityDimension.Authenticity]: 1, [AssetSecurityDimension.Traceability]: 1 } },
  { id: 'ACT-005', name: 'Servidor Web Público', description: 'Aloja la página web corporativa', group: 'Infraestructura Crítica', owner: 'Equipo de TI', valuation: { [AssetSecurityDimension.Confidentiality]: 1, [AssetSecurityDimension.Integrity]: 3, [AssetSecurityDimension.Availability]: 4, [AssetSecurityDimension.Authenticity]: 2, [AssetSecurityDimension.Traceability]: 2 } },
];

export const MOCK_ASSETS: Asset[] = rawAssets.map(asset => {
  const { totalValue, passesToPhaseII } = calculateAssetValue(asset.valuation);
  return { ...asset, totalValue, passesToPhaseII };
});

export const MOCK_HISTORICAL_RISK: HistoricalRiskData[] = [
  { year: 2018, intrinsicRisk: 12.5, residualRisk: 6.8 },
  { year: 2019, intrinsicRisk: 12.8, residualRisk: 6.5 },
  { year: 2020, intrinsicRisk: 13.2, residualRisk: 6.1 },
  { year: 2021, intrinsicRisk: 13.0, residualRisk: 5.5 },
  { year: 2022, intrinsicRisk: 12.7, residualRisk: 5.0 },
  { year: 2023, intrinsicRisk: 12.9, residualRisk: 4.8 },
  { year: 2024, intrinsicRisk: 13.5, residualRisk: 4.5 },
  { year: 2025, intrinsicRisk: 14.1, residualRisk: 4.2 },
];

export const MOCK_TREATMENT_STATUS: TreatmentPlanStatus[] = [
  { status: 'Completed', count: 120 },
  { status: 'T1', count: 15 },
  { status: 'T2', count: 8 },
  { status: 'T3', count: 5 },
  { status: 'T4', count: 2 },
  { status: 'Pending', count: 10 },
];

export const MOCK_GRC_COMPLIANCE: GRCCompliance[] = [
  { framework: 'ISO 27002', assetGroup: 'Infraestructura Crítica', coverage: 85 },
  { framework: 'ISO 27002', assetGroup: 'Aplicaciones de Negocio', coverage: 92 },
  { framework: 'ENS', assetGroup: 'Infraestructura Crítica', coverage: 78 },
  { framework: 'ENS', assetGroup: 'Aplicaciones de Negocio', coverage: 88 },
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  { id: 'OPP-001', name: 'Automatización de Parches de Seguridad', viability: 'Alta', action: 'Implementar Ansible para despliegue automático', owner: 'Equipo de Sistemas', dueDate: '2024-12-31', status: OpportunityStatus.InProgress },
  { id: 'OPP-002', name: 'Programa de Concienciación sobre Phishing', viability: 'Alta', action: 'Realizar campañas de simulación trimestrales', owner: 'Equipo de Seguridad', dueDate: '2024-11-30', status: OpportunityStatus.InProgress },
  { id: 'OPP-003', name: 'Mejora de la Segmentación de Red', viability: 'Media', action: 'Definir e implementar nuevas VLANs para DMZ', owner: 'Equipo de Redes', dueDate: '2025-03-01', status: OpportunityStatus.InProgress },
  { id: 'OPP-004', name: 'Actualización del Sistema de Backup', viability: 'Alta', action: 'Migrar a una solución de backup inmutable', owner: 'Equipo de TI', dueDate: '2024-09-30', status: OpportunityStatus.Closed },
];

export const MOCK_ISO_CONTROLS: Control[] = [
    { id: 'ISO-5.1', name: 'Políticas para la seguridad de la información', framework: 'ISO 27002', description: 'Se debe definir, aprobar, publicar y comunicar un conjunto de políticas para la seguridad de la información.', impactReduction: 0, probabilityReduction: 1 },
    { id: 'ISO-5.12', name: 'Clasificación de la información', framework: 'ISO 27002', description: 'La información se debe clasificar en función de las necesidades de la organización.', impactReduction: 1, probabilityReduction: 0 },
    { id: 'ISO-5.15', name: 'Control de acceso', framework: 'ISO 27002', description: 'Se deben establecer y documentar los requisitos de negocio para el control de acceso.', impactReduction: 2, probabilityReduction: 1 },
    { id: 'ISO-5.37', name: 'Procedimientos operativos documentados', framework: 'ISO 27002', description: 'Los procedimientos operativos deben estar documentados y disponibles para todo el personal que los necesite.', impactReduction: 0, probabilityReduction: 1 },
    { id: 'ISO-8.25', name: 'Ciclo de vida de desarrollo seguro', framework: 'ISO 27002', description: 'La seguridad de la información debe ser una parte integral de los sistemas de información a lo largo de todo su ciclo de vida.', impactReduction: 1, probabilityReduction: 1 },
];

export const MOCK_ENS_CONTROLS: Control[] = [
    { id: 'ENS-op.pl.1', name: 'Análisis de riesgos', framework: 'ENS', description: 'Realizar un análisis de riesgos, que se revisará periódicamente o cuando se produzcan cambios significativos.', impactReduction: 0, probabilityReduction: 1 },
    { id: 'ENS-op.exp.2', name: 'Configuración de seguridad', framework: 'ENS', description: 'Se establecerá una configuración estándar de seguridad para todos los sistemas.', impactReduction: 1, probabilityReduction: 1 },
    { id: 'ENS-op.acc.1', name: 'Identificación', framework: 'ENS', description: 'Todo acceso a la información o a los servicios requerirá una identificación inequívoca del actor.', impactReduction: 2, probabilityReduction: 1 },
    { id: 'ENS-mp.si.2', name: 'Criptografía', framework: 'ENS', description: 'La información sensible será cifrada para proteger su confidencialidad e integridad.', impactReduction: 2, probabilityReduction: 0 },
    { id: 'ENS-op.exp.6', name: 'Protección frente a código dañino', framework: 'ENS', description: 'Se desplegará protección contra código dañino en todos los sistemas susceptibles.', impactReduction: 1, probabilityReduction: 2 },
];

export const MOCK_ALL_CONTROLS: Control[] = [...MOCK_ISO_CONTROLS, ...MOCK_ENS_CONTROLS];

export const MOCK_RISKS: Risk[] = [
    { id: 'RISK-001', assetId: 'ACT-001', threat: 'Acceso no autorizado a la base de datos', intrinsicImpact: 4, intrinsicProbability: 3, treatmentAction: 'Mitigar', appliedControlIds: ['ISO-5.15', 'ENS-op.acc.1'], residualImpact: 1, residualProbability: 1 },
    { id: 'RISK-002', assetId: 'ACT-001', threat: 'Fuga de datos por malware', intrinsicImpact: 4, intrinsicProbability: 2, treatmentAction: 'Mitigar', appliedControlIds: ['ENS-op.exp.6', 'ISO-5.37'], residualImpact: 3, residualProbability: 1 },
    { id: 'RISK-003', assetId: 'ACT-002', threat: 'Interrupción del servicio CRM por ataque DoS', intrinsicImpact: 3, intrinsicProbability: 2, treatmentAction: 'Mitigar', appliedControlIds: [], residualImpact: 3, residualProbability: 2 },
    { id: 'RISK-004', assetId: 'ACT-003', threat: 'Configuración errónea del firewall permitiendo tráfico malicioso', intrinsicImpact: 4, intrinsicProbability: 2, treatmentAction: 'Mitigar', appliedControlIds: ['ENS-op.exp.2'], residualImpact: 3, residualProbability: 1 },
];