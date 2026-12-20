import React, { useState } from 'react';
import { Code2, Palette, ShieldCheck, CheckCircle2, Send } from 'lucide-react';

const SERVICES = [
  {
    title: 'Software Engineer Services',
    icon: Code2,
    description:
      'Full-stack luxury e-commerce architecture, bespoke web applications, high-performance TypeScript & React systems, and scalable API integrations.',
  },
  {
    title: 'UI/UX Designer Services',
    icon: Palette,
    description:
      'Editorial digital art direction, design systems, luxury brand identity, interactive prototyping, and conversion-focused customer journeys.',
  },
  {
    title: 'UI/UX Auditor Services',
    icon: ShieldCheck,
    description:
      'Comprehensive usability heuristics, accessibility (WCAG) compliance, visual hierarchy reviews, and performance & responsiveness audits.',
  },
];

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Software Engineer Services',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#0B0B0C] text-[#FAF8F5] py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] mb-2">
            Client &amp; Digital Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal">
            Contact Us &amp; Services
          </h1>
          <p className="text-sm text-[#9A9AA3] mt-3 max-w-xl">
            Partner with our digital atelier for bespoke engineering, design,
            and UX auditing services, or reach out for private client inquiries.
          </p>
        </div>
      </section>

      {/* Services Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="bg-white border border-[#E6E0D6] p-8 hover:border-[#C5A059] transition-colors"
              >
                <Icon className="w-6 h-6 text-[#C5A059] mb-5 stroke-[1.5]" />
                <h2 className="font-serif text-2xl text-[#0B0B0C] mb-3">
                  {svc.title}
                </h2>
                <p className="text-sm text-[#6B6B73] leading-relaxed">
                  {svc.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto bg-white border border-[#E6E0D6] p-8 sm:p-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
            Direct Inquiry
          </p>
          <h2 className="font-serif text-3xl text-[#0B0B0C] mb-8">
            Send Us a Message
          </h2>

          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
              <h3 className="font-serif text-2xl text-[#0B0B0C]">
                Inquiry Received
              </h3>
              <p className="text-sm text-[#6B6B73] max-w-md mx-auto">
                Thank you, {formData.name}. Our concierge team will respond to
                your request regarding <strong>{formData.service}</strong>{' '}
                within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    service: 'Software Engineer Services',
                    subject: '',
                    message: '',
                  });
                }}
                className="mt-4 inline-block border border-[#0B0B0C] px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-[#0B0B0C] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Aarav Mehta"
                    className="w-full border border-[#E6E0D6] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@domain.com"
                    className="w-full border border-[#E6E0D6] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+1 (555) 019-2834"
                    className="w-full border border-[#E6E0D6] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] mb-2">
                    Service *
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full border border-[#E6E0D6] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="Software Engineer Services">
                      Software Engineer Services
                    </option>
                    <option value="UI/UX Designer Services">
                      UI/UX Designer Services
                    </option>
                    <option value="UI/UX Auditor Services">
                      UI/UX Auditor Services
                    </option>
                    <option value="Private Client Styling">
                      Private Client Styling
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="How may we assist you?"
                  className="w-full border border-[#E6E0D6] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Share your project details or inquiry..."
                  className="w-full border border-[#E6E0D6] px-4 py-3 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0B0B0C] hover:bg-[#C5A059] text-[#FAF8F5] py-4 text-xs uppercase tracking-[0.24em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
