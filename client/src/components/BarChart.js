import React from 'react';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts';

export default function BarChartComponent({ data }) {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={data} margin={{ top: 50 }}>
        <CartesianGrid stroke='#ccc' strokeDasharray='3 3' />
        <XAxis dataKey='name' />
        <YAxis allowDecimals={false} />
        <Tooltip />

        <Bar dataKey='count'>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}