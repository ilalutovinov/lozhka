'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/lib/app';
import Spoon from './Spoon';

export default function Nav() {
  const { user, role, signOut } = useApp();
  const p = usePathname();
  const L = ([h, t]) => <Link key={h} href={h} className={`lnk ${p === h ? 'on' : ''}`}>{t}</Link>;
  return (
    <nav className="nav"><div className="wrap">
      <Link href="/" className="brand-link" aria-label="Ложка, на главную"><Spoon />Ложка</Link>
      {[['/plan', 'Меню'], ['/recipes', 'Рецепты'], ['/stores', 'Магазины']].map(L)}
      {role === 'admin' && L(['/admin', 'Админ'])}
      {user
        ? <a href="#" className="lnk" onClick={(e) => { e.preventDefault(); signOut(); }}>Выйти</a>
        : <Link href="/auth" className="btn sm">Войти</Link>}
    </div></nav>
  );
}
