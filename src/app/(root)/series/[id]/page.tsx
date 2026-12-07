import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSeriesById, getAllSeries, getDocBySlug } from '@/lib/content';
import { SeriesPageContent } from '@/components/series/SeriesPageContent';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const { allSeries } = await import('@/lib/content');
  return allSeries.map((series) => ({ id: series.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const series = getSeriesById(id);

  if (!series) {
    return { title: '系列不存在' };
  }

  return {
    title: series.title,
    description: series.description,
    openGraph: {
      title: series.title,
      description: series.description,
      type: 'website',
      images: series.cover ? [series.cover] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: series.title,
      description: series.description,
      images: series.cover ? [series.cover] : [],
    },
  };
}

export default async function SeriesPage({ params }: PageProps) {
  const { id } = await params;
  const series = getSeriesById(id);

  if (!series) {
    notFound();
  }

  const allSeries = getAllSeries();

  return (
    <div className="series-page">
      <Breadcrumb
        items={[
          { label: '首页', href: '/' },
          { label: '系列教程', href: '/series' },
          { label: series.title, href: `/series/${id}` },
        ]}
      />

      <SeriesPageContent series={series} allSeries={allSeries} getDocBySlug={getDocBySlug} />
    </div>
  );
}