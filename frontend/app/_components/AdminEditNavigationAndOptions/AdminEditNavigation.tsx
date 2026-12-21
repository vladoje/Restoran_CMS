
import { getUserNavigation } from '@/app/_lib/getLinks';
import type { Linkk } from '@/app/_lib/Interfaces';
import Link from 'next/link';

export default async function AdminEditNavigation({
  slug,
  links,
}: {
  slug: string;
  links?: Linkk[];
}) {
  const resolvedLinks = links ?? (await getUserNavigation(slug)).links;

  const linksWithAuthRoutes = [
    ...resolvedLinks,
    { text: 'Rezervisi', url: `/${slug}/reservation`, linkId: 'rezervisi' },
    { text: 'Login', url: `/${slug}/login`, linkId: 'login' },
    { text: 'Register', url: `/${slug}/register`, linkId: 'register' },
  ];
  return (
    <nav
      id="header-navigation"
      aria-label="Uređivanje stranica"
      className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
    >
      <div className="flex w-max min-w-full items-center gap-1">
        {linksWithAuthRoutes.map((link) => (
          <Link
            key={link?.linkId }
            href={`/${slug}/admin/edit/${link.url
              .replace(/^\/+/, '')
              .replace(new RegExp(`^${slug}/?`), '')}`}
            className="
              shrink-0
              rounded-xl
              px-4
              py-2
              text-center
              text-sm
              font-medium
              text-slate-600
              transition
              hover:bg-slate-100
              hover:text-slate-900
            "
          >
            {link.text}
          </Link>
        ))}
      </div>
    </nav>
  );
}