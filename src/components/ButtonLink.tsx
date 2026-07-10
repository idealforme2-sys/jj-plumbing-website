import type { ReactNode } from 'react';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  tone?: 'primary' | 'secondary';
};

export function ButtonLink({ href, children, tone = 'primary' }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={[
        'focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition',
        tone === 'primary'
          ? 'bg-[#f5f0e8] text-[#0b1012] hover:bg-white'
          : 'border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10',
      ].join(' ')}
    >
      {children}
    </a>
  );
}
