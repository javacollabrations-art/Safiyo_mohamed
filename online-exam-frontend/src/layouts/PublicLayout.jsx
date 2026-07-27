import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { PublicFooter } from '../components/landing/PublicFooter';
import { PublicHeader } from '../components/landing/PublicHeader';

export function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: 'smooth' }), [pathname]);
  return <div className="min-h-screen overflow-x-hidden text-white"><PublicHeader /><main><Outlet /></main><PublicFooter /></div>;
}
