import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  MapPin,
  Save,
  Upload,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import { Button, NoticeBanner, StatTile, StatusLabel } from '@/components/ui/Primitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';

export function InstituteSetupPage() {
  const navigate = useNavigate();
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const updateMyInstitute = useEdviqueStore((s) => s.updateMyInstitute);

  const [name, setName] = useState(myInstitute.name);
  const [handle, setHandle] = useState(myInstitute.handle.replace(/^@/, ''));
  const [location, setLocation] = useState(myInstitute.location);
  const [website, setWebsite] = useState(myInstitute.website);
  const [subjectsText, setSubjectsText] = useState(myInstitute.subjects.join(', '));
  const [bio, setBio] = useState(myInstitute.bio);
  const [bannerLabel, setBannerLabel] = useState('Default Academic Slate Banner');
  const [logoLabel, setLogoLabel] = useState(`${myInstitute.monogram} Monogram Emblem`);
  const [error, setError] = useState<string | null>(null);

  const normalizedHandle = handle.trim().replace(/^@+/, '').replace(/\s+/g, '').toLowerCase();
  const parsedSubjects = subjectsText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Institute name is required before continuing.');
      return;
    }
    if (normalizedHandle.length < 3) {
      setError('Institute handle must be at least 3 characters (letters, numbers, underscores).');
      return;
    }
    setError(null);
    const monogram = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    updateMyInstitute({
      name: name.trim(),
      handle: `@${normalizedHandle}`,
      location: location.trim() || 'Online',
      website: website.trim(),
      subjects: parsedSubjects.length > 0 ? parsedSubjects : ['General Studies'],
      bio: bio.trim(),
      monogram: monogram || 'ED',
    });
    navigate('/teacher/home');
  };

  return (
    <WorkspaceShell
      portal="teacher"
      title="Set up your Institute"
      subtitle="Only Teacher accounts create and manage Institutes on EDVIQUE. Configure your public handle and academic identity."
      actions={
        <Link to="/teacher/home">
          <Button variant="secondary" size="sm">
            Skip to Teacher Home
          </Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-5"
        >
          <div>
            <h2 className="text-base font-semibold text-[#0B1324]">Institute details</h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Visible on your public Institute page and attached to published examinations.
            </p>
          </div>

          {error ? <NoticeBanner tone="danger" title={error} /> : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="inst-name" className="block text-xs font-medium text-[#0B1324]">
                Institute name
              </label>
              <input
                id="inst-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Northstar Learning"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inst-handle" className="block text-xs font-medium text-[#0B1324]">
                Unique handle
              </label>
              <div className="flex items-center rounded-lg border border-[#CBD5E1] bg-white focus-within:ring-2 focus-within:ring-[#1D4ED8]/20 focus-within:border-[#1D4ED8]">
                <span className="pl-3.5 text-sm font-mono text-[#64748B]">@</span>
                <input
                  id="inst-handle"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="northstarlearn"
                  className="w-full bg-transparent px-1.5 py-2.5 text-sm font-mono text-[#0B1324] focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-[#64748B] font-mono">
                Public URL preview: edvique.app/@{normalizedHandle || 'yourhandle'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="inst-location" className="block text-xs font-medium text-[#0B1324]">
                Location or mode
              </label>
              <input
                id="inst-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Delhi, India or Online"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inst-website" className="block text-xs font-medium text-[#0B1324]">
                Website (optional)
              </label>
              <input
                id="inst-website"
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://institute.example.edu"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inst-subjects" className="block text-xs font-medium text-[#0B1324]">
              Subjects &amp; exam categories (comma-separated)
            </label>
            <input
              id="inst-subjects"
              type="text"
              value={subjectsText}
              onChange={(e) => setSubjectsText(e.target.value)}
              placeholder="Mathematics, Science, Foundation"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inst-bio" className="block text-xs font-medium text-[#0B1324]">
              Academic overview / bio
            </label>
            <textarea
              id="inst-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E3E8F0]">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#0B1324]">Institute banner (UI placeholder)</p>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F6F8FB] px-3 py-2.5">
                <span className="flex items-center gap-2 text-xs text-[#42526B] truncate">
                  <ImageIcon className="w-4 h-4 shrink-0 text-[#64748B]" strokeWidth={1.75} />
                  <span className="truncate">{bannerLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setBannerLabel(
                      bannerLabel === 'Default Academic Slate Banner'
                        ? 'Custom_Banner_1600x400.png (demo)'
                        : 'Default Academic Slate Banner'
                    )
                  }
                  className="text-xs font-medium text-[#1D4ED8] hover:underline shrink-0 cursor-pointer"
                >
                  Change
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[#0B1324]">Institute logo (UI placeholder)</p>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F6F8FB] px-3 py-2.5">
                <span className="flex items-center gap-2 text-xs text-[#42526B] truncate">
                  <Upload className="w-4 h-4 shrink-0 text-[#64748B]" strokeWidth={1.75} />
                  <span className="truncate">{logoLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLogoLabel(
                      logoLabel.includes('Monogram')
                        ? 'Northstar_Crest_Logo.svg (demo)'
                        : `${myInstitute.monogram} Monogram Emblem`
                    )
                  }
                  className="text-xs font-medium text-[#1D4ED8] hover:underline shrink-0 cursor-pointer"
                >
                  Change
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              Saves locally in this UI prototype; backend handle reservation is pending.
            </span>
            <Button type="submit" variant="primary">
              <Save className="w-4 h-4" strokeWidth={1.75} />
              Save &amp; Continue to Teacher Home
            </Button>
          </div>
        </form>

        {/* Live Public Profile Preview */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden shadow-[var(--edv-shadow-stage)]">
            <div className="h-24 bg-gradient-to-r from-[#0B1324] to-[#1D4ED8] px-5 py-4 flex items-end justify-between">
              <span className="text-[11px] font-mono text-[#CBD5E1]">Live public preview</span>
              <span className="text-[11px] text-[#E2E8F0] truncate max-w-[160px]">
                {bannerLabel}
              </span>
            </div>
            <div className="p-5">
              <div className="-mt-10 mb-3 w-14 h-14 rounded-xl bg-[#1D4ED8] text-white border-4 border-white flex items-center justify-center font-display font-bold text-lg tracking-tight">
                {(name.trim() || 'NL')
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase() ?? '')
                  .join('')}
              </div>
              <h3 className="text-base font-bold text-[#0B1324]">{name || 'Institute Name'}</h3>
              <p className="text-xs font-mono text-[#64748B] mt-0.5">
                @{normalizedHandle || 'handle'} · Institute
              </p>
              <p className="mt-3 text-sm text-[#42526B] leading-relaxed">
                {bio || 'Add a concise academic overview for prospective students and parents.'}
              </p>
              <div className="mt-4 pt-4 border-t border-[#E3E8F0] space-y-2 text-xs text-[#42526B]">
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.75} />
                  <span>{location || 'Online'}</span>
                </p>
                {website ? (
                  <p className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.75} />
                    <span className="truncate">{website}</span>
                  </p>
                ) : null}
                <p className="text-[#64748B]">
                  Subjects:{' '}
                  {parsedSubjects.length > 0 ? parsedSubjects.join(' · ') : 'Not specified'}
                </p>
              </div>
            </div>
          </div>

          <NoticeBanner
            tone="info"
            title="Provisional verification notice"
            description="Institute verification badges are intentionally not displayed yet; verification criteria remain an open product decision."
          />
        </aside>
      </div>
    </WorkspaceShell>
  );
}

export function InstituteManagePage() {
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const updateMyInstitute = useEdviqueStore((s) => s.updateMyInstitute);

  const [name, setName] = useState(myInstitute.name);
  const [location, setLocation] = useState(myInstitute.location);
  const [website, setWebsite] = useState(myInstitute.website);
  const [bio, setBio] = useState(myInstitute.bio);
  const [subjectsText, setSubjectsText] = useState(myInstitute.subjects.join(', '));
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const subjects = subjectsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateMyInstitute({
      name: name.trim() || myInstitute.name,
      location: location.trim() || 'Online',
      website: website.trim(),
      bio: bio.trim(),
      subjects: subjects.length > 0 ? subjects : myInstitute.subjects,
    });
    setSavedNotice(true);
  };

  return (
    <WorkspaceShell
      portal="teacher"
      title="Institute Management"
      subtitle={`${myInstitute.name} (${myInstitute.handle}) · Manage branding, academic metadata, and public presence.`}
      actions={
        <Link to="/@northstarlearn">
          <Button variant="secondary" size="sm">
            <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
            View Public Page
          </Button>
        </Link>
      }
    >
      {/* Separate metrics */}
      <section aria-label="Institute metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile
          label="Profile views"
          value={myInstitute.profileViews}
          note="Provisional counting rule"
        />
        <StatTile
          label="Followers"
          value={myInstitute.followers}
          note="Public updates audience"
        />
        <StatTile
          label="Joined students"
          value={myInstitute.joinedStudents ?? 0}
          note="Approved Institute members"
          accent
        />
        <StatTile
          label="Published tests"
          value={myInstitute.publishedTestsCount}
          note="Public & batch assessments"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="lg:col-span-8 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3E8F0]">
            <div>
              <h2 className="text-base font-semibold text-[#0B1324]">
                Institute profile &amp; branding
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Changes reflect immediately across the public Institute page and exported exam
                headers.
              </p>
            </div>
            <StatusLabel tone="neutral" label="Verification pending" />
          </div>

          {savedNotice ? (
            <NoticeBanner
              tone="success"
              title="Institute profile updated"
              description="Your updated name, bio, and subject tags are now live across this demo session."
            />
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="mgr-name" className="block text-xs font-medium text-[#0B1324]">
                Institute name
              </label>
              <input
                id="mgr-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="mgr-handle" className="block text-xs font-medium text-[#0B1324]">
                Institute handle (read-only after creation)
              </label>
              <input
                id="mgr-handle"
                type="text"
                value={myInstitute.handle}
                disabled
                className="w-full rounded-lg border border-[#E3E8F0] bg-[#F6F8FB] px-3.5 py-2.5 text-sm font-mono text-[#64748B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="mgr-location" className="block text-xs font-medium text-[#0B1324]">
                Location
              </label>
              <input
                id="mgr-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="mgr-website" className="block text-xs font-medium text-[#0B1324]">
                Website
              </label>
              <input
                id="mgr-website"
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mgr-subjects" className="block text-xs font-medium text-[#0B1324]">
              Subjects &amp; focus areas
            </label>
            <input
              id="mgr-subjects"
              type="text"
              value={subjectsText}
              onChange={(e) => setSubjectsText(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mgr-bio" className="block text-xs font-medium text-[#0B1324]">
              About your Institute
            </label>
            <textarea
              id="mgr-bio"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <div className="pt-3 border-t border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/teacher/create-institute"
              className="text-xs font-medium text-[#1D4ED8] hover:underline"
            >
              Re-open initial Institute setup wizard
            </Link>
            <Button type="submit" variant="primary">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
              Save Institute Changes
            </Button>
          </div>
        </form>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
              <h3 className="text-sm font-semibold text-[#0B1324]">Governance &amp; Metrics</h3>
            </div>
            <p className="text-xs text-[#42526B] leading-relaxed">
              Followers receive public updates, whereas Joined students belong to your Institute
              membership roster and private batches.
            </p>
            <div className="pt-2 border-t border-[#E3E8F0] space-y-2 text-xs text-[#64748B]">
              <p>Profile views: deduplication policy (unique vs raw visits) is provisional.</p>
              <p>Verification: institutional verification workflow is not yet finalized.</p>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <Link to="/teacher/students/requests">
                <Button variant="secondary" size="sm" className="w-full justify-center">
                  Manage Student Join Requests
                </Button>
              </Link>
              <Link to="/groups/class10-math">
                <Button variant="ghost" size="sm" className="w-full justify-center">
                  Open Batch Group Space
                </Button>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </WorkspaceShell>
  );
}
