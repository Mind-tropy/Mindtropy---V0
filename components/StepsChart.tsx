
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { StepsResult } from '../types';
import { format } from 'date-fns';

interface StepsChartProps {
  data: StepsResult[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-3 bg-slate-700/80 backdrop-blur-sm border border-slate-600 rounded-md shadow-lg text-sm">
        <p className="font-bold text-slate-100">{`Date: ${format(new Date(label), 'MMM d')}`}</p>
        <p className="text-green-300">{`Steps: ${payload[0].value}`}</p>
        <p className="text-slate-300">{`Activity: ${data.activity_status}`}</p>
      </div>
    );
  }
  return null;
};

const StepsChart: React.FC<StepsChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    ...item,
    date: item.date
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis 
          dataKey="date" 
          tickFormatter={(tick) => format(new Date(tick), 'M/d')}
          stroke="#94a3b8"
          fontSize={12}
        />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(74, 222, 128, 0.1)' }}/>
        <Legend wrapperStyle={{fontSize: "12px"}}/>
        <Bar dataKey="steps" name="Steps" fill="#4ade80" radius={[4, 4, 0, 0]}/>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default StepsChart;