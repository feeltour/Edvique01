import React, { useEffect, useId, useRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { EDV_EASE_OUT, EDV_SPRING_SNAPPY, SlidingNumber } from '@/components/motion/MotionPrimitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-[background-color,border-color,color,transform,box-shadow] duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.985] select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-[#1D4ED8] text-white shadow-[0_1px_2px_rgba(11,19,36,0.12),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#1E40AF] active:bg-[#1E3A8A]',
        secondary:
          'bg-white text-[#0B1324] border border-[#CBD5E1] shadow-[0_1px_2px_rgba(11,19,36,0.03)] hover:bg-[#F6F8FB] hover:border-[#94A3B8]',
        subtle:
          'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] hover:bg-[#DBEAFE]',
        ghost:
          'bg-transparent text-[#42526B] hover:text-[#0B1324] hover:bg-[#EEF2F7]',
        danger:
          'bg-[#B91C1C] text-white shadow-[0_1px_2px_rgba(185,28,28,0.15)] hover:bg-[#991B1B]',
      },
      size: {
        sm: 'text-xs px-3 py-2 min-h-[36px]',
        md: 'text-sm px-4 py-2.5 min-h-[40px]',
        lg: 'text-sm px-5 py-3 min-h-[44px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  disabled,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size }), className)}
      {...rest}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"
        />
      ) : null}
      {children}
    </button>
  );
}

/* --- Card Primitives (adapted from ui-main @container/card-header pattern) --- */
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'rounded-xl bg-white border border-[#E3E8F0] text-[#0B1324]',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1 px-5 py-4 border-b border-[#E3E8F0] has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        className
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      data-slot="card-title"
      className={cn('text-sm font-semibold text-[#0B1324] leading-snug', className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="card-description"
      className={cn('text-xs text-[#64748B] leading-relaxed', className)}
      {...props}
    />
  );
}

export function CardAction({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-center justify-self-end', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-content" className={cn('p-5', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'flex items-center justify-between gap-3 px-5 py-3.5 bg-[#F6F8FB] border-t border-[#E3E8F0]',
        className
      )}
      {...props}
    />
  );
}

