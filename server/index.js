import express from 'express'
import { JSDOM } from 'jsdom'
import { Readability } from '@mozilla/readability'
import sanitizeHtml from 'sanitize-html'

const app = express()
const port = process.env.PORT || 5174

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  next()
})

app.get('/api/fetchArticle', async (req, res) => {
  const { url } = req.query
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Missing url query parameter' })
  }

  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'savr-bot/1.0 (+https://example.com)' } })
    if (!response.ok) return res.status(502).json({ error: 'Failed to fetch remote page' })
    const text = await response.text()
    const dom = new JSDOM(text, { url })
    const reader = new Readability(dom.window.document)
    const article = reader.parse()

    if (!article) return res.status(422).json({ error: 'Could not parse article content' })

    const clean = sanitizeHtml(article.content, {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption']),
      allowedAttributes: {
        a: ['href', 'name', 'target', 'rel'],
        img: ['src', 'alt', 'width', 'height']
      }
    })

    res.json({
      title: article.title || '',
      excerpt: article.excerpt || '',
      content: clean
    })
  } catch (err) {
    console.error('fetchArticle error', err)
    res.status(500).json({ error: 'Server error fetching article' })
  }
})

app.listen(port, () => {
  console.log(`Article fetcher running on http://localhost:${port}`)
})
