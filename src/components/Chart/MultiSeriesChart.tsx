import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { DataPoint } from '../../types/chart';

interface MultiSeriesChartProps {
  data: DataPoint[];
}

const MultiSeriesChart: React.FC<MultiSeriesChartProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // 1. آماده‌سازی داده‌ها
    const series = [
      data.map(([time, values]) => [time, Array.isArray(values) ? values[0] : null] as [number, number | null]),
      data.map(([time, values]) => [time, Array.isArray(values) ? values[1] : null] as [number, number | null]),
      data.map(([time, values]) => [time, Array.isArray(values) ? values[2] : null] as [number, number | null])
    ];

    // 2. تنظیمات نمودار
    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    // 3. پاکسازی SVG قبلی
    const svg = d3.select(svgRef.current)
      .html('')
      .attr('viewBox', `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // 4. محاسبه دامنه‌ها
    const allValues = series.flatMap(s => s.map(d => d[1]).filter(v => v !== null) as number[]);
    const xDomain = d3.extent(data.map(d => d[0])) as [number, number];
    const yDomain = [0, d3.max(allValues) || 1] as [number, number];

    // 5. ایجاد مقیاس‌ها
    const xScale = d3.scaleLinear()
      .domain(xDomain)
      .range([0, width]);

    const yScale = d3.scaleLinear()
      .domain(yDomain)
      .range([height, 0]);

    // 6. رسم محورها
    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(5));

    svg.append('g')
      .call(d3.axisLeft(yScale));

    // 7. تعریف خطوط
    const lineGenerator = d3.line<[number, number | null]>()
      .x(d => xScale(d[0]))
      .y(d => yScale(d[1] || 0))
      .defined(d => d[1] !== null);

    // 8. رنگ‌های خطوط
    const colors = ['#3b82f6', '#10b981', '#ef4444']; // آبی، سبز، قرمز

    // 9. رسم خطوط
    series.forEach((seriesData, index) => {
      svg.append('path')
        .datum(seriesData)
        .attr('fill', 'none')
        .attr('stroke', colors[index])
        .attr('stroke-width', 2)
        .attr('d', lineGenerator);
    });

    // 10. افزودن راهنمای نمودار (Legend)
    const legend = svg.append('g')
      .attr('transform', `translate(${width - 100}, 20)`);

    ['Series 1', 'Series 2', 'Series 3'].forEach((label, i) => {
      const legendItem = legend.append('g')
        .attr('transform', `translate(0, ${i * 20})`);

      legendItem.append('rect')
        .attr('width', 15)
        .attr('height', 15)
        .attr('fill', colors[i]);

      legendItem.append('text')
        .attr('x', 20)
        .attr('y', 12)
        .attr('font-size', '12px')
        .text(label);
    });

  }, [data]);

  return (
    <div className="relative">
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
};

export default MultiSeriesChart;