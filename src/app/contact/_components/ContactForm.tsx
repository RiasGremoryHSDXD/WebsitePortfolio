'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { personal } from '@/content/personal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    setStatus('submitting');
    const subject = encodeURIComponent(`Portfolio Contact: ${data.name}`);
    const body = encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`);
    window.location.assign(`mailto:${personal.email}?subject=${subject}&body=${body}`);
    setTimeout(() => setStatus('sent'), 1500);
  };

  const inputClass = (hasError: boolean) =>
    `w-full bg-background/80 border ${
      hasError ? 'border-red-500' : 'border-border'
    } rounded-xl p-3 font-sans text-foreground text-sm placeholder-slate-500 focus:outline-none focus:border-primary transition-colors`;

  return (
    <SpotlightCard className="rounded-2xl p-6 sm:p-8">
      <h2 className="font-display font-bold text-xl text-foreground mb-6">Send a message</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-xs text-foreground-muted mb-2 uppercase tracking-widest"
          >
            Name
          </label>
          <input
            {...register('name')}
            id="name"
            type="text"
            suppressHydrationWarning
            className={inputClass(!!errors.name)}
            placeholder="Your name"
          />
          {errors.name && <p className="text-red-400 text-xs mt-1 font-mono">{errors.name.message}</p>}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block font-mono text-xs text-foreground-muted mb-2 uppercase tracking-widest"
          >
            Email
          </label>
          <input
            {...register('email')}
            id="email"
            type="email"
            suppressHydrationWarning
            className={inputClass(!!errors.email)}
            placeholder="your@email.com"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1 font-mono">{errors.email.message}</p>}
        </div>
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-2 gap-2">
            <label
              htmlFor="message"
              className="block font-mono text-xs text-foreground-muted uppercase tracking-widest"
            >
              Message
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() =>
                  setValue(
                    'message',
                    'Hi James, I wanted to reach out regarding a potential freelance project.',
                    { shouldValidate: true }
                  )
                }
                className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-surface-2 text-foreground-muted hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                Project Inquiry
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() =>
                  setValue(
                    'message',
                    'Hi James, are you currently available for an internship opportunity at our company?',
                    { shouldValidate: true }
                  )
                }
                className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-surface-2 text-foreground-muted hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                Internship
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() =>
                  setValue('message', 'Hey James, I just wanted to say I love your portfolio!', {
                    shouldValidate: true,
                  })
                }
                className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-surface-2 text-foreground-muted hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                Say Hi
              </button>
            </div>
          </div>
          <textarea
            {...register('message')}
            id="message"
            rows={5}
            suppressHydrationWarning
            className={`${inputClass(!!errors.message)} resize-none`}
            placeholder="Tell me about your project..."
          />
          {errors.message && <p className="text-red-400 text-xs mt-1 font-mono">{errors.message.message}</p>}
        </div>
        <button
          type="submit"
          suppressHydrationWarning
          disabled={status !== 'idle'}
          className={`btn-primary w-full justify-center py-3 text-base ${
            status !== 'idle' ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {status === 'idle' && 'Send Message →'}
          {status === 'submitting' && 'Opening email client...'}
          {status === 'sent' && '✓ Email client opened!'}
        </button>
        <p className="text-center text-xs text-foreground-muted font-mono">
          This will open your email client with the message pre-filled.
        </p>
      </form>
    </SpotlightCard>
  );
}
