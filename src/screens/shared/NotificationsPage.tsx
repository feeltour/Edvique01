import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import type { NotificationCategory } from '@/types/edvique';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import {
  Button,
  EmptyState,
  NoticeBanner,
  SegmentedTabs,
  StatusLabel,
} from '@/components/ui/Primitives';

const CATEGORIES: ('All' | NotificationCategory)[] = [
  'All',
  'Test',
  'Reminder',
  'Institute',
  'Result',
  'Group',
];

export function NotificationsPage() {
  const demoRole = useEdviqueStore((s) => s.demoRole);
  const notifications = useEdviqueStore((s) => s.notifications);
  const markNotificationRead = useEdviqueStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useEdviqueStore((s) => s.markAllNotificationsRead);

  const [activeCategory, setActiveCategory] = useState<'All' | NotificationCategory>('All');
  const [emailOptIn, setEmailOptIn] = useState(false);
  const [pushOptIn, setPushOptIn] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible =
    activeCategory === 'All'
      ? notifications
      : notifications.filter((n) => n.category === activeCategory);

  const content = (
    <div className="space-y-6">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedTabs
          ariaLabel="Notification categories"
          value={activeCategory}
          onChange={setActiveCategory}
          options={CATEGORIES.map((cat) => ({
            value: cat,
            label: cat,
            count:
              cat === 'All'
                ? notifications.length
                : notifications.filter((n) => n.category === cat).length,
          }))}
        />

        <p className="text-xs text-[#64748B] tabular-nums">
          {unreadCount} unread · {notifications.length} total
        </p>
      </div>

      {/* Notifications List */}
      {visible.length === 0 ? (
        <EmptyState
          icon={<Bell className="w-5 h-5" />}
          title="No notifications in this category"
          description="Alerts for tests, scheduled reminders, join requests, and released reports appear here."
        />
      ) : (
        <div className="rounded-xl bg-white border border-[#E3E8F0] divide-y divide-[#E3E8F0] overflow-hidden">
          {visible.map((item) => (
            <div
              key={item.id}
              className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors ${
                item.read ? 'bg-white hover:bg-[#F6F8FB]/60' : 'bg-[#EFF6FF]/45 hover:bg-[#EFF6FF]/70'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  {!item.read ? (
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#1D4ED8] shrink-0"
                    />
                  ) : null}
                  <span className="font-semibold text-[#0B1324]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.timestamp}</span>
                  <span aria-hidden="true">·</span>
                  {item.read ? (
                    <span>Read</span>
                  ) : (
                    <StatusLabel tone="info" label="Unread" />
                  )}
                </div>
                <h2 className="text-sm font-semibold text-[#0B1324]">{item.title}</h2>
                <p className="text-sm text-[#42526B]">{item.body}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={item.targetRoute}
                  onClick={() => markNotificationRead(item.id)}
                  className="px-3 py-1.5 min-h-[36px] inline-flex items-center rounded-lg text-xs font-medium border border-[#CBD5E1] bg-white text-[#0B1324] hover:bg-[#F6F8FB] whitespace-nowrap transition-colors"
                >
                  Open
                </Link>
                {!item.read ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markNotificationRead(item.id)}
                  >
                    Mark read
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Channel Note */}
      <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-[#0B1324]">Delivery Channels (Provisional)</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            In-app notifications are the approved baseline. External delivery providers are not yet
            finalized.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="flex items-center gap-2.5 rounded-lg border border-[#E3E8F0] bg-[#F6F8FB] p-3 text-xs text-[#0B1324]">
            <input type="checkbox" checked readOnly className="accent-[#1D4ED8]" />
            <span>In-app notifications (Active baseline)</span>
          </label>
          <label className="flex items-center gap-2.5 rounded-lg border border-[#E3E8F0] p-3 text-xs text-[#42526B] cursor-pointer hover:bg-[#F6F8FB]">
            <input
              type="checkbox"
              checked={emailOptIn}
              onChange={(e) => setEmailOptIn(e.target.checked)}
              className="accent-[#1D4ED8]"
            />
            <span>Email alerts (Provider TBD)</span>
          </label>
          <label className="flex items-center gap-2.5 rounded-lg border border-[#E3E8F0] p-3 text-xs text-[#42526B] cursor-pointer hover:bg-[#F6F8FB]">
            <input
              type="checkbox"
              checked={pushOptIn}
              onChange={(e) => setPushOptIn(e.target.checked)}
              className="accent-[#1D4ED8]"
            />
            <span>Browser / mobile push (Provider TBD)</span>
          </label>
        </div>

        <NoticeBanner
          tone="info"
          title="Demo notification stream"
          description="Live notification delivery, email infrastructure, and push permissions will connect during backend integration."
        />
      </section>
    </div>
  );

  const portal = demoRole === 'student' ? 'student' : 'teacher';

  return (
    <WorkspaceShell
      portal={portal}
      title="Notifications Center"
      subtitle="Updates for tests, scheduled exams, institute join requests, community groups, and reports."
      actions={
        <Button
          variant="secondary"
          size="sm"
          disabled={unreadCount === 0}
          onClick={markAllNotificationsRead}
        >
          <CheckCheck className="w-4 h-4" />
          Mark all as read
        </Button>
      }
    >
      {content}
    </WorkspaceShell>
  );
}
