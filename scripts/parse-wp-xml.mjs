import fs from 'fs';
import path from 'path';
import { XMLParser } from 'fast-xml-parser';

const xmlFilePath = '/Users/James-MBP/Downloads/evanspremierrealtygroup.WordPress.2026-03-11.xml';
const outputDir = path.join(process.cwd(), 'content');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function parseXml() {
  const xmlData = fs.readFileSync(xmlFilePath, 'utf8');
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    cdataPropName: '__cdata',
    textNodeName: '#text',
  });

  const parsed = parser.parse(xmlData);
  const channels = parsed.rss?.channel;
  if (!channels) {
    console.error('Invalid WordPress XML export');
    return;
  }

  const items = channels.item || [];
  const posts = Array.isArray(items) ? items : [items];
  
  const pages = posts.filter(p => p['wp:post_type'] === 'page' && p['wp:status'] === 'publish');
  
  console.log(`Found ${pages.length} published pages.`);
  
  pages.forEach(page => {
    const title = page.title;
    const slug = page['wp:post_name'];
    const content = page['content:encoded'] || '';
    
    // Some basic elementor cleanup - elementor leaves shortcodes or raw html
    let cleanContent = content;
    if (typeof cleanContent === 'object' && cleanContent['__cdata']) {
       cleanContent = cleanContent['__cdata'];
    }
    
    const markdown = `---
title: "${title}"
slug: "${slug}"
---

${cleanContent}
`;

    if (slug) {
        fs.writeFileSync(path.join(outputDir, `${slug}.md`), markdown);
        console.log(`Saved: content/${slug}.md`);
    }
  });

  console.log('Extraction complete!');
}

parseXml().catch(console.error);
