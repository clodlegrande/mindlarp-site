import Link from 'next/link';
import { SocialLinks } from '@/components/SocialLinks';
import { CHAT_URL, ROUTE_PATHS } from '@/types';

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-black/85 backdrop-blur-xl text-[#9a9a9a]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-9 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[15.5px] text-white tracking-tight">
              <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <g transform="rotate(-30 12 12)">
                  <circle cx="7.3" cy="3.2" r="1.45" />
                  <rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8" />
                  <rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8" />
                  <circle cx="16.7" cy="20.8" r="1.45" />
                </g>
              </svg>
              <span className="font-semibold">Mind<span className="font-normal">Larp</span></span>
            </div>
            <p className="text-sm text-[#9a9a9a] max-w-md leading-relaxed">
              Operational AI infrastructure powered by Larp 1 and Larp 1 Coder for reasoning workflows, repository engineering, and developer APIs.
            </p>
            <p className="text-xs text-[#d8d8d8]">
              Made by <span className="text-white font-medium">ClodLeGrande</span>
            </p>
            <SocialLinks />
          </div>

          <div className="space-y-3">
            <div className="text-xs font-medium text-white">Platform</div>
            <nav className="flex flex-col gap-2 text-sm" aria-label="Footer navigation">
              <Link href={ROUTE_PATHS.home} className="hover:text-white transition-colors w-fit">Overview</Link>
              <Link href={ROUTE_PATHS.models} className="hover:text-white transition-colors w-fit">Models</Link>
              <Link href={ROUTE_PATHS.docs} className="hover:text-white transition-colors w-fit">Documentation</Link>
              <Link href={ROUTE_PATHS.pricing} className="hover:text-white transition-colors w-fit">Pricing &amp; Subscriptions</Link>
              <Link href={ROUTE_PATHS.changelog} className="hover:text-white transition-colors w-fit">Changelog</Link>
              <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80 transition-opacity w-fit">Start Chat</a>
            </nav>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-medium text-white">Contact &amp; Legal</div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="mailto:mindlarp.contact@mindlarp.com" className="text-white/90 hover:text-white transition-colors w-fit">
                mindlarp.contact@mindlarp.com
              </a>
              <Link href="/legal/ru/offer" className="hover:text-white transition-colors w-fit">Публичная оферта (RU)</Link>
              <Link href="/legal/ru/privacy" className="hover:text-white transition-colors w-fit">Политика конфиденциальности (RU)</Link>
              <Link href="/legal/en/offer" className="hover:text-white transition-colors w-fit">Public offer (EN)</Link>
              <Link href="/legal/en/privacy" className="hover:text-white transition-colors w-fit">Privacy policy (EN)</Link>
            </div>
          </div>
        </div>

        <div className="hairline-divider mb-6" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9a9a9a]">
          <div>© 2026 MindLarp · Created by <span className="text-[#d8d8d8]">ClodLeGrande</span>. All rights reserved.</div>
          <div>
            Legal &amp; Support Contact:{' '}
            <a href="mailto:mindlarp.contact@mindlarp.com" className="text-[#d8d8d8] hover:text-white transition-colors">mindlarp.contact@mindlarp.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
