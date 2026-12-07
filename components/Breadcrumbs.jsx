import Link from 'next/link'
import { trail } from '../lib/routes'

// Visible breadcrumb trail. It matches the BreadcrumbList in the page's
// JSON-LD (both come from lib/routes.js), which is what Google asks for.
export default function Breadcrumbs({ path, tone = 'light' }) {
  const items = trail(path)
  const base = tone === 'light' ? 'text-blue-100' : 'text-gray-600'
  const link = tone === 'light' ? 'text-white hover:underline' : 'text-torranceBlue hover:underline'
  return (
    <nav aria-label="Breadcrumb" className={`text-sm mb-6 ${base}`}>
      <ol className="flex flex-wrap items-center justify-center gap-1">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1 ? (
              <Link href={item.path} className={link}>
                {item.name}
              </Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
