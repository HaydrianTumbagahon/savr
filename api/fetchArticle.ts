import { JSDOM } from 'jsdom'
import { Readability } from '@mozilla/readability'
import sanitizeHtml from 'sanitize-html'

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const url = req.query.url
  if (!url || typeof url !== 'string') {
    res.status(400).json({ error: 'Missing url query parameter' })
    return
  }

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'savr-bot/1.0 (+https://example.com)'
      }
    })

    if (!response.ok) {
      res.status(502).json({ error: 'Failed to fetch remote page' })
      return
    }

    const html = await response.text()
    const dom = new JSDOM(html, { url })
    const article = new Readability(dom.window.document).parse()

    if (!article) {
      res.status(422).json({ error: 'Could not parse article content' })
      return
    }

    const cleanContent = sanitizeHtml(article.content || '', {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'span']),
      allowedAttributes: {
        a: ['href', 'name', 'target', 'rel'],
        img: ['src', 'alt', 'width', 'height'],
        figure: ['class'],
        span: ['class']
      }
    })

    res.status(200).json({
      title: article.title || '',
      excerpt: article.excerpt || '',
      content: cleanContent
    })
  } catch (error) {
    console.error('fetchArticle error', error)
    res.status(500).json({ error: 'Server error fetching article' })
  }
}
