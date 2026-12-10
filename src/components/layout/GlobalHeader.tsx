import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Command as CommandIcon, LogOut, Menu, Search, X } from 'lucide-react';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { getScreenByPath } from '@/data/screenRegistry';
import { CommandMenu } from '@/components/ui/CommandMenu';

interface NavDestination {
  label: string;
  to: string;
}

const PUBLIC_LINKS: NavDestination[] = [
  { label: 'Explore', to: '/explore' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'For Teachers', to: '/teacher/login' },
  { label: 'For Students', to: '/student/login' },
];

export function EdviqueMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="28" height="28" rx="7" fill="#1D4ED8" />
      <path
        d="M8.5 9.25H19.5M8.5 14H16.25M8.5 18.75H19.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="19.5" cy="14" r="1.6" fill="#93C5FD" />
    </svg>
  );
}

export function GlobalHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const demoRole = useEdviqueStore((s) => s.demoRole);
  const logoutDemo = useEdviqueStore((s) => s.logoutDemo);
  const unreadCount = useEdviqueStore(
    (s) => s.notifications.filter((n) => !n.read).length
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const isAuthPage =
    location.pathname === '/teacher/login' ||
    location.pathname === '/teacher/signup' ||
    location.pathname === '/student/login' ||
    location.pathname === '/student/signup';

  const isPortalRoute =
    !isAuthPage &&
    (location.pathname.startsWith('/teacher/') ||
      location.pathname.startsWith('/groups/') ||
      location.pathname.startsWith('/student/') ||
      location.pathname.startsWith('/join/') ||
      location.pathname === '/notifications');

  const inferredPortalRole: 'teacher' | 'student' | null = isAuthPage
    ? null
    : location.pathname.startsWith('/teacher/') || location.pathname.startsWith('/groups/')
      ? 'teacher'
      : location.pathname.startsWith('/student/') || location.pathname.startsWith('/join/')
        ? 'student'
        : null;

  const effectiveRole = demoRole ?? inferredPortalRole;
  const activeScreen = getScreenByPath(location.pathname);

  const brandDestination =
    effectiveRole === 'teacher'
      ? '/teacher/home'
      : effectiveRole === 'student'
        ? '/student/home'
        : '/';

  const handleLogout = () => {
    logoutDemo();
    navigate('/');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E3E8F0]">
        <div className="max-w-[1440px] mx-auto h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: Brand mark + contextual portal breadcrumb when inside workspace */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={brandDestination}
              aria-label="EDVIQUE home"
              className="inline-flex items-center gap-2.5 font-display text-base sm:text-[17px] font-extrabold tracking-[0.04em] text-[#0B1324] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors"
            >
              <EdviqueMark className="w-6 h-6 shrink-0" />
              <span>EDVIQUE</span>
            </Link>

            {isPortalRoute && effectiveRole ? (
              <div className="hidden md:flex items-center gap-2 text-xs text-[#64748B] min-w-0">
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  /
                </span>
                <span className="font-medium text-[#42526B] whitespace-nowrap">
                  {effectiveRole === 'teacher' ? 'Teacher Portal' : 'Student Portal'}
                </span>
                {activeScreen ? (
                  <>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      /
                    </span>
                    <span className="font-medium text-[#0B1324] truncate max-w-[240px]">
                      {activeScreen.title}
                    </span>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Center: Public links ONLY on public/discovery/auth routes (eliminates duplicate portal nav) */}
          {!isPortalRoute ? (
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 min-w-0"
            >
              {PUBLIC_LINKS.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#1D4ED8] bg-[#EFF6FF]'
                        : 'text-[#42526B] hover:text-[#0B1324] hover:bg-[#F6F8FB]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : (
            <div className="hidden lg:flex flex-1 max-w-md mx-4">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] hover:border-[#CBD5E1] text-xs text-[#64748B] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 truncate">
                  <Search className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">Search screens, institutes, or quick actions...</span>
                </span>
                <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white border border-[#E3E8F0] font-mono text-[10px] text-[#42526B] shrink-0">
                  <CommandIcon className="w-2.5 h-2.5" />K
                </kbd>
              </button>
            </div>
          )}

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {!isPortalRoute ? (
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Open quick jump menu (Ctrl+K)"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E3E8F0] bg-[#F6F8FB] hover:border-[#CBD5E1] text-xs text-[#42526B] transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Quick jump</span>
                <kbd className="font-mono text-[10px] text-[#64748B] bg-white px-1.5 py-0.5 rounded border border-[#E3E8F0]">
                  ⌘K
                </kbd>
              </button>
            ) : null}

            {effectiveRole ? (
              <>
                {!isPortalRoute ? (
                  <Link
                    to={effectiveRole === 'teacher' ? '/teacher/home' : '/student/home'}
                    className="px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                  >
                    Open {effectiveRole === 'teacher' ? 'Teacher' : 'Student'} Workspace
                  </Link>
                ) : null}

                <Link
                  to="/notifications"
                  aria-label={`Notifications (${unreadCount} unread)`}
                  className={`relative p-2.5 rounded-lg border transition-colors ${
                    location.pathname === '/notifications'
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'border-[#E3E8F0] text-[#42526B] hover:text-[#0B1324] hover:bg-[#F6F8FB]'
                  }`}
                >
                  <Bell className="w-4 h-4" strokeWidth={1.75} />
                  {unreadCount > 0 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#1D4ED8] ring-2 ring-white"
                    />
                  ) : null}
                  {unreadCount > 0 ? (
                    <span className="sr-only">{unreadCount} unread</span>
                  ) : null}
                </Link>

                <Link
                  to={effectiveRole === 'teacher' ? '/teacher/institute' : '/student/profile'}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                    location.pathname ===
                    (effectiveRole === 'teacher' ? '/teacher/institute' : '/student/profile')
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'border-[#CBD5E1] text-[#0B1324] hover:bg-[#F6F8FB]'
                  }`}
                >
                  {effectiveRole === 'teacher' ? 'Institute' : 'Profile'}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#42526B] hover:text-[#0B1324] hover:bg-[#EEF2F7] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/get-started"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#42526B] hover:text-[#0B1324] whitespace-nowrap shrink-0 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/get-started"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] shadow-[0_1px_2px_rgba(11,19,36,0.12)] whitespace-nowrap shrink-0 transition-colors"
                >
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Search EDVIQUE"
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#42526B] hover:bg-[#F1F4F9] cursor-pointer"
            >
              <Search className="w-4 h-4" strokeWidth={1.75} />
            </button>

            {effectiveRole ? (
              <Link
                to="/notifications"
                aria-label={`Notifications (${unreadCount} unread)`}
                className="relative p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#42526B] hover:bg-[#F1F4F9]"
              >
                <Bell className="w-5 h-5" strokeWidth={1.75} />
                {unreadCount > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#1D4ED8]"
                  />
                ) : null}
              </Link>
            ) : (
              <Link
                to="/get-started"
                className="px-3.5 py-2 min-h-[40px] inline-flex items-center rounded-lg text-xs font-medium bg-[#1D4ED8] text-white whitespace-nowrap"
              >
                Get started
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-[#E3E8F0] text-[#0B1324] hover:bg-[#F6F8FB] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen ? (
          <div
            data-lenis-prevent
            className="lg:hidden border-t border-[#E3E8F0] bg-white px-4 py-4 shadow-[var(--edv-shadow-popover)] max-h-[75vh] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {PUBLIC_LINKS.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`px-3 py-3 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-[#0B1324] hover:bg-[#F6F8FB]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="my-2 border-t border-[#E3E8F0]" />
              {effectiveRole ? (
                <>
                  <Link
                    to={effectiveRole === 'teacher' ? '/teacher/home' : '/student/home'}
                    className="px-3 py-3 rounded-lg text-sm font-semibold text-[#1D4ED8] bg-[#EFF6FF]"
                  >
                    {effectiveRole === 'teacher' ? 'Teacher Workspace' : 'Student Workspace'}
                  </Link>
                  <Link
                    to={effectiveRole === 'teacher' ? '/teacher/institute' : '/student/profile'}
                    className="px-3 py-3 rounded-lg text-sm font-medium text-[#0B1324] hover:bg-[#F6F8FB]"
                  >
                    {effectiveRole === 'teacher'
                      ? 'Institute Profile & Settings'
                      : 'My Profile & History'}
                  </Link>
                  {effectiveRole === 'teacher' ? (
                    <Link
                      to="/teacher/students/requests"
                      className="px-3 py-3 rounded-lg text-sm font-medium text-[#0B1324] hover:bg-[#F6F8FB]"
                    >
                      Student Management / Join Requests
                    </Link>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 px-3 py-3 rounded-lg text-left text-sm font-medium text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2 pt-1">
                  <Link
                    to="/get-started"
                    className="flex-1 text-center px-3 py-3 rounded-lg text-sm font-medium border border-[#CBD5E1] text-[#0B1324]"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/get-started"
                    className="flex-1 text-center px-3 py-3 rounded-lg text-sm font-medium bg-[#1D4ED8] text-white"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </nav>
          </div>
        ) : null}
      </header>

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