/* --- Animated Segmented Tabs (adapted from ui-main + motion-primitives layoutId) --- */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  variant = 'pill',
  className,
}: {
  options: readonly { value: T; label: string; count?: number }[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  variant?: 'pill' | 'line';
  className?: string;
}) {
  const layoutGroupId = useId();
  const prefersReduced = useReducedMotion();

  if (variant === 'line') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn('inline-flex items-center gap-1 border-b border-[#E3E8F0]', className)}
      >
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.value)}
              className={cn(
                'relative px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                active ? 'text-[#1D4ED8]' : 'text-[#42526B] hover:text-[#0B1324]'
              )}
            >
              <span>{opt.label}</span>
              {typeof opt.count === 'number' ? (
                <span className="ml-1.5 font-mono tabular-nums text-[11px] opacity-75">
                  {opt.count}
                </span>
              ) : null}
              {active ? (
                <motion.span
                  layoutId={prefersReduced ? undefined : `${layoutGroupId}-line`}
                  transition={EDV_SPRING_SNAPPY}
                  className="absolute inset-x-1 -bottom-px h-0.5 bg-[#1D4ED8] rounded-full"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F1F4F9] border border-[#E3E8F0]',
        className
      )}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
              active ? 'text-[#0B1324]' : 'text-[#42526B] hover:text-[#0B1324]'
            )}
          >
            {active ? (
              <motion.span
                layoutId={prefersReduced ? undefined : `${layoutGroupId}-pill`}
                transition={EDV_SPRING_SNAPPY}
                className="absolute inset-0 rounded-md bg-white shadow-[0_1px_2px_rgba(11,19,36,0.06)] border border-[#E3E8F0]/70"
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{opt.label}</span>
              {typeof opt.count === 'number' ? (
                <span className="font-mono tabular-nums text-[11px] text-[#64748B]">
                  {opt.count}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export function StatusLabel({
  tone,
  label,
}: {
  tone: StatusTone;
  label: string;
}) {
  const styles: Record<StatusTone, string> = {
    success: 'text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]',
    warning: 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]',
    danger: 'text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]',
    info: 'text-[#0369A1] bg-[#F0F9FF] border-[#BAE6FD]',
    neutral: 'text-[#42526B] bg-[#F1F4F9] border-[#E3E8F0]',
  };

  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'warning'
        ? Clock
        : tone === 'danger'
          ? AlertCircle
          : Info;

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border whitespace-nowrap ${styles[tone]}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
      <span>{label}</span>
    </span>
  );
}

export function NoticeBanner({
  tone = 'info',
  title,
  description,
  action,
}: {
  tone?: 'info' | 'warning' | 'success' | 'danger';
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  const styles = {
    info: 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0C4A6E]',
    warning: 'bg-[#FFFBEB] border-[#FDE68A] text-[#78350F]',
    success: 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]',
    danger: 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]',
  };

  const Icon =
    tone === 'warning'
      ? AlertTriangle
      : tone === 'success'
        ? CheckCircle2
        : tone === 'danger'
          ? AlertCircle
          : Info;

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'note'}
      className={`flex flex-col sm:flex-row sm:items-start justify-between gap-3 rounded-xl border p-4 ${styles[tone]}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
        <div className="space-y-1 text-sm">
          <p className="font-semibold leading-snug">{title}</p>
          {description ? <p className="text-xs leading-relaxed opacity-90">{description}</p> : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const titleId = useId();
  const descId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="edv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.16, ease: EDV_EASE_OUT }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1324]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descId : undefined}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.2, ease: EDV_EASE_OUT }}
            className="w-full max-w-lg rounded-xl bg-white border border-[#E3E8F0] shadow-[var(--edv-shadow-popover)] overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#E3E8F0]">
              <div>
                <h2 id={titleId} className="text-base font-semibold text-[#0B1324]">
                  {title}
                </h2>
                {description ? (
                  <p id={descId} className="mt-1 text-xs text-[#64748B]">
                    {description}
                  </p>
                ) : null}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-2 rounded-lg text-[#64748B] hover:text-[#0B1324] hover:bg-[#F1F4F9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="p-5 max-h-[70vh] overflow-y-auto edv-scroll-thin" data-lenis-prevent>
              {children}
            </div>
            {footer ? (
              <div className="flex items-center justify-end gap-2.5 px-5 py-3.5 bg-[#F6F8FB] border-t border-[#E3E8F0]">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function StatTile({
  label,
  value,
  note,
  accent,
  icon,
}: {
  label: string;
  value: string | number;
  note?: string;
  accent?: boolean;
  icon?: React.ReactNode;
}) {
  const numeric = typeof value === 'number' && Number.isFinite(value);

  return (
    <div className="rounded-xl bg-white border border-[#E3E8F0] p-4 sm:p-5 transition-colors hover:border-[#CBD5E1]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[#64748B]">{label}</p>
        {icon ? <span className="text-[#64748B]">{icon}</span> : null}
      </div>
      <p
        className={cn(
          'mt-2 text-2xl sm:text-[28px] font-bold tracking-tight font-mono tabular-nums leading-none',
          accent ? 'text-[#1D4ED8]' : 'text-[#0B1324]'
        )}
      >
        {numeric ? <SlidingNumber value={value} /> : value}
      </p>
      {note ? <p className="mt-2 text-xs text-[#64748B]">{note}</p> : null}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn('rounded-md bg-[#EEF2F7] animate-pulse', className)}
    />
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center">
      <div className="mx-auto w-11 h-11 rounded-xl bg-[#F1F4F9] border border-[#E3E8F0] text-[#42526B] flex items-center justify-center">
        {icon}
      </div>
      <h3 className="mt-3.5 text-sm font-semibold text-[#0B1324]">{title}</h3>
      <p className="mt-1.5 text-xs text-[#64748B] max-w-sm mx-auto leading-relaxed">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ToastHost() {
  const toasts = useEdviqueStore((s) => s.toasts);
  const dismissToast = useEdviqueStore((s) => s.dismissToast);
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const ToneIcon =
            toast.tone === 'success'
              ? CheckCircle2
              : toast.tone === 'warning'
                ? AlertTriangle
                : toast.tone === 'error'
                  ? AlertCircle
                  : Info;

          const iconColor =
            toast.tone === 'success'
              ? 'text-[#4ADE80]'
              : toast.tone === 'warning'
                ? 'text-[#FBBF24]'
                : toast.tone === 'error'
                  ? 'text-[#F87171]'
                  : 'text-[#60A5FA]';

          return (
            <motion.div
              key={toast.id}
              layout={!prefersReduced}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: EDV_EASE_OUT }}
              role="status"
              className="pointer-events-auto flex items-start justify-between gap-3 rounded-xl bg-[#0B1324] text-white px-4 py-3 shadow-[var(--edv-shadow-popover)] border border-[#1E293B] text-xs leading-relaxed"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <ToneIcon className={cn('w-4 h-4 shrink-0 mt-0.5', iconColor)} strokeWidth={1.75} />
                <span>{toast.message}</span>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-[#94A3B8] hover:text-white shrink-0 cursor-pointer p-0.5 rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
