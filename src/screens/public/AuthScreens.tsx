import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Eye, EyeOff, GraduationCap, ShieldAlert } from 'lucide-react';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { validateEmailOrUsername, validatePassword } from '@/lib/domain';
import { Button, NoticeBanner } from '@/components/ui/Primitives';
import { SpotlightCard } from '@/components/motion/MotionPrimitives';

export function ChooseRolePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F8FB] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[780px] text-center">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
          How will you use EDVIQUE?
        </h1>
        <p className="mt-2 text-sm text-[#42526B]">
          Select one of EDVIQUE’s two primary account roles. Teacher and Student portals have
          distinct permissions and capabilities.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
          <SpotlightCard className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center">
                <BookOpen className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#0B1324]">I’m a Teacher</h2>
              <p className="mt-2 text-sm text-[#42526B] leading-relaxed">
                Create and manage an Institute profile, build AI-assisted tests, approve student
                join requests, host live examinations, and view class reports.
              </p>
            </div>
            <div className="mt-6 space-y-3">
              <Link
                to="/teacher/signup"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
              >
                Continue as Teacher
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-xs text-center text-[#64748B]">
                Already registered?{' '}
                <Link to="/teacher/login" className="text-[#1D4ED8] font-medium hover:underline">
                  Teacher Log in
                </Link>
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#F1F4F9] border border-[#E3E8F0] text-[#0B1324] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#0B1324]">I’m a Student</h2>
              <p className="mt-2 text-sm text-[#42526B] leading-relaxed">
                Discover coaching institutes and teachers, follow feeds, join permitted groups,
                attempt examinations, and inspect your private performance reports.
              </p>
            </div>
            <div className="mt-6 space-y-3">
              <Link
                to="/student/signup"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-sm font-medium bg-[#0B1324] text-white hover:bg-[#1E293B] transition-colors"
              >
                Continue as Student
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-xs text-center text-[#64748B]">
                Already registered?{' '}
                <Link to="/student/login" className="text-[#1D4ED8] font-medium hover:underline">
                  Student Log in
                </Link>
              </p>
            </div>
          </SpotlightCard>
        </div>

        <div className="mt-7">
          <Link
            to="/explore"
            className="text-sm font-medium text-[#42526B] hover:text-[#0B1324] underline underline-offset-4"
          >
            Browse public Explore without signing in
          </Link>
        </div>
      </div>
    </div>
  );
}

function RoleLoginForm({ role }: { role: 'teacher' | 'student' }) {
  const navigate = useNavigate();
  const loginDemo = useEdviqueStore((s) => s.loginDemo);

  const [identifier, setIdentifier] = useState(
    role === 'teacher' ? 'ananya@northstar.edu' : 'riya.verma@student.edu'
  );
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [showRecoveryNote, setShowRecoveryNote] = useState(false);

  const isTeacher = role === 'teacher';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const idError = validateEmailOrUsername(identifier);
    const pwError = validatePassword(password);
    if (idError || pwError) {
      setErrors({ identifier: idError ?? undefined, password: pwError ?? undefined });
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      loginDemo(role, identifier);
      setSubmitting(false);
      navigate(isTeacher ? '/teacher/home' : '/student/home');
    }, 320);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F8FB] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[440px] rounded-2xl bg-white border border-[#E3E8F0] p-6 sm:p-8 shadow-[var(--edv-shadow-stage)]">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
          {isTeacher ? (
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
          ) : (
            <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.75} />
          )}
          <span>{isTeacher ? 'Teacher Portal' : 'Student Portal'}</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1324]">
          {isTeacher ? 'Welcome back, Teacher' : 'Welcome back, Student'}
        </h1>
        <p className="mt-1.5 text-sm text-[#42526B]">
          {isTeacher
            ? 'Sign in to manage your institute, create tests, and host live examinations.'
            : 'Sign in to discover tests, join examinations, and view your private reports.'}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor={`${role}-login-id`}
              className="block text-xs font-semibold text-[#0B1324] mb-1.5"
            >
              Email or Username
            </label>
            <input
              id={`${role}-login-id`}
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              aria-invalid={Boolean(errors.identifier)}
              aria-describedby={errors.identifier ? `${role}-login-id-err` : undefined}
              placeholder="Enter your email or username"
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324] placeholder:text-[#94A3B8] focus:border-[#1D4ED8]"
            />
            {errors.identifier ? (
              <p id={`${role}-login-id-err`} className="mt-1 text-xs text-[#B91C1C]">
                {errors.identifier}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${role}-login-pw`}
              className="block text-xs font-semibold text-[#0B1324] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id={`${role}-login-pw`}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? `${role}-login-pw-err` : undefined}
                placeholder="Enter password"
                className="w-full rounded-lg border border-[#CBD5E1] pl-3.5 pr-11 py-2.5 text-sm text-[#0B1324] placeholder:text-[#94A3B8] focus:border-[#1D4ED8]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-[#64748B] hover:text-[#0B1324] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password ? (
              <p id={`${role}-login-pw-err`} className="mt-1 text-xs text-[#B91C1C]">
                {errors.password}
              </p>
            ) : null}
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-[#42526B] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#CBD5E1] accent-[#1D4ED8]"
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setShowRecoveryNote((v) => !v)}
              className="text-[#1D4ED8] font-medium hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          {showRecoveryNote ? (
            <NoticeBanner
              tone="info"
              title="Password recovery not connected"
              description="Authentication provider and account recovery flows are undecided in this UI-first build. No separate recovery page is created."
            />
          ) : null}

          <Button type="submit" loading={submitting} className="w-full">
            Sign in as {isTeacher ? 'Teacher' : 'Student'}
          </Button>
        </form>

        <div className="mt-5 pt-5 border-t border-[#E3E8F0] space-y-3 text-center">
          <Link
            to={isTeacher ? '/teacher/signup' : '/student/signup'}
            className="block w-full px-4 py-2.5 rounded-lg text-sm font-medium border border-[#CBD5E1] text-[#0B1324] hover:bg-[#F6F8FB] transition-colors"
          >
            Create {isTeacher ? 'Teacher' : 'Student'} account
          </Link>
          <p className="text-xs text-[#64748B]">
            Wrong portal?{' '}
            <Link
              to={isTeacher ? '/student/login' : '/teacher/login'}
              className="text-[#1D4ED8] font-medium hover:underline"
            >
              Switch to {isTeacher ? 'Student Login' : 'Teacher Login'}
            </Link>
          </p>
        </div>

        <div className="mt-5 rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-3 flex items-start gap-2.5 text-[11px] text-[#42526B]">
          <ShieldAlert className="w-4 h-4 text-[#64748B] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Demo session only — no real authentication provider is connected.{' '}
            {isTeacher
              ? 'Teacher accounts can create and manage an Institute.'
              : 'Student accounts are personal accounts and cannot create Institutes.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TeacherLoginPage() {
  return <RoleLoginForm role="teacher" />;
}

export function StudentLoginPage() {
  return <RoleLoginForm role="student" />;
}

function RoleSignupForm({ role }: { role: 'teacher' | 'student' }) {
  const navigate = useNavigate();
  const loginDemo = useEdviqueStore((s) => s.loginDemo);
  const isTeacher = role === 'teacher';

  const [fullName, setFullName] = useState(isTeacher ? 'Ananya Deshmukh' : 'Riya Verma');
  const [email, setEmail] = useState(isTeacher ? 'ananya@northstar.edu' : 'riya@student.edu');
  const [username, setUsername] = useState('@riya_verma');
  const [password, setPassword] = useState('study2026');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; password?: string }>({});

  const strengthLevel = password.length >= 10 ? 3 : password.length >= 6 ? 2 : 1;
  const passwordStrength =
    strengthLevel === 3 ? 'Strong' : strengthLevel === 2 ? 'Acceptable' : 'Too short';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors: { fullName?: string; email?: string; password?: string } = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!email.includes('@')) nextErrors.email = 'Please enter a valid email address.';
    const pwErr = validatePassword(password);
    if (pwErr) nextErrors.password = pwErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      loginDemo(role, email, fullName);
      setSubmitting(false);
      navigate(isTeacher ? '/teacher/create-institute' : '/student/home');
    }, 320);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F8FB] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[460px] rounded-2xl bg-white border border-[#E3E8F0] p-6 sm:p-8 shadow-[var(--edv-shadow-stage)]">
        <p className="text-xs font-semibold text-[#1D4ED8]">
          {isTeacher ? 'Teacher Registration · Step 1 of 2' : 'Student Registration'}
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0B1324]">
          {isTeacher ? 'Create your Teacher account' : 'Create your Student account'}
        </h1>
        <p className="mt-1.5 text-sm text-[#42526B]">
          {isTeacher
            ? 'After creating your account, you will set up your public Institute profile.'
            : 'Personal account for discovering institutes, joining exams, and tracking private reports.'}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor={`${role}-signup-name`}
              className="block text-xs font-semibold text-[#0B1324] mb-1.5"
            >
              Full name
            </label>
            <input
              id={`${role}-signup-name`}
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              placeholder="Your full name"
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
            {errors.fullName ? (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${role}-signup-email`}
              className="block text-xs font-semibold text-[#0B1324] mb-1.5"
            >
              Email address
            </label>
            <input
              id={`${role}-signup-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
            {errors.email ? <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p> : null}
          </div>

          {!isTeacher ? (
            <div>
              <label
                htmlFor="student-signup-username"
                className="block text-xs font-semibold text-[#0B1324] mb-1.5"
              >
                Username (if enabled)
              </label>
              <input
                id="student-signup-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@yourusername"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>
          ) : null}

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor={`${role}-signup-pw`} className="text-xs font-semibold text-[#0B1324]">
                Password
              </label>
              <span className="text-[11px] font-medium text-[#64748B]">
                Strength: {passwordStrength}
              </span>
            </div>
            <div className="relative">
              <input
                id={`${role}-signup-pw`}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                placeholder="Create a password (min 6 characters)"
                className="w-full rounded-lg border border-[#CBD5E1] pl-3.5 pr-11 py-2.5 text-sm text-[#0B1324]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-[#64748B] hover:text-[#0B1324] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {/* Visual Strength Meter */}
            <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`h-1 rounded-full transition-colors ${
                    strengthLevel >= step
                      ? strengthLevel === 3
                        ? 'bg-[#15803D]'
                        : strengthLevel === 2
                          ? 'bg-[#1D4ED8]'
                          : 'bg-[#B91C1C]'
                      : 'bg-[#E3E8F0]'
                  }`}
                />
              ))}
            </div>
            {errors.password ? (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.password}</p>
            ) : null}
          </div>

          <Button type="submit" loading={submitting} className="w-full">
            {isTeacher ? 'Continue to Institute Setup' : 'Create Student Account'}
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-[#64748B]">
          Already have an account?{' '}
          <Link
            to={isTeacher ? '/teacher/login' : '/student/login'}
            className="text-[#1D4ED8] font-medium hover:underline"
          >
            Log in
          </Link>
        </p>

        <p className="mt-4 pt-4 border-t border-[#E3E8F0] text-[11px] text-[#64748B] leading-relaxed">
          Prototype registration — authentication provider and verification rules are undecided in
          the product specification.
        </p>
      </div>
    </div>
  );
}

export function TeacherSignupPage() {
  return <RoleSignupForm role="teacher" />;
}

export function StudentSignupPage() {
  return <RoleSignupForm role="student" />;
}
