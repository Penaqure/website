'use client';

import { useState, type FormEvent } from 'react';
import { contact, services } from '@/lib/data';

/**
 * Contact form. With no backend, "Send" opens the visitor's email app with the
 * message filled in, addressed to info@penaqure.com. To receive submissions
 * directly instead, point `onSubmit` at a form service (Formspree, Resend, etc.).
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '');
    const subject = `New project enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${f.get('email')}`,
      `Phone: ${f.get('phone') || '-'}`,
      `Company: ${f.get('company') || '-'}`,
      `Service: ${f.get('service')}`,
      `Budget: ${f.get('budget') || '-'}`,
      '',
      String(f.get('message') || ''),
    ].join('\n');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form glass" onSubmit={onSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Your name *</span>
          <input name="name" required autoComplete="name" placeholder="Jane Doe" />
        </label>
        <label className="field">
          <span>Email *</span>
          <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+971 …" />
        </label>
        <label className="field">
          <span>Company</span>
          <input name="company" autoComplete="organization" placeholder="Company name" />
        </label>
        <label className="field">
          <span>Service *</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="field">
          <span>Budget</span>
          <select name="budget" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under $2,000</option>
            <option>$2,000 – $5,000</option>
            <option>$5,000 – $15,000</option>
            <option>$15,000+</option>
          </select>
        </label>
        <label className="field field-full">
          <span>Tell us about your project *</span>
          <textarea name="message" required rows={5} placeholder="What do you want to build, and by when?" />
        </label>
      </div>
      <div className="form-foot">
        <button type="submit" className="btn btn-light btn-lg">
          Send message
        </button>
        <span className="body" role="status" style={{ margin: 0 }}>
          {sent ? 'Your email app should open with the message ready to send.' : 'We reply within one working day.'}
        </span>
      </div>
    </form>
  );
}
