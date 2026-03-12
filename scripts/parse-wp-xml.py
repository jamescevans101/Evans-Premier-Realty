import xml.etree.ElementTree as ET
import os

xml_file = '/Users/James-MBP/Downloads/evanspremierrealtygroup.WordPress.2026-03-11.xml'
output_dir = os.path.join(os.getcwd(), 'content')

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

print(f"Parsing {xml_file}...")

tree = ET.parse(xml_file)
root = tree.getroot()

# The namespace map for WP RSS
namespaces = {
    'wp': 'http://wordpress.org/export/1.2/',
    'content': 'http://purl.org/rss/1.0/modules/content/'
}

channel = root.find('channel')
items = channel.findall('item')

pages_extracted = 0

for item in items:
    post_type = item.find('wp:post_type', namespaces)
    status = item.find('wp:status', namespaces)
    
    if post_type is not None and post_type.text == 'page' and status is not None and status.text == 'publish':
        title = item.find('title').text or 'Untitled'
        slug = item.find('wp:post_name', namespaces)
        
        # skip if no slug
        if slug is None or not slug.text:
            continue
            
        slug_text = slug.text
        
        content = item.find('content:encoded', namespaces)
        content_text = content.text if content is not None else ''
        
        markdown = f"---\ntitle: \"{title}\"\nslug: \"{slug_text}\"\n---\n\n{content_text}\n"
        
        filepath = os.path.join(output_dir, f"{slug_text}.md")
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(markdown)
            
        print(f"Saved: content/{slug_text}.md")
        pages_extracted += 1

print(f"Extraction complete! {pages_extracted} pages saved.")
