import React, { useEffect, useState } from 'react';
import ChartWrapper from './components/Chart/ChartWrapper';
import data from './assets/data.json';
import { ChartData } from './types/chart';

const App = () => {
  const [charts, setCharts] = useState<ChartData[]>([]);

  useEffect(() => {
    setCharts(data as ChartData[]);
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 dir-rtl">
      <header className="mb-8 bg-red text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          نمودارهای تحلیلی
        </h1>
        <p className="text-lg md:text-xl text-gray-300">
          نمایش داده‌های سوت‌های روانی
        </p>
      </header>

      <div className="max-w-6xl mx-auto space-y-8">
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-gray-200">
            Acceleration z1
          </h2>
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-blue-500 to-transparent my-4"></div>
        </section>

        <div className="grid grid-cols-1 gap-6">
        {charts.map((chart, index) => (
          <ChartWrapper key={`chart-${index}`} data={chart} />
        ))}
        </div>
      </div>
    </div>
  );
};

export default App;