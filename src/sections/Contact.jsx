import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import SlingButton from '../components/reactbits/SlingButton';
import { profile } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field for spam protection
};

const COLLABORATIONS = [
  {
    index: '01',
    title: 'Internships',
    description: 'Software engineering and development opportunities.',
  },
  {
    index: '02',
    title: 'Freelance',
    description: 'Web applications, automation and full-stack development.',
  },
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please write a message (at least 15 characters).';
  }
  return errors;
}

export default function Contact() {
  const formRef = useRef(null);
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently reject bots filling the hidden honeypot field
    if (values.website) {
      setStatus('success');
      setFeedback('Message received. Thank you for reaching out.');
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setFeedback(
        'Contact form delivery is not configured yet. Set EmailJS environment variables (see .env.example) or reach out via GitHub or LinkedIn.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: values.name.trim(),
            reply_to: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Email service returned an error.');
      }

      setStatus('success');
      setFeedback('Message sent successfully. I will get back to you soon.');
      setValues(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to send your message right now. Please try again or reach out on LinkedIn or GitHub.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="hairline-t bg-[#0A0A09]/65 backdrop-blur-[3px] py-20 md:py-28 lg:py-32 text-[#F3F1EB] scroll-mt-16"
    >
      <div className="editorial-container">
        <SectionHeading
          index="05"
          label="Contact"
          lines={['HAVE AN IDEA?', "LET'S BUILD IT."]}
          tone="dark"
        />

        <div className="mt-12 md:mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Intro, Collaboration Categories & Direct Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <p className="text-lg leading-relaxed text-[#F3F1EB]/75 max-w-[44ch]">
                Open to meaningful engineering opportunities, collaborations and
                projects that solve real problems.
              </p>

              <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
                {COLLABORATIONS.map((item) => (
                  <div key={item.index} className="py-6">
                    <span className="font-meta text-[0.64rem] text-[#C65D3A]">
                      {item.index} &mdash; {item.title}
                    </span>
                    <p className="mt-2 text-[0.98rem] text-[#F3F1EB]/85">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-meta text-[0.68rem] text-[#F3F1EB]/75 transition-colors hover:text-[#C65D3A]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-meta text-[0.68rem] text-[#F3F1EB]/75 transition-colors hover:text-[#C65D3A]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {profile.social.email && (
                <a
                  href={`mailto:${profile.social.email}`}
                  className="inline-flex items-center gap-1 font-meta text-[0.68rem] text-[#F3F1EB]/75 transition-colors hover:text-[#C65D3A]"
                >
                  {profile.social.email}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 border border-white/15 bg-white/[0.02] p-6 sm:p-8 md:p-10"
            >
              {/* Hidden honeypot for bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-meta text-[0.64rem] text-[#F3F1EB]/65"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[0.98rem] text-[#F3F1EB] placeholder:text-white/25 focus:border-[#C65D3A] focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-1.5 text-xs text-[#E58A6E]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-meta text-[0.64rem] text-[#F3F1EB]/65"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[0.98rem] text-[#F3F1EB] placeholder:text-white/25 focus:border-[#C65D3A] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 text-xs text-[#E58A6E]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-meta text-[0.64rem] text-[#F3F1EB]/65"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[0.98rem] text-[#F3F1EB] placeholder:text-white/25 focus:border-[#C65D3A] focus:outline-none"
                  placeholder="Internship opportunity / Project inquiry"
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 text-xs text-[#E58A6E]"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-meta text-[0.64rem] text-[#F3F1EB]/65"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="mt-2 w-full resize-y border-b border-white/25 bg-transparent py-2.5 text-[0.98rem] text-[#F3F1EB] placeholder:text-white/25 focus:border-[#C65D3A] focus:outline-none"
                  placeholder="Tell me about the role, idea, or project..."
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 text-xs text-[#E58A6E]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[#6E9E7A]/40 bg-[#6E9E7A]/10 p-4 text-sm text-[#D8EBDC]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#C65D3A]/50 bg-[#C65D3A]/10 p-4 text-sm text-[#F4CFC2]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="pt-4 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <SlingButton
                    onSend={() => formRef.current?.requestSubmit()}
                    disabled={status === 'submitting'}
                    padColor="#F3F1EB"
                    iconColor="#0E0E0D"
                    accentColor="#C65D3A"
                    wellColor="#22211E"
                    bandColor="#5E5A52"
                    size={54}
                    ariaLabel="Send message — tap or pull back and release"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-meta text-[0.68rem] text-[#F3F1EB]">
                      {status === 'submitting' ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                          Sending...
                        </span>
                      ) : (
                        'Pull & release to send'
                      )}
                    </span>
                    <span className="font-meta text-[0.58rem] text-[#9A968E]">
                      Sling Button &middot; Or tap
                    </span>
                  </div>
                </div>

                <span className="font-meta text-[0.6rem] text-[#F3F1EB]/45">
                  All fields required
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
