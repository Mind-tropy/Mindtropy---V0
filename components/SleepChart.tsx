
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { SleepResult } from '../types';
import { format } from 'date-fns';

interface SleepChartProps {
  data: SleepResult[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-3 bg-slate-700/80 backdrop-blur-sm border border-slate-600 rounded-md shadow-lg text-sm">
        <p className="font-bold text-slate-100">{`Date: ${format(new Date(label), 'MMM d')}`}</p>
        <p className="text-violet-300">{`Sleep: ${payload[0].value} minutes`}</p>
        <p className="text-slate-300">{`Status: ${data.sleep_status}`}</p>
      </div>
    );
  }
  return null;
};


const SleepChart: React.FC<SleepChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    ...item,
    date: item.date
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis 
          dataKey="date" 
          tickFormatter={(tick) => format(new Date(tick), 'M/d')}
          stroke="#94a3b8"
          fontSize={12}
        />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}/>
        <Legend wrapperStyle={{fontSize: "12px"}}/>
        <Bar 
          dataKey="total_minutes_asleep" 
          name="Minutes Asleep" 
          fill="#8b5cf6" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default SleepChart;
