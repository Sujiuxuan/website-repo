import { getAllDocs } from '@/lib/content';
import { formatDate } from '@/lib/utils';

export async function GET() {
  const baseUrl = 'https://xunmeng.dev';
  const docs = getAllDocs()
    .filter((doc) => !doc.draft)
    .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime())
    .slice(0, 50);

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>寻梦人 · IT 学习笔记与实战指南</title>
    <link>${baseUrl}</link>
    <description>专注前端、后端、DevOps、算法等技术领域的系统性学习资料站</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <managingEditor>hello@xunmeng.dev (寻梦人)</managingEditor>
    <webMaster>hello@xunmeng.dev (寻梦人)</webMaster>
    <copyright>© ${new Date().getFullYear()} 寻梦人. All rights reserved.</copyright>
    <category>Technology</category>
    <category>Programming</category>
    <category>Web Development</category>
    <image>
      <url>${baseUrl}/og-default.jpg</url>
      <title>寻梦人</title>
      <link>${baseUrl}</link>
      <width>1200</width>
      <height>630</height>
    </image>
    ${docs
      .map(
        (doc) => `
    <item>
      <title><![CDATA[${doc.title}]]></title>
      <link>${baseUrl}${doc.url}</link>
      <guid isPermaLink="true">${baseUrl}${doc.url}</guid>
      <description><![CDATA[${doc.description || doc.title}]]></description>
      <content:encoded><![CDATA[${doc.description || doc.title}]]></content:encoded>
      <pubDate>${doc.date ? new Date(doc.date).toUTCString() : new Date().toUTCString()}</pubDate>
      ${doc.updated && doc.updated !== doc.date ? `<updated>${new Date(doc.updated).toUTCString()}</updated>` : ''}
      <author>hello@xunmeng.dev (${doc.author})</author>
      ${doc.category ? `<category>${doc.category}</category>` : ''}
      ${doc.tags.map((tag) => `<category>${tag}</category>`).join('')}
      ${doc.series ? `<category>${doc.series}</category>` : ''}
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}