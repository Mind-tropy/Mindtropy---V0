
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { HRVResult } from '../types';
import { format } from 'date-fns';

interface HRVChartProps {
  data: HRVResult[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-3 bg-slate-700/80 backdrop-blur-sm border border-slate-600 rounded-md shadow-lg text-sm">
        <p className="font-bold text-slate-100">{`Date: ${format(new Date(label), 'MMM d')}`}</p>
        <p className="text-cyan-300">{`RMSSD: ${payload[0].value.toFixed(2)} ms`}</p>
        <p className="text-slate-300">{`HRV Status: ${data.hrv_status}`}</p>
        <p className="text-slate-300">{`Avg Heart Rate: ${data.average_heart_rate.toFixed(0)} bpm`}</p>
      </div>
    );
  }
  return null;
};

const HRVChart: React.FC<HRVChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    ...item,
    date: item.date,
    rmssd: item.predicted_rmssd.predictions[0].value,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis 
          dataKey="date" 
          tickFormatter={(tick) => format(new Date(tick), 'M/d')}
          stroke="#94a3b8"
          fontSize={12}
        />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{fontSize: "12px"}}/>
        <Line 
          type="monotone" 
          dataKey="rmssd" 
          name="Predicted RMSSD (ms)" 
          stroke="#22d3ee" 
          strokeWidth={2}
          dot={{ r: 4, fill: '#22d3ee' }}
          activeDot={{ r: 6, stroke: '#06b6d4' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default HRVChart;
