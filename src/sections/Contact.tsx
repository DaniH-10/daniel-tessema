'use client';

import { useState, type FormEvent } from 'react';
import { githubProfileUrl, linkedInProfileSearch } from '../data/portfolio';
import { Icon } from '../components/Icon';

interface FormFeedback {
  message: string;
  error: boolean;
}

export function Contact() {
  const [feedback, setFeedback] = useState<FormFeedback>({ message: '', error: false });
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();
    if (!endpoint) {
      setFeedback({
        message:
          'The message form is not connected yet. Please email boyd22140@gmail.com directly.',
        error: true,
      });
      return;
    }

    setIsSending(true);
    setFeedback({ message: 'Sending your message…', error: false });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!response.ok) {
        throw new Error(`The message service responded with status ${response.status}.`);
      }

      form.reset();
      setFeedback({ message: 'Thanks — your message has been sent.', error: false });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setFeedback({
        message:
          'Your message could not be sent. Please try again or email boyd22140@gmail.com.',
        error: true,
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="contact-section section-block" id="contact">
      <div className="contact-layout section-shell">
        <div className="contact-copy">
          <p className="section-kicker">Let&apos;s talk</p>
          <h2>Contact Me</h2>
          <p className="contact-intro">
            I&apos;m open to internships, freelance projects, collaborations,
            and opportunities to create meaningful digital experiences.
          </p>
          <div className="contact-details">
            <a href="mailto:boyd22140@gmail.com">
              <Icon name="mail" />
              <span>boyd22140@gmail.com</span>
            </a>
            <a
              href="https://maps.google.com/?q=Jimma,Ethiopia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="map" />
              <span>Jimma, Ethiopia</span>
            </a>
            <a href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="github" />
              <span>GitHub</span>
            </a>
            <a
              href={linkedInProfileSearch}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="linkedin-mark">in</span>
              <span>LinkedIn</span>
            </a>
          </div>
          <p className="availability">
            <span className="status-dot" />
            Open for freelance and internship opportunities.
          </p>
        </div>
        <div className="contact-card">
          <h3>Send a message</h3>
          <p className="form-note">
            Send an email directly, or configure a form endpoint to receive
            messages here.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="fullname">
                Full Name
                <input
                  id="fullname"
                  name="fullname"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  minLength={2}
                />
              </label>
              <label htmlFor="email">
                Email Address
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>
            <label htmlFor="subject">
              Subject
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                required
                minLength={3}
              />
            </label>
            <label htmlFor="message">
              Message
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                minLength={10}
              />
            </label>
            <button
              className="button button-primary submit-button"
              type="submit"
              disabled={isSending}
            >
              {isSending ? 'Sending…' : 'Send Message'} <Icon name="send" />
            </button>
            <p
              className={`form-feedback${feedback.error ? ' error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {feedback.message}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
