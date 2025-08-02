import React from 'react';
import { ChartData } from '../../types/chart';
import SingleSeriesChart from './SingleSeriesChart';
import MultiSeriesChart from './MultiSeriesChart';

interface ChartWrapperProps {
  data: ChartData;
}

const ChartWrapper: React.FC<ChartWrapperProps> = ({ data }) => {
  const isMultiSeries = data.data.some(point => Array.isArray(point[1]));
  
  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-6 border border-gray-700 hover:border-blue-400 transition-all duration-300">
      <h2 className="text-xl font-semibold mb-4 text-center text-gray-200">
        {data.title}
      </h2>
      <div className="h-96 w-full">
        {isMultiSeries ? (
          <MultiSeriesChart data={data.data} />
        ) : (
          <SingleSeriesChart data={data.data} />
        )}
      </div>
    </div>
  );
};

export default ChartWrapper;