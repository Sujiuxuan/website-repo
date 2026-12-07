import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDocBySlug, getAdjacentDocs, getRelatedDocs, getSeriesById, getAllSeries } from '@/lib/content';
import { DocContent } from '@/components/content/DocContent';
import { SeriesNav } from '@/components/navigation/SeriesNav';
import { EditLink } from '@/components/content/EditLink';
import { Comments } from '@/components/content/Comments';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const { allDocs } = await import('@/lib/content');
  return allDocs
    .filter((doc) => !doc.draft)
    .map((doc) => ({
      category: doc.category,
      slug: doc.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const doc = getDocBySlug(category, slug);

  if (!doc) {
    return { title: '文档不存在' };
  }

  const series = doc.series ? getSeriesById(doc.series) : null;

  return {
    title: doc.title,
    description: doc.description || doc.title,
    openGraph: {
      title: doc.title,
      description: doc.description || doc.title,
      type: 'article',
      publishedTime: doc.date,
      modifiedTime: doc.updated,
      authors: [doc.author],
      tags: doc.tags,
      images: doc.cover ? [doc.cover] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: doc.title,
      description: doc.description || doc.title,
      images: doc.cover ? [doc.cover] : [],
    },
    other: {
      'article:published_time': doc.date || '',
      'article:modified_time': doc.updated || '',
      'article:author': doc.author,
      'article:tag': doc.tags.join(','),
      'article:section': doc.category,
    },
  };
}

export default async function DocPage({ params }: PageProps) {
  const { category, slug } = await params;
  const doc = getDocBySlug(category, slug);

  if (!doc || doc.draft) {
    notFound();
  }

  const series = doc.series ? getSeriesById(doc.series) : null;
  const { prev, next } = getAdjacentDocs(doc);
  const relatedDocs = getRelatedDocs(doc, 5);
  const allSeries = getAllSeries();

  return (
    <article className="doc-page">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: '首页', href: '/' },
          { label: '文档', href: '/docs' },
          { label: category.split('/').pop() || category, href: `/categories/${category}` },
          { label: doc.title, href: doc.url },
        ]}
      />

      <div className="doc-layout">
        <div className="doc-main">
          <header className="doc-header">
            <div className="doc-meta">
              {doc.category && (
                <Link
                  href={`/categories/${doc.category}`}
                  className="doc-category badge badge-primary"
                >
                  {category.split('/').pop() || category}
                </Link>
              )}
              <time dateTime={doc.date || ''} className="doc-date">
                {doc.date ? formatDate(doc.date) : ''}
              </time>
              {doc.updated && doc.updated !== doc.date && (
                <time dateTime={doc.updated} className="doc-updated">
                  更新于 {formatDate(doc.updated)}
                </time>
              )}
              <span className="doc-reading-time">{doc.readingTime}</span>
            </div>

            <h1 className="doc-title">{doc.title}</h1>

            {doc.description && (
              <p className="doc-description">{doc.description}</p>
            )}

            <div className="doc-tags">
              {doc.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="badge badge-outline"
                >
                  {tag}
                </Link>
              ))}
            </div>

            {series && (
              <SeriesNav
                series={series}
                currentSlug={slug}
                allDocs={allDocs}
              />
            )}
          </header>

          <div className="doc-content-wrapper">
            <DocContent
              content={doc.body?.code || ''}
              rawContent={doc.body?.rawContent || ''}
              headings={doc.headings}
              math={doc.math}
              mermaid={doc.mermaid}
            />
          </div>

          <footer className="doc-footer">
            {/* Series Navigation */}
            {series && (
              <nav className="doc-series-nav" aria-label="系列导航">
                <div className="series-nav-item">
                  {prev && (
                    <Link href={prev.url} className="series-nav-link">
                      <span className="series-nav-label">上一篇</span>
                      <span className="series-nav-title">{prev.title}</span>
                    </Link>
                  )}
                </div>
                <div className="series-nav-divider" aria-hidden="true" />
                <div className="series-nav-item">
                  {next && (
                    <Link href={next.url} className="series-nav-link">
                      <span className="series-nav-label">下一篇</span>
                      <span className="series-nav-title">{next.title}</span>
                    </Link>
                  )}
                </div>
              </nav>
            )}

            {/* Related Docs */}
            {relatedDocs.length > 0 && (
              <section className="doc-related" aria-labelledby="related-title">
                <h3 id="related-title" className="related-title">相关阅读</h3>
                <ul className="related-list" role="list">
                  {relatedDocs.map((related) => (
                    <li key={related.slug} className="related-item">
                      <Link href={related.url} className="related-link">
                        <span className="related-title-text">{related.title}</span>
                        <span className="related-category">{related.category.split('/').pop()}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Edit Link */}
            <EditLink
              category={category}
              slug={slug}
              repoUrl="https://github.com/xunmeng/xun-meng-ren-content"
            />

            {/* Comments */}
            <Comments
              title={doc.title}
              url={doc.url}
              category={category}
            />
          </footer>
        </div>

        <aside className="doc-toc-wrapper">
          <DocTOC headings={doc.headings} />
        </aside>
      </div>
    </article>
  );
}

// Import allDocs for series nav
import { allDocs } from '@/lib/content';
import Link from 'next/link';
import { DocTOC } from '@/components/content/DocTOC';