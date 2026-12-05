import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
  UserPlus,
  MessageSquare,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { CLUB_INFO, MEMBERSHIP_PLANS, FITNESS_PROGRAMS } from '../data/gymData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]{8,16}$/;

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'membership' || searchParams.get('plan')
    ? 'membership'
    : 'contact';

  const [activeTab, setActiveTab] = useState(initialTab);

  // Contact Enquiry State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Club Enquiry',
    message: '',
  });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSuccess, setContactSuccess] = useState(false);

  // Membership Enquiry State
  const [memberForm, setMemberForm] = useState({
    name: '',
    email: '',
    phone: '',
    plan: searchParams.get('plan') || 'Half-Yearly Pro',
    program: searchParams.get('program') || 'Strength Training',
    preferredTrainer: searchParams.get('trainer') || 'No Preference',
    startDate: '',
    notes: '',
  });
  const [memberErrors, setMemberErrors] = useState({});
  const [memberSuccess, setMemberSuccess] = useState(false);

  useEffect(() => {
    const planParam = searchParams.get('plan');
    const progParam = searchParams.get('program');
    const trainerParam = searchParams.get('trainer');

    if (planParam || progParam || trainerParam) {
      setActiveTab('membership');
      setMemberForm((prev) => ({
        ...prev,
        ...(planParam ? { plan: planParam } : {}),
        ...(progParam ? { program: progParam } : {}),
        ...(trainerParam ? { preferredTrainer: trainerParam } : {}),
      }));
    }
  }, [searchParams]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contactForm.name.trim() || contactForm.name.trim().length < 2) {
      errs.name = 'Please enter your full name (min 2 characters).';
    }
    if (!EMAIL_RE.test(contactForm.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!PHONE_RE.test(contactForm.phone.trim())) {
      errs.phone = 'Please enter a valid 8–15 digit phone number.';
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 10) {
      errs.message = 'Please enter a message of at least 10 characters.';
    }
    setContactErrors(errs);
    if (Object.keys(errs).length === 0) {
      setContactSuccess(true);
    }
  };

  const handleMemberSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!memberForm.name.trim() || memberForm.name.trim().length < 2) {
      errs.name = 'Please enter your full name (min 2 characters).';
    }
    if (!EMAIL_RE.test(memberForm.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!PHONE_RE.test(memberForm.phone.trim())) {
      errs.phone = 'Please enter a valid 8–15 digit phone or WhatsApp number.';
    }
    if (!memberForm.plan) {
      errs.plan = 'Please select a membership plan.';
    }
    setMemberErrors(errs);
    if (Object.keys(errs).length === 0) {
      setMemberSuccess(true);
    }
  };

  const whatsappUrl = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi ForgeHouse! I'm interested in the ${memberForm.plan} membership plan.`
  )}`;

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-[#0A0B0D]/45 backdrop-blur-[2px] bg-arch-grid border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#E5FF3B]">
            <span className="w-6 h-px bg-[#E5FF3B]" />
            <span>Contact & Membership Desk</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold uppercase text-white leading-[0.92]">
            Visit The Club Or Enquire Online
          </h1>
          <p className="text-base sm:text-xl text-[#9CA3AF] max-w-3xl leading-relaxed">
            Have a question about our facilities, want to lock in a membership tier, or book a free
            trial session? Reach out via our validated forms or message us directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-20 bg-[#0A0B0D]/55 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          {/* Left Column: Club Info + WhatsApp + Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#13161B] border border-white/10 space-y-6">
              <h2 className="font-display text-3xl font-extrabold uppercase text-white">
                Club Location & Direct Line
              </h2>

              <ul className="space-y-4 text-sm text-[#D1D5DB]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E5FF3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                      Address
                    </p>
                    <p className="mt-0.5 leading-relaxed text-white">{CLUB_INFO.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#E5FF3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                      Phone
                    </p>
                    <a
                      href={`tel:${CLUB_INFO.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 inline-block text-white hover:text-[#E5FF3B] transition-colors"
                    >
                      {CLUB_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#E5FF3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                      Email
                    </p>
                    <a
                      href={`mailto:${CLUB_INFO.email}`}
                      className="mt-0.5 inline-block text-white hover:text-[#E5FF3B] transition-colors"
                    >
                      {CLUB_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#E5FF3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                      Operating Hours
                    </p>
                    <p className="mt-0.5 text-white">{CLUB_INFO.hours.weekdays}</p>
                    <p className="text-[#9CA3AF]">{CLUB_INFO.hours.sunday}</p>
                  </div>
                </li>
              </ul>

              {/* Prominent WhatsApp Contact Button */}
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-[#25D366] text-[#052E16] font-bold text-sm hover:bg-[#22c55e] transition-colors shadow-[0_8px_24px_rgba(37,211,102,0.28)]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Message Us On WhatsApp ({CLUB_INFO.whatsappDisplay})</span>
                </a>
              </div>
            </div>

            {/* Google Maps Location Section */}
            <div className="rounded-3xl overflow-hidden bg-[#13161B] border border-white/10">
              <div className="p-4 sm:px-6 flex items-center justify-between border-b border-white/10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#E5FF3B]">
                    Google Maps
                  </p>
                  <p className="text-sm font-semibold text-white">Indiranagar Flagship</p>
                </div>
                <a
                  href="https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D1D5DB] hover:text-[#E5FF3B]"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full bg-[#0A0B0D]">
                <iframe
                  title="ForgeHouse Athletic Club Location on Google Maps"
                  src={CLUB_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Dual Forms (Contact Enquiry & Membership Enquiry) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#13161B] border border-white/10 p-6 sm:p-8 space-y-6">
              {/* Switcher Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#0A0B0D] border border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === 'contact'
                      ? 'bg-[#E5FF3B] text-[#0A0B0D]'
                      : 'text-[#D1D5DB] hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Contact Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('membership')}
                  className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === 'membership'
                      ? 'bg-[#E5FF3B] text-[#0A0B0D]'
                      : 'text-[#D1D5DB] hover:text-white'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Membership Enquiry</span>
                </button>
              </div>

              {/* FORM 1: CONTACT ENQUIRY */}
              {activeTab === 'contact' && (
                <div>
                  {contactSuccess ? (
                    <div className="py-12 px-6 text-center space-y-4 rounded-2xl bg-[#0A0B0D] border border-[#E5FF3B]/40">
                      <CheckCircle2 className="w-14 h-14 text-[#E5FF3B] mx-auto" />
                      <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                        Message Delivered
                      </h3>
                      <p className="text-sm text-[#9CA3AF] max-w-md mx-auto">
                        Thank you, <strong className="text-white">{contactForm.name}</strong>. Our
                        front-desk concierge has logged your enquiry and will respond to{' '}
                        <strong className="text-white">{contactForm.email}</strong> within 2 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSuccess(false);
                          setContactForm({
                            name: '',
                            email: '',
                            phone: '',
                            subject: 'General Club Enquiry',
                            message: '',
                          });
                        }}
                        className="px-6 py-2.5 rounded-full bg-white/10 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                      <div className="space-y-1">
                        <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                          General Contact Enquiry
                        </h3>
                        <p className="text-sm text-[#9CA3AF]">
                          Questions on club timings, corporate wellness, day passes, or facilities.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={contactForm.name}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, name: e.target.value })
                            }
                            aria-invalid={Boolean(contactErrors.name)}
                            placeholder="Aarav Sharma"
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                          />
                          {contactErrors.name && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{contactErrors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={contactForm.phone}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, phone: e.target.value })
                            }
                            aria-invalid={Boolean(contactErrors.phone)}
                            placeholder="+91 98450 88210"
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                          />
                          {contactErrors.phone && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{contactErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={contactForm.email}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, email: e.target.value })
                            }
                            aria-invalid={Boolean(contactErrors.email)}
                            placeholder="aarav@example.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                          />
                          {contactErrors.email && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{contactErrors.email}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Topic
                          </label>
                          <select
                            id="contact-subject"
                            value={contactForm.subject}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, subject: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5FF3B]"
                          >
                            <option>General Club Enquiry</option>
                            <option>Schedule A Facility Tour</option>
                            <option>Corporate & Team Memberships</option>
                            <option>Day Pass & Visiting Athlete</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                        >
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={contactForm.message}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, message: e.target.value })
                          }
                          aria-invalid={Boolean(contactErrors.message)}
                          placeholder="Tell us what you are looking for or when you would like to visit..."
                          className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                        />
                        {contactErrors.message && (
                          <p className="text-xs text-[#FF5A2C] mt-1">{contactErrors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm hover:bg-[#d6f51b] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Contact Enquiry</span>
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* FORM 2: MEMBERSHIP ENQUIRY */}
              {activeTab === 'membership' && (
                <div>
                  {memberSuccess ? (
                    <div className="py-12 px-6 text-center space-y-4 rounded-2xl bg-[#0A0B0D] border border-[#E5FF3B]/40">
                      <CheckCircle2 className="w-14 h-14 text-[#E5FF3B] mx-auto" />
                      <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                        Membership Enquiry Confirmed
                      </h3>
                      <p className="text-sm text-[#9CA3AF] max-w-md mx-auto">
                        Welcome to ForgeHouse, <strong className="text-white">{memberForm.name}</strong>!
                        We have reserved your onboarding slot for{' '}
                        <strong className="text-[#E5FF3B]">{memberForm.plan}</strong> ({memberForm.program})
                        and will call you on <strong className="text-white">{memberForm.phone}</strong>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setMemberSuccess(false);
                          setMemberForm((prev) => ({
                            ...prev,
                            name: '',
                            email: '',
                            phone: '',
                            startDate: '',
                            notes: '',
                          }));
                        }}
                        className="px-6 py-2.5 rounded-full bg-white/10 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
                      >
                        Submit Another Membership Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleMemberSubmit} noValidate className="space-y-5">
                      <div className="space-y-1">
                        <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                          Membership Enrollment Enquiry
                        </h3>
                        <p className="text-sm text-[#9CA3AF]">
                          Lock in your preferred tier, training focus, and complimentary onboarding assessment.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="member-name"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="member-name"
                            type="text"
                            value={memberForm.name}
                            onChange={(e) =>
                              setMemberForm({ ...memberForm, name: e.target.value })
                            }
                            aria-invalid={Boolean(memberErrors.name)}
                            placeholder="Diya Menon"
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                          />
                          {memberErrors.name && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{memberErrors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="member-phone"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Phone / WhatsApp *
                          </label>
                          <input
                            id="member-phone"
                            type="tel"
                            value={memberForm.phone}
                            onChange={(e) =>
                              setMemberForm({ ...memberForm, phone: e.target.value })
                            }
                            aria-invalid={Boolean(memberErrors.phone)}
                            placeholder="+91 98450 88210"
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                          />
                          {memberErrors.phone && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{memberErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="member-email"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="member-email"
                            type="email"
                            value={memberForm.email}
                            onChange={(e) =>
                              setMemberForm({ ...memberForm, email: e.target.value })
                            }
                            aria-invalid={Boolean(memberErrors.email)}
                            placeholder="diya@example.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                          />
                          {memberErrors.email && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{memberErrors.email}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="member-plan"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Membership Plan *
                          </label>
                          <select
                            id="member-plan"
                            value={memberForm.plan}
                            onChange={(e) =>
                              setMemberForm({ ...memberForm, plan: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-[#E5FF3B]/40 text-sm text-white focus:outline-none focus:border-[#E5FF3B]"
                          >
                            {MEMBERSHIP_PLANS.map((plan) => (
                              <option key={plan.id} value={plan.name}>
                                {plan.name} ({plan.price} / {plan.duration})
                              </option>
                            ))}
                          </select>
                          {memberErrors.plan && (
                            <p className="text-xs text-[#FF5A2C] mt-1">{memberErrors.plan}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="member-program"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Primary Program Interest
                          </label>
                          <select
                            id="member-program"
                            value={memberForm.program}
                            onChange={(e) =>
                              setMemberForm({ ...memberForm, program: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5FF3B]"
                          >
                            {FITNESS_PROGRAMS.map((p) => (
                              <option key={p.id} value={p.title}>
                                {p.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="member-date"
                            className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                          >
                            Preferred Start Date
                          </label>
                          <input
                            id="member-date"
                            type="date"
                            value={memberForm.startDate}
                            onChange={(e) =>
                              setMemberForm({ ...memberForm, startDate: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E5FF3B]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="member-notes"
                          className="block text-xs font-mono text-[#9CA3AF] mb-1.5"
                        >
                          Fitness Background / Notes (Optional)
                        </label>
                        <textarea
                          id="member-notes"
                          rows={3}
                          value={memberForm.notes}
                          onChange={(e) =>
                            setMemberForm({ ...memberForm, notes: e.target.value })
                          }
                          placeholder={`Coach preference: ${memberForm.preferredTrainer}. Any injuries, goals, or preferred time slots...`}
                          className="w-full px-4 py-3 rounded-xl bg-[#0A0B0D] border border-white/15 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#E5FF3B]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#E5FF3B] text-[#0A0B0D] font-bold text-sm hover:bg-[#d6f51b] transition-colors cursor-pointer"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Reserve Membership & Book Assessment</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
