import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Dumbbell,
  Quote,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  MapPin,
  Send,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import ProgramCard from '../components/ProgramCard';
import ProgramModal from '../components/ProgramModal';
import PlanCard from '../components/PlanCard';
import {
  CLUB_INFO,
  HERO_METRICS,
  FACILITY_HIGHLIGHTS,
  FITNESS_PROGRAMS,
  MEMBERSHIP_PLANS,
  TESTIMONIALS,
} from '../data/gymData';

export default function HomePage() {
  const navigate = useNavigate();
  const [activeProgram, setActiveProgram] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState('half-yearly');

  // Quick Home Enquiry Form state
  const [enquiry, setEnquiry] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'Strength & Muscle Building',
    plan: 'Half-Yearly Pro',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const popularPrograms = FITNESS_PROGRAMS.filter((p) => p.popular).slice(0, 4);
  const selectedPlan = MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId);

  const handleJoinPlan = (plan) => {
    navigate(`/contact?tab=membership&plan=${encodeURIComponent(plan.name)}`);
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!enquiry.name.trim() || enquiry.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(enquiry.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const whatsappUrl = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hi ForgeHouse! I saw your website and want to book a free club tour & trial session.'
  )}`;

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-end pt-28 pb-14 sm:pb-20 overflow-hidden bg-transparent">
        <div className="absolute inset-0">
          <img
            src="/images/hero-gym.jpg"
            alt="ForgeHouse Athletic Club main training floor"
            className="w-full h-full object-cover object-center scale-[1.02] opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/80 via-[#0A0B0D]/45 to-[#0A0B0D]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/80 via-[#0A0B0D]/45 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 font-mono text-xs uppercase tracking-[0.2em] text-[#E5FF3B]"
            >
              <span className="w-2 h-2 rounded-full bg-[#E5FF3B] animate-pulse" />
              <span>Indiranagar Flagship • Open Daily 5 AM</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight text-white leading-[0.9]"
            >
              Built Under Tension.{' '}
              <span className="text-[#E5FF3B]">Refined Every Rep.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-base sm:text-xl text-[#D1D5DB] max-w-2xl leading-relaxed"
            >
              {CLUB_INFO.subTagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/plans"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm sm:text-base hover:bg-[#d6f51b] shadow-[0_0_32px_rgba(229,255,59,0.32)] transition-all"
              >
                <span>Explore Membership Plans</span>
                <ArrowUpRight className="w-5 h-5" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-base hover:bg-white/15 transition-all"
              >
                <span>Book Free Trial Pass</span>
              </Link>
            </motion.div>
          </div>

          {/* Metrics Ticker Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/15"
          >
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-2xl bg-[#13161B]/80 backdrop-blur-md border border-white/10"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                  {metric.label}
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[11px] text-[#E5FF3B]">{metric.unit}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. BRIEF GYM INTRODUCTION */}
      <section className="py-20 sm:py-28 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
                <span className="w-6 h-px bg-[#E5FF3B]" />
                <span>The ForgeHouse Standard</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[0.95]">
                Not A Crowded Box.{' '}
                <span className="text-[#9CA3AF]">An Athletic Lab.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
                Founded in {CLUB_INFO.foundedYear}, {CLUB_INFO.fullName} was engineered for people
                who take progress seriously—whether you are touching a barbell for the first time
                or chasing national-level performance benchmarks.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: Dumbbell,
                    title: 'Calibrated Iron',
                    text: 'Competition-grade barbells, platforms, and zero wait times on racks.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Coached Mechanics',
                    text: 'Certified strength, conditioning, and mobility coaches on the floor daily.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#13161B] border border-white/10 space-y-2"
                  >
                    <item.icon className="w-5 h-5 text-[#E5FF3B]" />
                    <h3 className="font-display text-xl font-bold uppercase text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#E5FF3B] hover:underline"
                >
                  <span>Read Our Story & Facility Architecture</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/15 aspect-[16/11] shadow-2xl">
                <img
                  src="/images/facility-turf.jpg"
                  alt="ForgeHouse conditioning turf and free weights zone"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#0A0B0D]/85 backdrop-blur-md border border-white/10">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#E5FF3B]">
                      Peak Capacity Capped
                    </p>
                    <p className="text-sm font-semibold text-white">
                      96% Annual Member Retention Score
                    </p>
                  </div>
                  <Link
                    to="/gallery"
                    className="px-4 py-2 rounded-full bg-white/10 text-xs font-semibold text-white hover:bg-[#E5FF3B] hover:text-[#0A0B0D] transition-colors shrink-0"
                  >
                    Tour Gallery
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FACILITY HIGHLIGHTS */}
      <section className="py-20 sm:py-24 bg-[#0D0F13]/65 backdrop-blur-[2px] border-y border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Facility Highlights"
            title="Four Specialized Training Zones"
            subtitle="Every square foot is zoned for clear flow—from heavy Olympic lifting platforms to heated recovery studios."
            action={
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-sm font-semibold text-white hover:border-[#E5FF3B] hover:text-[#E5FF3B] transition-colors"
              >
                <span>Full Equipment Spec</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACILITY_HIGHLIGHTS.map((zone, idx) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative rounded-3xl overflow-hidden bg-[#13161B] border border-white/10 hover:border-[#E5FF3B]/45 transition-all"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13161B] via-[#13161B]/35 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A0B0D]/80 backdrop-blur-md border border-white/15 font-mono text-[11px] uppercase tracking-wider text-[#E5FF3B]">
                    {zone.tag}
                  </span>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                    {zone.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{zone.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {zone.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-[#E5E7EB]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. POPULAR FITNESS PROGRAMS */}
      <section className="py-20 sm:py-24 bg-[#0A0B0D]/45 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Training Tracks"
            title="Popular Fitness Programs"
            subtitle="Structured coaching tracks built for strength, fat loss, athletic stamina, and long-term mobility."
            action={
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E5FF3B] text-[#0A0B0D] text-sm font-bold hover:bg-[#d6f51b] transition-colors"
              >
                <span>All 8 Programs</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularPrograms.map((program, idx) => (
              <ProgramCard
                key={program.id}
                program={program}
                index={idx}
                onSelect={setActiveProgram}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEMBERSHIP PLAN HIGHLIGHTS */}
      <section className="py-20 sm:py-24 bg-[#0D0F13]/65 backdrop-blur-[2px] border-y border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="Memberships"
            title="Transparent Tiers. Zero Hidden Fees."
            subtitle="Click any plan to compare or select your preferred tier—instant visual confirmation before you join."
            align="center"
          />

          {/* Live Selection Visual Feedback Banner */}
          {selectedPlan && (
            <motion.div
              key={selectedPlan.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto p-4 rounded-2xl bg-[#E5FF3B]/10 border border-[#E5FF3B]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-2.5 text-white">
                <Sparkles className="w-4 h-4 text-[#E5FF3B] shrink-0" />
                <span>
                  Selected Tier:{' '}
                  <strong className="text-[#E5FF3B]">{selectedPlan.name}</strong> ({selectedPlan.price} / {selectedPlan.duration})
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleJoinPlan(selectedPlan)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-xs hover:bg-[#d6f51b] transition-colors cursor-pointer shrink-0"
              >
                <span>Proceed to Join</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}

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

      {/* 6. CUSTOMER TESTIMONIALS */}
      <section className="py-20 sm:py-24 bg-[#0A0B0D]/45 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Member Proof"
            title="Real Athletes. Measurable Results."
            subtitle="What our Indiranagar community has built inside ForgeHouse over the past training blocks."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between p-7 rounded-3xl bg-[#13161B] border border-white/10 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="w-7 h-7 text-[#E5FF3B]" />
                    <span className="px-3 py-1 rounded-full bg-[#E5FF3B]/10 border border-[#E5FF3B]/30 font-mono text-[11px] text-[#E5FF3B]">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#E5E7EB] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-white/10">
                  <p className="font-display text-xl font-bold uppercase text-white">
                    {item.name}
                  </p>
                  <p className="text-xs font-mono text-[#9CA3AF] mt-0.5">{item.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT / MEMBERSHIP ENQUIRY SECTION */}
      <section className="py-20 sm:py-24 bg-[#0D0F13]/65 backdrop-blur-[2px] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#161A22] via-[#13161B] to-[#0E1014] border border-white/15 p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E5FF3B]">
                <span className="w-6 h-px bg-[#E5FF3B]" />
                <span>Start Your First Week</span>
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[0.95]">
                Book A Guided Club Tour & Trial Session
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                Drop your details and a senior coach will schedule your complimentary facility
                walkthrough, InBody scan, and 1-on-1 training assessment.
              </p>

              <div className="space-y-3 pt-2 text-sm text-[#D1D5DB]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E5FF3B] shrink-0" />
                  <span>{CLUB_INFO.shortAddress}</span>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-[#052E16] font-bold text-sm hover:bg-[#22c55e] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Concierge</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white font-semibold text-sm hover:bg-white/5 transition-colors"
                  >
                    <span>Full Contact & Map</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#0A0B0D] border border-[#E5FF3B]/40 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#E5FF3B] mx-auto" />
                  <h3 className="font-display text-3xl font-bold uppercase text-white">
                    Trial Request Received
                  </h3>
                  <p className="text-sm text-[#9CA3AF] max-w-md mx-auto">
                    Thanks, <span className="text-white font-semibold">{enquiry.name}</span>. Our
                    membership team will reach out shortly at{' '}
                    <span className="text-white">{enquiry.phone}</span> to confirm your slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEnquiry({
                        name: '',
                        phone: '',
                        email: '',
                        goal: 'Strength & Muscle Building',
                        plan: 'Half-Yearly Pro',
                      });
                    }}
                    className="px-5 py-2.5 rounded-full bg-white/10 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleQuickSubmit}
                  noValidate
                  className="p-6 sm:p-7 rounded-2xl bg-[#0A0B0D]/90 border border-white/10 space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-name" className="block text-xs font-mono text-[#9CA3AF] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="home-name"
                        type="text"
                        value={enquiry.name}
                        onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                        placeholder="Rohan Verma"
                        className="w-full px-4 py-3 rounded-xl bg-[#13161B] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#FF5A2C] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="home-phone" className="block text-xs font-mono text-[#9CA3AF] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="home-phone"
                        type="tel"
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                        placeholder="+91 98450 12345"
                        className="w-full px-4 py-3 rounded-xl bg-[#13161B] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#FF5A2C] mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-email" className="block text-xs font-mono text-[#9CA3AF] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="home-email"
                        type="email"
                        value={enquiry.email}
                        onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                        placeholder="rohan@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#13161B] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#FF5A2C] mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="home-goal" className="block text-xs font-mono text-[#9CA3AF] mb-1.5">
                        Primary Training Goal
                      </label>
                      <select
                        id="home-goal"
                        value={enquiry.goal}
                        onChange={(e) => setEnquiry({ ...enquiry, goal: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#13161B] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5FF3B]"
                      >
                        <option>Strength & Muscle Building</option>
                        <option>Weight Loss & Conditioning</option>
                        <option>1-on-1 Personal Training</option>
                        <option>Yoga & Mobility</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="home-plan" className="block text-xs font-mono text-[#9CA3AF] mb-1.5">
                      Membership Interest
                    </label>
                    <select
                      id="home-plan"
                      value={enquiry.plan}
                      onChange={(e) => setEnquiry({ ...enquiry, plan: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#13161B] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5FF3B]"
                    >
                      <option>Free Trial Session First</option>
                      {MEMBERSHIP_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.name}>
                          {plan.name} ({plan.price} / {plan.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm hover:bg-[#d6f51b] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request Free Trial Pass</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <ProgramModal program={activeProgram} onClose={() => setActiveProgram(null)} />
    </PageTransition>
  );
}
