import { Link } from 'react-router-dom';
import { Check, Info } from 'lucide-react';
import { PRICING_COMPARISON_ROWS, PRICING_PLANS } from '@/data/mockSeed';
import { computeAnnualSavings, formatInr } from '@/lib/domain';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { SegmentedTabs } from '@/components/ui/Primitives';
import { BorderBeam, SlidingNumber } from '@/components/motion/MotionPrimitives';

export function PricingPage() {
  const billingCycle = useEdviqueStore((s) => s.billingCycle);
  const setBillingCycle = useEdviqueStore((s) => s.setBillingCycle);
  const annual = billingCycle === 'yearly';

  return (
    <div className="bg-white min-h-screen">
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1324]">
            Plans that grow with your teaching
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#42526B]">
            Start with AI-assisted test creation, then unlock live exam hosting and complete
            student performance analytics as your institute expands.
          </p>

          {/* Animated Billing Cycle Switcher */}
          <div className="mt-7 flex justify-center">
            <SegmentedTabs
              ariaLabel="Billing frequency"
              value={billingCycle}
              onChange={setBillingCycle}
              options={[
                { value: 'monthly', label: 'Monthly' },
                { value: 'yearly', label: 'Yearly · Save up to 17%' },
              ]}
            />
          </div>
        </div>

        {/* Plan Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const { annualSavings, savingsPercent, monthlyEquivalent } = computeAnnualSavings(plan);
            const activeAmount = annual ? plan.yearly : plan.monthly;
            return (
              <article
                key={plan.id}
                className={`relative rounded-xl p-6 sm:p-7 flex flex-col justify-between border transition-colors ${
                  plan.featured
                    ? 'border-[#1D4ED8] bg-white shadow-[var(--edv-shadow-stage)]'
                    : 'border-[#E3E8F0] bg-white'
                }`}
              >
                {plan.featured ? <BorderBeam /> : null}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-[#64748B]">{plan.tag}</p>
                    {plan.featured ? (
                      <span className="text-[11px] font-semibold text-[#1D4ED8] bg-[#EFF6FF] px-2 py-0.5 rounded">
                        Recommended
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-[#0B1324]">{plan.name}</h2>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-bold text-[#0B1324]">
                      <SlidingNumber value={activeAmount} prefix="₹" />
                    </span>
                    <span className="text-xs text-[#64748B]">/ {annual ? 'year' : 'month'}</span>
                  </div>

                  <p className="mt-2 text-xs text-[#42526B] tabular-nums min-h-[20px]">
                    {annual
                      ? `${formatInr(monthlyEquivalent)}/month equivalent · Save ${formatInr(annualSavings)} (${savingsPercent}%)`
                      : `${formatInr(plan.yearly)} billed yearly · Save ${formatInr(annualSavings)} with annual billing`}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#E3E8F0] space-y-2.5 text-sm text-[#42526B]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/teacher/signup"
                  className={`mt-7 w-full text-center px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    plan.featured
                      ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                      : 'bg-white text-[#0B1324] border border-[#CBD5E1] hover:bg-[#F6F8FB]'
                  }`}
                >
                  Start 5-day free trial
                </Link>
              </article>
            );
          })}
        </div>

        {/* 5-day Free Trial Callout */}
        <div className="mt-8 rounded-xl border border-[#E3E8F0] bg-[#F6F8FB] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1D4ED8]">Try before you subscribe</p>
            <h2 className="text-base font-bold text-[#0B1324]">5-day free trial</h2>
            <p className="text-sm text-[#42526B] max-w-2xl">
              Includes 3 AI generation credits, access to the education community, and one practice
              live session for up to 25 participants. No automatic paid renewal or live checkout is
              connected in this prototype.
            </p>
          </div>
          <Link
            to="/teacher/signup"
            className="px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-lg text-sm font-medium bg-[#0B1324] text-white hover:bg-[#1E293B] whitespace-nowrap shrink-0 text-center"
          >
            Try Teacher Portal
          </Link>
        </div>

        {/* Comparison Table */}
        <div className="mt-12">
          <h2 className="text-lg font-bold text-[#0B1324] mb-4">Complete feature comparison</h2>
          <div className="rounded-xl border border-[#E3E8F0] overflow-x-auto bg-white">
            <table className="w-full min-w-[680px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F6F8FB] border-b border-[#E3E8F0] text-xs font-semibold text-[#42526B]">
                  <th className="py-3.5 px-5">Capability</th>
                  <th className="py-3.5 px-4 text-center">Starter</th>
                  <th className="py-3.5 px-4 text-center text-[#1D4ED8]">Plus</th>
                  <th className="py-3.5 px-4 text-center">Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8F0]">
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F6F8FB]/70 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[#0B1324]">{row.feature}</td>
                    <td className="py-3.5 px-4 text-center text-[#42526B] tabular-nums">
                      {row.starter}
                    </td>
                    <td className="py-3.5 px-4 text-center font-medium text-[#0B1324] bg-[#EFF6FF]/30 tabular-nums">
                      {row.plus}
                    </td>
                    <td className="py-3.5 px-4 text-center text-[#42526B] tabular-nums">{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Provisional Disclaimers */}
        <div className="mt-6 rounded-xl border border-[#E3E8F0] bg-[#F6F8FB] p-4 flex items-start gap-3 text-xs text-[#42526B] leading-relaxed">
          <Info className="w-4 h-4 text-[#64748B] mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            *The 1,000-participant Pro concurrent capacity is an engineering target that must be
            validated with load testing before it is guaranteed commercially. AI credits cover
            standard generation jobs; large image-heavy files may consume additional credits. All
            prices are proposed launch estimates—no payment processor or checkout screen is active
            in this UI-first build.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/teacher/signup"
            className="px-5 py-2.5 min-h-[40px] inline-flex items-center rounded-lg text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
          >
            Start your free trial
          </Link>
          <Link
            to="/"
            className="px-5 py-2.5 min-h-[40px] inline-flex items-center rounded-lg text-sm font-medium border border-[#CBD5E1] text-[#0B1324] hover:bg-[#F6F8FB]"
          >
            Back to home
          </Link>
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}
