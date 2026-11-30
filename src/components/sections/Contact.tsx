import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/common/Button';
import { SectionHeading } from '@/components/common/SectionHeading';
import { profileData } from '@/data/profile';
import { submitContactMessage } from '@/services/contactService';

const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  subject: z.string().trim().min(3, 'Please enter a subject (at least 3 characters).').max(160),
  message: z
    .string()
    .trim()
    .min(10, 'Please share at least 10 characters in your message.')
    .max(4000),
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function Contact() {
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'success' | 'error';
    feedback: string;
  }>({ status: 'idle', feedback: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: 'idle', feedback: '' });
    try {
      const result = await submitContactMessage(values);
      setSubmitState({ status: 'success', feedback: result.message });
      reset();
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : 'Unable to send message right now. Please email fathimaptsh@gmail.com directly.';
      setSubmitState({ status: 'error', feedback: msg });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Get In Touch"
          title="Let’s Build Dependable Software Together"
          description="Open to Full-Stack Developer and Software Engineer opportunities with product-focused and multinational engineering teams."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Verified Public Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="surface-card p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Direct Contact Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Reach out regarding software engineering openings, interview scheduling, or
                full-stack product collaboration.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${profileData.socials.email}`}
                  className="surface-subtle flex items-center gap-3.5 p-3.5 transition-colors hover:border-violet-400/60 dark:hover:border-cyan-400/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {profileData.socials.email}
                    </p>
                  </div>
                </a>

                <div className="surface-subtle flex items-center gap-3.5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {profileData.location}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-subtle flex items-center justify-center gap-2 p-3 text-sm font-semibold text-slate-800 transition-colors hover:border-violet-400/60 dark:text-slate-200 dark:hover:border-cyan-400/60"
                  >
                    <Linkedin
                      className="h-4 w-4 text-violet-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    LinkedIn
                  </a>
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-subtle flex items-center justify-center gap-2 p-3 text-sm font-semibold text-slate-800 transition-colors hover:border-violet-400/60 dark:text-slate-200 dark:hover:border-cyan-400/60"
                  >
                    <Github
                      className="h-4 w-4 text-violet-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="surface-card p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-cyan-400"
                    {...register('name')}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-cyan-400"
                    {...register('email')}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Software Engineer Opportunity / Project Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-cyan-400"
                  {...register('subject')}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share details about the role, team, or project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-cyan-400"
                  {...register('message')}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-800 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitState.feedback}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-800 dark:text-rose-200"
                >
                  {submitState.feedback}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Validated client &amp; server-side via Zod.
                </p>
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
