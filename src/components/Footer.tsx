import { Link } from 'react-router-dom'

const footerGroups = [
  {
    title: 'Links',
    items: [
      { label: 'Home', to: '/' },
      { label: 'News', to: '/news' },
      { label: 'Categories', to: '/categories' },
      { label: 'Saved Recipes', to: '/saved' },
      { label: 'Contact', to: '/contact' }
    ]
  },
  {
    title: 'Company',
    items: [
      { label: 'About', to: '/about' },
      { label: 'Privacy', to: '/privacy' },
      { label: 'Support', to: '/support' }
    ]
  }
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--footer)] py-10 text-[var(--text-muted)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-12 lg:px-16">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">Savr</p>
          <h3 className="text-2xl font-semibold text-[var(--text)]">Calm recipes for better cooking.</h3>
          <p className="max-w-md text-sm leading-7 text-[var(--text-muted)]">
            Soft gradients, easy saves, and thoughtful layouts to help you explore recipes with quiet confidence.
          </p>
        </div>
        {footerGroups.map((group) => (
          <div key={group.title}>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--text)]">{group.title}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition hover:text-[var(--accent)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
