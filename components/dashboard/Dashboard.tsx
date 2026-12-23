import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import Card from '../shared/Card';
import { MOCK_HISTORICAL_RISK, MOCK_TREATMENT_STATUS, MOCK_GRC_COMPLIANCE } from '../../constants';

const GRC_COLORS = {
    'ISO 27002': '#3B82F6',
    'ENS': '#10B981',
};

const TREATMENT_COLORS = {
  'Completed': '#10B981', 'T1': '#F59E0B', 'T2': '#F97316', 'T3': '#EF4444', 'T4': '#DC2626', 'Pending': '#6B7280'
};

const Dashboard: React.FC = () => {
  const isoCompliance = MOCK_GRC_COMPLIANCE.filter(c => c.framework === 'ISO 27002');
  const ensCompliance = MOCK_GRC_COMPLIANCE.filter(c => c.framework === 'ENS');

  return (
    <div className="p-8 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card title="Riesgo Intrínseco Promedio" className="text-center">
            <p className="text-4xl font-bold text-red-500">{MOCK_HISTORICAL_RISK[MOCK_HISTORICAL_RISK.length - 1].intrinsicRisk}</p>
            <p className="text-text-muted">Valor actual (2025)</p>
        </Card>
        <Card title="Riesgo Residual Promedio" className="text-center">
            <p className="text-4xl font-bold text-green-500">{MOCK_HISTORICAL_RISK[MOCK_HISTORICAL_RISK.length - 1].residualRisk}</p>
            <p className="text-text-muted">Valor actual (2025)</p>
        </Card>
        <Card title="Oportunidades Abiertas" className="text-center">
             <p className="text-4xl font-bold text-blue-500">3</p>
             <p className="text-text-muted">En progreso</p>
        </Card>
      </div>

      <Card title="Tendencias de Riesgo Histórico (2018-2025)">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={MOCK_HISTORICAL_RISK}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="intrinsicRisk" name="Riesgo Intrínseco" stroke="#EF4444" strokeWidth={2} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="residualRisk" name="Riesgo Residual" stroke="#22C55E" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Eficacia del Plan de Tratamiento (PTR)">
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    {/* FIX: Removed 'activeIndex' and 'activeShape' props to resolve a TypeScript error where these props were not found in the component's type definition. This removes the chart's interactive hover effect. Added 'label' to still display data. */}
                    <Pie
                        data={MOCK_TREATMENT_STATUS as any[]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="count"
                    >
                         {MOCK_TREATMENT_STATUS.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={TREATMENT_COLORS[entry.status]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </Card>
        <Card title="Resumen de Cumplimiento GRC">
           <div className="grid grid-cols-2 gap-4 h-full content-around">
            <div>
              <h4 className="font-semibold text-text-main mb-2">ISO 27002</h4>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={isoCompliance} layout="vertical" margin={{ top: 5, right: 20, left: 100, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 100]} tickFormatter={(tick) => `${tick}%`} />
                  <YAxis type="category" dataKey="assetGroup" width={100} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar dataKey="coverage" fill={GRC_COLORS['ISO 27002']} background={{ fill: '#eee' }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <h4 className="font-semibold text-text-main mb-2">ENS</h4>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={ensCompliance} layout="vertical" margin={{ top: 5, right: 20, left: 100, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 100]} tickFormatter={(tick) => `${tick}%`} />
                  <YAxis type="category" dataKey="assetGroup" width={100} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar dataKey="coverage" fill={GRC_COLORS['ENS']} background={{ fill: '#eee' }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
           </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
