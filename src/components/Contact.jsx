import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

const CONTACT_ITEMS = [
  {
    label: 'Email',
    icon: 'bi bi-envelope',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    copyable: true,
  },
  {
    label: 'Phone',
    icon: 'bi bi-telephone',
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`,
  },
  {
    label: 'Location',
    icon: 'bi bi-geo-alt',
    value: PROFILE.location,
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmed = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      subject: formState.subject.trim(),
      message: formState.message.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.subject || !trimmed.message) {
      setStatus({
        type: 'error',
        text: 'Please fill out all fields before sending.',
      });
      return;
    }

    setSubmitting(true);

    const formData = new FormData();
    Object.entries(trimmed).forEach(([key, val]) => formData.append(key, val));

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
      });
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been saved successfully.',
      });
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Failed to send. Please check your connection and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact">
      <div className="container-fluid p-0">
        <h2 className="section-title line-mask">
          <span>Get in Touch</span>
        </h2>
        <p className="text-muted mb-4 reveal">
          Have an opportunity, questions about my work, or want to collaborate? Send me a message!
        </p>

        <div className="row g-4">
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-3">
              {CONTACT_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="card-warm p-4 d-flex align-items-center justify-content-between flex-row gap-3"
                >
                  <div className="d-flex align-items-center gap-3 min-w-0">
                    <div className="contact-icon-box">
                      <i className={item.icon} />
                    </div>
                    <div className="min-w-0">
                      <h6 className="fw-bold mb-1">{item.label}</h6>
                      {item.href ? (
                        <a href={item.href} className="contact-inline-link small d-block text-truncate">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted small mb-0">{item.value}</p>
                      )}
                    </div>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      className={`copy-chip-btn flex-shrink-0${copied ? ' copied' : ''}`}
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      <i className={`bi ${copied ? 'bi-check2' : 'bi-copy'}`} />
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card-warm p-4 p-md-5">
              {status && (
                <div
                  id="formAlert"
                  className={`alert ${status.type === 'success' ? 'alert-warm' : 'alert-danger'} mb-4`}
                  role="alert"
                >
                  <i
                    className={`bi ${
                      status.type === 'success'
                        ? 'bi-check-circle-fill'
                        : 'bi-exclamation-triangle-fill'
                    } me-2`}
                  />
                  <span>{status.text}</span>
                </div>
              )}

              <form id="contactForm" onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="senderName" className="form-label small fw-semibold text-muted">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="senderName"
                      className="form-control form-control-warm"
                      placeholder="Jane Doe"
                      value={formState.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="senderEmail" className="form-label small fw-semibold text-muted">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="senderEmail"
                      className="form-control form-control-warm"
                      placeholder="jane@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="subject" className="form-label small fw-semibold text-muted">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      className="form-control form-control-warm"
                      placeholder="Job Opportunity / Project Inquiry"
                      value={formState.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="message" className="form-label small fw-semibold text-muted">
                      Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="form-control form-control-warm"
                      placeholder="Tell me about your role or project scope..."
                      value={formState.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      id="submitBtn"
                      disabled={submitting}
                      className="btn btn-terracotta px-4 py-2 d-inline-flex align-items-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <span>Saving...</span>
                          <div className="spinner-border spinner-border-sm text-light ms-1" role="status" />
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <i className="bi bi-send-fill" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
