import { getCollection } from 'astro:content';

const SITE = 'https://loom-website-ten.vercel.app';

// Publish dates for notes (kept here so items have stable pubDates).
const NOTE_DATES: Record<string, string> = {
  'notes/loom-0-4-0-launch': '2026-12-14',
  'notes/capture-starts-pending': '2026-12-15',
  'notes/measuring-retrieval': '2026-12-15',
};

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET() {
  const docs = await getCollection('docs');
  const notes = docs
    .filter((d) => d.id.startsWith('notes/'))
    .sort((a, b) => (NOTE_DATES[b.id] ?? '').localeCompare(NOTE_DATES[a.id] ?? ''));

  const items = notes
    .map((d) => {
      const url = `${SITE}/${d.id}/`;
      const date = NOTE_DATES[d.id] ?? '2026-12-15';
      return [
        '    <item>',
        `      <title>${esc(d.data.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${esc(d.data.description ?? '')}</description>`,
        `      <pubDate>${new Date(`${date}T09:00:00Z`).toUTCString()}</pubDate>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Loom — Notes</title>
    <link>${SITE}/</link>
    <description>Release notes and design writing from the Loom project (context graph for coding agents, loom-context-graph 0.4.0).</description>
    <language>en</language>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
