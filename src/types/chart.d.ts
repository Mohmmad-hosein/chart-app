export type DataPoint = [number, number | number[] | null];

export interface ChartData {
  title: string;
  data: DataPoint[];
}