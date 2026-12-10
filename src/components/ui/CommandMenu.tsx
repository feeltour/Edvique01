import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Command } from 'cmdk';
import {
  ArrowRight,
  Building2,
  Compass,
  FilePlus2,
  GraduationCap,
  KeyRound,
  Radio,
  Search,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { SCREEN_REGISTRY } from '@/data/screenRegistry';
import { useEdviqueStore } from '@/stores/useEdviqueStore';

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const institutes = useEdviqueStore((s) => s.institutes);
  const loginDemo = useEdviqueStore((s) => s.loginDemo);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) setSearch('');
  }, [open]);

  if (!open) return null;

  const go = (path: string) => {
    onOpenChange(false);
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1324]/45 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="EDVIQUE quick navigation command menu"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <Command
        label="Quick jump across EDVIQUE"
        className="w-full max-w-xl rounded-2xl bg-white border border-[#E3E8F0] shadow-[var(--edv-shadow-popover)] overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#E3E8F0]">
          <Search className="w-4 h-4 text-[#64748B] shrink-0" strokeWidth={1.75} />
          <Command.Input
            value={search}
            onValueChange={setSearch}
            autoFocus
            placeholder="Jump to any screen, institute, test tool, or portal..."
            className="w-full bg-transparent text-sm text-[#0B1324] placeholder:text-[#94A3B8] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command menu"
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0B1324] hover:bg-[#F1F4F9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <Command.List
          className="max-h-[58vh] overflow-y-auto p-2 space-y-2 edv-scroll-thin"
          data-lenis-prevent
        >
          <Command.Empty className="py-8 text-center text-xs text-[#64748B]">
            No matching EDVIQUE destination or action found.
          </Command.Empty>

          <Command.Group
            heading="Quick Workflows"
            className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]"
          >
            <Command.Item
              value="Create Test AI Test Creator"
              onSelect={() => go('/teacher/create-test')}
              className="mt-1 flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
            >
              <span className="flex items-center gap-2.5">
                <FilePlus2 className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Create Test with AI Assistant</span>
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">Teacher</span>
            </Command.Item>

            <Command.Item
              value="Host Live Examination Session"
              onSelect={() => go('/teacher/host/create')}
              className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
            >
              <span className="flex items-center gap-2.5">
                <Radio className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Host Live Examination Session</span>
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">Teacher</span>
            </Command.Item>

            <Command.Item
              value="Join Exam EDV-7K4P2"
              onSelect={() => go('/join/EDV-7K4P2')}
              className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
            >
              <span className="flex items-center gap-2.5">
                <KeyRound className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Join Live Exam (Code EDV-7K4P2)</span>
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">Student</span>
            </Command.Item>

            <Command.Item
              value="Switch to Teacher Demo Portal"
              onSelect={() => {
                loginDemo('teacher', 'ananya@northstar.edu', 'Ananya Deshmukh');
                go('/teacher/home');
              }}
              className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
            >
              <span className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Enter Teacher Demo Portal</span>
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">Demo Role</span>
            </Command.Item>

            <Command.Item
              value="Switch to Student Demo Portal"
              onSelect={() => {
                loginDemo('student', 'riya.verma@student.edu', 'Riya Verma');
                go('/student/home');
              }}
              className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
            >
              <span className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Enter Student Demo Portal</span>
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">Demo Role</span>
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading="Institutes & Educators"
            className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]"
          >
            {institutes.map((inst) => (
              <Command.Item
                key={inst.id}
                value={`${inst.name} ${inst.handle} ${inst.subjects.join(' ')}`}
                onSelect={() =>
                  go(inst.category === 'Teacher' ? '/@teachername' : '/@northstarlearn')
                }
                className="mt-0.5 flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Building2 className="w-4 h-4 shrink-0 text-[#64748B]" strokeWidth={1.75} />
                  <span className="truncate font-medium">{inst.name}</span>
                  <span className="font-mono text-xs text-[#64748B] truncate">{inst.handle}</span>
                </span>
                <span className="text-[11px] text-[#64748B] shrink-0">{inst.category}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading="All 32 Screens"
            className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]"
          >
            {SCREEN_REGISTRY.map((scr) => (
              <Command.Item
                key={scr.id}
                value={`${scr.title} ${scr.path} ${scr.group} ${scr.desc}`}
                onSelect={() => go(scr.path)}
                className="mt-0.5 flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-xs text-[#0B1324] cursor-pointer aria-selected:bg-[#EFF6FF] aria-selected:text-[#1D4ED8]"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Compass className="w-3.5 h-3.5 shrink-0 text-[#64748B]" strokeWidth={1.75} />
                  <span className="font-medium truncate">{scr.title}</span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#64748B] shrink-0">
                  <span>{scr.path}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>

        <div className="px-4 py-2.5 bg-[#F6F8FB] border-t border-[#E3E8F0] flex items-center justify-between text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>32 routes · Institutes · Demo role switches</span>
          </span>
          <span className="font-mono">↑↓ Navigate · ↵ Open · Esc Close</span>
        </div>
      </Command>
    </div>
  );
}
