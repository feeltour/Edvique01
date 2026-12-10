import { Link } from 'react-router-dom';
import { EdviqueMark } from '@/components/layout/GlobalHeader';

export function PublicFooter() {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E3E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#E3E8F0]">
          <div className="md:col-span-2 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-[0.04em] text-[#0B1324]"
            >
              <EdviqueMark className="w-5 h-5" />
              <span>EDVIQUE</span>
            </Link>
            <p className="text-sm text-[#42526B] max-w-md leading-relaxed">
              Education, Reimagined. An AI-assisted examination, live test hosting, community
              discovery, and performance analytics platform for teachers, coaching institutes,
              and students.
            </p>
            <p className="text-xs font-mono text-[#64748B]">Create · Connect · Conduct · Analyze</p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-[#0B1324]">Platform</h3>
            <ul className="space-y-2 text-sm text-[#42526B]">
              <li>
                <Link to="/explore" className="hover:text-[#0B1324] transition-colors">
                  Explore Institutes
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#0B1324] transition-colors">
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <Link to="/@northstarlearn" className="hover:text-[#0B1324] transition-colors">
                  Sample Institute Profile
                </Link>
              </li>
              <li>
                <Link to="/@teachername" className="hover:text-[#0B1324] transition-colors">
                  Sample Teacher Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-[#0B1324]">Portals</h3>
            <ul className="space-y-2 text-sm text-[#42526B]">
              <li>
                <Link to="/get-started" className="hover:text-[#0B1324] transition-colors">
                  Choose Your Role
                </Link>
              </li>
              <li>
                <Link to="/teacher/login" className="hover:text-[#0B1324] transition-colors">
                  Teacher Login
                </Link>
              </li>
              <li>
                <Link to="/student/login" className="hover:text-[#0B1324] transition-colors">
                  Student Login
                </Link>
              </li>
              <li>
                <Link to="/join/EDV-7K4P2" className="hover:text-[#0B1324] transition-colors">
                  Join Examination
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>© 2026 EDVIQUE · UI-first interactive front-end prototype (seeded illustrative data).</p>
          <p>Authentication, AI generation, live timers, and payments are not connected in this stage.</p>
        </div>
      </div>
    </footer>
  );
}
