import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { DataPoint } from '../../types/chart';

interface SingleSeriesChartProps {
  data: DataPoint[];
}

const SingleSeriesChart: React.FC<SingleSeriesChartProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const filteredData = data.filter(d => d[1] !== null) as [number, number][];
    
    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .html('')
      .attr('viewBox', `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // مقیاس‌ها و محورها
    const x = d3.scaleLinear()
      .domain(d3.extent(filteredData, d => d[0]) as [number, number])
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(filteredData, d => d[1]) as number])
      .range([height, 0]);

    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x));

    svg.append('g')
      .call(d3.axisLeft(y));

    // خط نمودار
    const line = d3.line<[number, number]>()
      .x(d => x(d[0]))
      .y(d => y(d[1]));

    svg.append('path')
      .datum(filteredData)
      .attr('fill', 'none')
      .attr('stroke', '#3b82f6')
      .attr('stroke-width', 2)
      .attr('d', line);
  }, [data]);

  return <svg ref={svgRef} className="w-full h-full" />;
};

export default SingleSeriesChart;