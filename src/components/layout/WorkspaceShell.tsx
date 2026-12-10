import React, { useEffect, useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BarChart3,
  Bell,
  Building2,
  ClipboardList,
  Compass,
  FilePlus2,
  Home,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  Trophy,
  User,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { EDV_EASE_OUT, EDV_SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';

interface SidebarItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: number;
  group: string;
}

export function WorkspaceShell({
  portal,
  title,
  subtitle,
  actions,
  children,
}: {
  portal: 'teacher' | 'student';
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const location = useLocation();
  const sidebarLayoutId = useId();
  const prefersReduced = useReducedMotion();
  const [moreDrawerOpen, setMoreDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const pendingRequestsCount = useEdviqueStore(
    (s) => s.joinRequests.filter((r) => r.status === 'pending').length
  );
  const unreadNotifications = useEdviqueStore(
    (s) => s.notifications.filter((n) => !n.read).length
  );
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const studentProfile = useEdviqueStore((s) => s.studentProfile);

  useEffect(() => {
    setMoreDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setCollapsed((v) => !v);
      } else if (e.key === 'Escape' && moreDrawerOpen) {
        setMoreDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreDrawerOpen]);

  const teacherItems: SidebarItem[] = [
    { label: 'Home', to: '/teacher/home', icon: Home, group: 'Overview' },
    { label: 'Explore', to: '/explore', icon: Compass, group: 'Overview' },
    { label: 'Create Test', to: '/teacher/create-test', icon: FilePlus2, group: 'Assessments' },
    { label: 'Host Exam', to: '/teacher/host/create', icon: Radio, group: 'Assessments' },
    { label: 'Community', to: '/teacher/community', icon: Users, group: 'Community' },
    {
      label: 'Join Requests',
      to: '/teacher/students/requests',
      icon: UserCheck,
      badge: pendingRequestsCount,
      group: 'Community',
    },
    { label: 'Reports', to: '/teacher/reports', icon: BarChart3, group: 'Insights & Setup' },
    {
      label: 'Notifications',
      to: '/notifications',
      icon: Bell,
      badge: unreadNotifications,
      group: 'Insights & Setup',
    },
    { label: 'Institute', to: '/teacher/institute', icon: Building2, group: 'Insights & Setup' },
  ];

  const studentItems: SidebarItem[] = [
    { label: 'Home', to: '/student/home', icon: Home, group: 'Overview' },
    { label: 'Explore', to: '/explore', icon: Compass, group: 'Overview' },
    { label: 'My Tests', to: '/student/tests', icon: ClipboardList, group: 'Assessments' },
    { label: 'Community', to: '/student/community', icon: Users, group: 'Community' },
    { label: 'Leaderboard', to: '/student/leaderboard', icon: Trophy, group: 'Insights' },
    { label: 'My Reports', to: '/student/reports/123', icon: BarChart3, group: 'Insights' },
    {
      label: 'Notifications',
      to: '/notifications',
      icon: Bell,
      badge: unreadNotifications,
      group: 'Account',
    },
    { label: 'Profile', to: '/student/profile', icon: User, group: 'Account' },
  ];

  const items = portal === 'teacher' ? teacherItems : studentItems;
  const groups = Array.from(new Set(items.map((i) => i.group)));

  const isRouteActive = (to: string) => {
    if (location.pathname === to) return true;
    if (to === '/teacher/create-test' && location.pathname.startsWith('/teacher/create-test'))
      return true;
    if (to === '/teacher/create-test' && location.pathname === '/teacher/test/finalize')
      return true;
    if (to === '/teacher/host/create' && location.pathname.startsWith('/teacher/host')) return true;
    if (to === '/teacher/reports' && location.pathname.startsWith('/teacher/reports')) return true;
    if (to === '/teacher/community' && location.pathname.startsWith('/groups/')) return true;
    return false;
  };

  const mobilePrimary =
    portal === 'teacher'
      ? [teacherItems[0], teacherItems[2], teacherItems[3], teacherItems[6]]
      : [studentItems[0], studentItems[2], studentItems[5], studentItems[3]];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F8FB] flex">
      {/* Desktop Workspace Sidebar Rail (Second neutral layer per Impeccable Operate mode) */}
      <aside
        aria-label={`${portal === 'teacher' ? 'Teacher' : 'Student'} workspace sidebar`}
        className={`hidden lg:flex lg:flex-col shrink-0 bg-[#F1F4F9] border-r border-[#E3E8F0] py-4 transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[72px] px-2.5' : 'w-64 px-3.5'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E3E8F0] ${
            collapsed ? 'justify-center px-0' : 'px-2'
          }`}
        >
          {!collapsed ? (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0B1324] truncate">
                {portal === 'teacher' ? myInstitute.name : studentProfile.displayName}
              </p>
              <p className="text-[11px] font-mono text-[#64748B] truncate mt-0.5">
                {portal === 'teacher' ? myInstitute.handle : studentProfile.username}
              </p>
            </div>
          ) : null}
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
            title={collapsed ? 'Expand sidebar (⌘B)' : 'Collapse sidebar (⌘B)'}
            className="p-2 rounded-lg text-[#42526B] hover:text-[#0B1324] hover:bg-white/80 transition-colors cursor-pointer shrink-0"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" strokeWidth={1.75} />
            ) : (
              <PanelLeftClose className="w-4 h-4" strokeWidth={1.75} />
            )}
          </button>
        </div>

        <nav className="flex flex-col gap-4 flex-1 overflow-y-auto edv-scroll-thin">
          {groups.map((group) => (
            <div key={group} className="space-y-0.5">
              {!collapsed ? (
                <p className="px-2.5 pb-1 text-[11px] font-semibold text-[#64748B] tracking-wide">
                  {group}
                </p>
              ) : null}
              {items
                .filter((i) => i.group === group)
                .map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      title={collapsed ? item.label : undefined}
                      aria-current={active ? 'page' : undefined}
                      className={`relative flex items-center justify-between gap-2.5 rounded-lg text-sm font-medium transition-colors ${
                        collapsed ? 'px-0 py-2.5 justify-center' : 'px-3 py-2'
                      } ${
                        active
                          ? 'text-[#1D4ED8]'
                          : 'text-[#42526B] hover:text-[#0B1324] hover:bg-white/70'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId={prefersReduced ? undefined : `${sidebarLayoutId}-active`}
                          transition={EDV_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-white border border-[#E3E8F0] shadow-[0_1px_2px_rgba(11,19,36,0.04)]"
                        />
                      ) : null}

                      <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                        {!collapsed ? <span className="truncate">{item.label}</span> : null}
                      </span>

                      {!collapsed && item.badge && item.badge > 0 ? (
                        <span className="relative z-10 font-mono tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8]">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
            </div>
          ))}
        </nav>

        {!collapsed ? (
          <div className="pt-3 mt-3 border-t border-[#E3E8F0] px-2">
            <p className="text-[11px] text-[#64748B] leading-relaxed">
              UI-first demo · Client state
            </p>
          </div>
        ) : null}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 pb-20 lg:pb-12">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E3E8F0]">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1324]">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-1 text-sm text-[#42526B]">{subtitle}</p>
              ) : null}
            </div>
            {actions ? (
              <div className="flex items-center gap-2.5 flex-wrap shrink-0">{actions}</div>
            ) : null}
          </div>

          {children}
        </div>
      </div>

      {/* Mobile / Tablet Bottom Navigation (44px+ accessible touch height) */}
      <nav
        aria-label="Mobile workspace navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E3E8F0] h-16 px-2 grid grid-cols-5 items-center"
      >
        {mobilePrimary.map((item) => {
          const Icon = item.icon;
          const active = isRouteActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 min-h-[44px] text-[11px] font-medium ${
                active ? 'text-[#1D4ED8]' : 'text-[#64748B]'
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={1.75} />
              <span className="truncate max-w-full">{item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreDrawerOpen(true)}
          aria-label="More workspace destinations"
          className="flex flex-col items-center justify-center gap-1 py-1.5 min-h-[44px] text-[11px] font-medium text-[#64748B] cursor-pointer"
        >
          <MoreHorizontal className="w-4 h-4" strokeWidth={1.75} />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile More Sheet */}
      <AnimatePresence>
        {moreDrawerOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.16 }}
            className="lg:hidden fixed inset-0 z-50 bg-[#0B1324]/45 flex items-end"
            role="dialog"
            aria-modal="true"
            aria-label="All workspace destinations"
            data-lenis-prevent
            onClick={(e) => {
              if (e.target === e.currentTarget) setMoreDrawerOpen(false);
            }}
          >
            <motion.div
              initial={prefersReduced ? false : { y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: 32, opacity: 0 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: EDV_EASE_OUT }}
              className="w-full bg-white rounded-t-2xl border-t border-[#E3E8F0] p-5 max-h-[75vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E3E8F0]">
                <h2 className="text-sm font-semibold text-[#0B1324]">
                  {portal === 'teacher' ? 'Teacher Workspace' : 'Student Workspace'}
                </h2>
                <button
                  type="button"
                  onClick={() => setMoreDrawerOpen(false)}
                  aria-label="Close workspace drawer"
                  className="p-2 rounded-lg text-[#42526B] hover:bg-[#F1F4F9] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium ${
                        active
                          ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'text-[#0B1324] hover:bg-[#F6F8FB]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && item.badge > 0 ? (
                        <span className="font-mono text-xs text-[#64748B]">{item.badge}</span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
