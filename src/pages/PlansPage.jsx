import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowUpRight, ChevronDown } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import PlanCard from '../components/PlanCard';
import { MEMBERSHIP_PLANS } from '../data/gymData';

const PLAN_FAQS = [
  {
    q: 'Are there any hidden joining or registration charges?',
    a: 'No. Your displayed membership price covers your full duration, digital onboarding, and initial InBody scan. Zero surprise annual maintenance fees.',
  },
  {
    q: 'Can I pause my membership when travelling?',
    a: 'Yes! Quarterly includes 7 pause days, Half-Yearly includes 21 days, and Annual Black includes up to 45 travel freeze days.',
  },
  {
    q: 'Can I upgrade from Monthly to Half-Yearly or Annual later?',
    a: 'Anytime within your first 14 days we credit 100% of your Monthly payment directly toward a longer-term tier.',
  },
  {
    q: 'Is Personal Training included in memberships?',
    a: 'Quarterly includes 1 intro PT session, Half-Yearly includes 3 PT sessions, and Annual Black includes 6 PT & biomechanics sessions. Ongoing 1-on-1 packages can also be added.',
  },
];

export default function PlansPage() {
  const navigate = useNavigate();
  const [selectedPlanId, setSelectedPlanId] = useState('half-yearly');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const selectedPlan =
    MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId) || MEMBERSHIP_PLANS[2];

  const handleJoinPlan = (plan) => {
    navigate(`/contact?tab=membership&plan=${encodeURIComponent(plan.name)}`);
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>Membership Tiers</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase text-white leading-[0.92]">
            Choose Your Training Commitment
          </h1>
          <p className="text-base sm:text-xl text-[#9CA3AF] max-w-3xl leading-relaxed">
            Monthly, Quarterly, Half-Yearly, and Annual memberships designed around your training
            horizon. Select any tier below for instant comparison and enquiry pre-fill.
          </p>
        </div>
      </section>

      {/* Plans Grid + Visual Feedback Banner */}
      <section className="py-16 sm:py-20 bg-[#0A0B0D]/50 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Selection Banner */}
          <motion.div
            key={selectedPlan.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-[#13161B] border border-[#E5FF3B]/50 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_0_30px_rgba(229,255,59,0.1)]"
          >
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E5FF3B] text-[#0A0B0D] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#E5FF3B]">
                  Active Plan Selection
                </p>
                <p className="text-sm sm:text-base text-white font-semibold">
                  {selectedPlan.name} — {selectedPlan.price} ({selectedPlan.duration} •{' '}
                  {selectedPlan.perMonth})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleJoinPlan(selectedPlan)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E5FF3B] text-[#0A0B0D] text-sm font-bold hover:bg-[#d6f51b] transition-colors cursor-pointer shrink-0"
            >
              <span>Join {selectedPlan.name}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                index={idx}
                isSelected={selectedPlanId === plan.id}
                onSelectPlan={(p) => setSelectedPlanId(p.id)}
                onJoinPlan={handleJoinPlan}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tier Comparison Matrix */}
      <section className="py-16 sm:py-20 bg-[#0D0F13]/65 backdrop-blur-[2px] border-y border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Side-By-Side"
            title="Compare Plan Privileges"
            subtitle="See exactly how coaching sessions, recovery access, and freeze flexibility scale across tiers."
          />

          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#13161B]">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                  <th className="p-5">Feature / Benefit</th>
                  <th className="p-5 text-white">Monthly</th>
                  <th className="p-5 text-white">Quarterly</th>
                  <th className="p-5 text-[#E5FF3B]">Half-Yearly</th>
                  <th className="p-5 text-white">Annual Black</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {[
                  ['Iron Deck & Cardio Lab', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'],
                  ['Group Classes (Yoga / HIIT)', '2 / mo', '8 / mo', 'Unlimited', 'Unlimited + Priority'],
                  ['Infrared Sauna & Compression', 'Pay-per-use', 'Included', 'Unlimited', 'Unlimited'],
                  ['1-on-1 Personal Training Intro', '—', '1 Session', '3 Sessions', '6 Sessions'],
                  ['Travel Membership Freeze', '—', '7 Days', '21 Days', '45 Days'],
                  ['Guest Day Passes', '—', '1 Pass', '4 Passes', '12 Passes'],
                ].map(([feature, m, q, h, a]) => (
                  <tr key={feature} className="hover:bg-white/[0.02]">
                    <td className="p-5 font-medium text-white">{feature}</td>
                    <td className="p-5 text-[#9CA3AF]">{m}</td>
                    <td className="p-5 text-[#D1D5DB]">{q}</td>
                    <td className="p-5 text-[#E5FF3B] font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        {h}
                      </span>
                    </td>
                    <td className="p-5 text-white font-semibold">{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-[#0A0B0D]/50 backdrop-blur-[2px]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            eyebrow="Questions"
            title="Membership FAQ"
            align="center"
          />

          <div className="space-y-3">
            {PLAN_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#13161B] border border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 text-white font-semibold hover:text-[#E5FF3B] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#E5FF3B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#9CA3AF] leading-relaxed border-t border-white/5 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
