import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import fs from 'fs'
import path from 'path'

// Simple frontmatter parser
function parseMarkdown(fileContent: string) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/
  const match = fileContent.match(frontmatterRegex)
  
  if (!match) {
    return { data: {}, content: fileContent }
  }
  
  const frontmatterStr = match[1]
  const content = match[2]
  
  const data: Record<string, string> = {}
  frontmatterStr.split('\n').forEach(line => {
    const delimiterIndex = line.indexOf(':')
    if (delimiterIndex !== -1) {
      const key = line.slice(0, delimiterIndex).trim()
      let value = line.slice(delimiterIndex + 1).trim()
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1)
      }
      data[key] = value
    }
  })
  
  return { data, content }
}

export async function generateStaticParams() {
  const contentDir = path.join(process.cwd(), 'content')
  
  if (!fs.existsSync(contentDir)) return []
  
  const files = fs.readdirSync(contentDir)
  const existingRoutes = ['about', 'contact', 'search', 'sell', 'privacy-policy', 'terms', 'buyer-resources', 'seller-resources']
  const neighborhoods = ['alamo-heights', 'far-west-side', 'stone-oak', 'boerne', 'helotes', 'the-dominion']
  
  const dynamicSlugs = files
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace('.md', ''))
    .filter(slug => !existingRoutes.includes(slug) && !neighborhoods.includes(slug) && slug !== 'home')
  
  return dynamicSlugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'content', `${slug}.md`)
  
  if (!fs.existsSync(filePath)) {
    return { title: 'Not Found' }
  }
  
  const fileContent = fs.readFileSync(filePath, 'utf8')
  const { data } = parseMarkdown(fileContent)
  
  return {
    title: `${data.title || 'Page'} | Evans Premier Realty Group`,
  }
}

export default async function GenericMarkdownPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  // Don't intercept existing routes or neighborhoods
  const existingRoutes = ['about', 'contact', 'search', 'sell', 'privacy-policy', 'terms', 'buyer-resources', 'seller-resources']
  const neighborhoods = ['alamo-heights', 'far-west-side', 'stone-oak', 'boerne', 'helotes', 'the-dominion']
  if (existingRoutes.includes(slug) || neighborhoods.includes(slug) || slug === 'home') {
    notFound()
  }

  const filePath = path.join(process.cwd(), 'content', `${slug}.md`)
  
  if (!fs.existsSync(filePath)) {
    notFound()
  }
  
  const fileContent = fs.readFileSync(filePath, 'utf8')
  const { data, content } = parseMarkdown(fileContent)

  // Strip elementor shortcodes out of the content
  const cleanContent = content
    .replace(/\[showcaseidx[^\]]*\]/g, '')
    .replace(/<realscout-home-value[^>]*><\/realscout-home-value>/g, '')
    // Keep svgs and images for these pages, since they might be important structural data
  
  return (
    <main className="min-h-screen pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <header className="mb-12 text-center text-navy">
           <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-navy uppercase">
             {data.title}
           </h1>
           <div className="h-1 w-24 bg-blue mx-auto mt-6"></div>
        </header>
        
        <article 
          className="prose prose-lg max-w-none prose-headings:text-navy prose-a:text-blue hover:prose-a:text-blue-600 bg-white p-8 sm:p-12 rounded-2xl shadow-card"
          dangerouslySetInnerHTML={{ __html: cleanContent }} 
        />
        
        {/* Universal Contact Footer for all legacy pages */}
        <div className="mt-16 bg-navy p-10 rounded-2xl shadow-2xl text-center border-t-4 border-blue">
            <h3 className="text-3xl font-bold text-white mb-4 uppercase tracking-wider">Have Questions?</h3>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
                Whether you're looking for clarification on a resource or ready to start your journey, I'm here to help.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact" className="inline-block bg-blue text-white font-extrabold px-8 py-4 rounded-xl hover:bg-blue-500 transition shadow-lg">
                    Contact James
                </Link>
                <Link href="/search" className="inline-block bg-transparent border-2 border-white/30 text-white font-extrabold px-8 py-4 rounded-xl hover:border-white transition">
                    Search Homes
                </Link>
            </div>
        </div>
      </div>
    </main>
  )
}
