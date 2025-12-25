import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const ScoreChart = ({ data }) => {
  const chartData = {
    labels: ['Pronunciation', 'Fluency', 'Vocabulary', 'Grammar'],
    datasets: [
      {
        label: 'Student Score',
        data: [
            data.pronunciation, 
            data.fluency, 
            data.vocabulary, 
            data.grammar
        ],
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    scales: {
      r: {
        min: 0,
        max: 9, // Scores are in range 0-9 [cite: 28]
        ticks: { stepSize: 1 }
      },
    },
  };

  return <div style={{ maxWidth: '400px', margin: '0 auto' }}><Radar data={chartData} options={options} /></div>;
};

export default ScoreChart;