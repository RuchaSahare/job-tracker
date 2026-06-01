import React from 'react';
import { useAppContext } from '../context/appContext';
import Wrapper from '../assets/wrappers/ChartsContainer';
import BarChart from './BarChart';

export default function ChartsContainer() {
  const { stats } = useAppContext();

  const data = [
    {
      name: 'Pending',
      count: stats.pending || 0,
      color: '#facc15',
    },
    {
      name: 'Interview',
      count: stats.interview || 0,
      color: '#22c55e',
    },
    {
      name: 'Declined',
      count: stats.declined || 0,
      color: '#ef4444',
    },
  ];

  return (
    <Wrapper>
      <h4>Job Status Overview</h4>
      <BarChart data={data} />
    </Wrapper>
  );
}