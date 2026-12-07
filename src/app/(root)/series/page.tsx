import { Metadata } from 'next';
import { getAllSeries } from '@/lib/content';
import { SeriesListPage } from '@/components/series/SeriesListPage';

export const metadata: Metadata = {
  title: '系列教程',
  description: '系统化的系列教程，从入门到进阶，循序渐进掌握核心技术',
};

export default function SeriesIndexPage() {
  const series = getAllSeries();
  return <SeriesListPage series={series} />;
}