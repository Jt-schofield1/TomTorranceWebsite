import { SITE_URL } from '../lib/site'

// robots.txt. Policy: this is a public marketing site for a local business
// that WANTS to be found and cited, so every search engine and AI assistant
// is allowed. Nothing under /_next/ is blocked: Google must fetch the CSS and
// JS to render pages.
//
// The named groups make the policy explicit and easy to change per crawler.
// A crawler obeys only its most specific group, so each group repeats the
// full rule set. To opt out of AI *training* while staying visible in AI
// *search*, change GPTBot, ClaudeBot, Google-Extended, Applebot-Extended,
// meta-externalagent and CCBot to `disallow: '/'` and keep the search/user
// agents allowed. See README "Crawlers and AI assistants".

const searchEngines = ['Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot']
// Fetch pages to answer a user or build an AI search index (cite + link).
const aiSearchAndUserAgents = [
  'OAI-SearchBot', 'ChatGPT-User',
  'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'DuckAssistBot', 'meta-webindexer', 'meta-externalfetcher',
  'Amzn-SearchBot', 'Amzn-User', 'MistralAI-User',
]
// Collect content for model training (product tokens, not all are separate crawlers).
const aiTrainingAgents = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'meta-externalagent', 'Amazonbot', 'CCBot']

const rules = { allow: '/', disallow: ['/api/'] }

export default function robots() {
  return {
    rules: [
      { userAgent: '*', ...rules },
      { userAgent: searchEngines, ...rules },
      { userAgent: aiSearchAndUserAgents, ...rules },
      { userAgent: aiTrainingAgents, ...rules },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
