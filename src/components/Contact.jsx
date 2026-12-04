import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlineArrowPath,
} from 'react-icons/hi2'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/portfolioData'

const initialState = { name: '', email: '', subject: '', message: '' }

export function validateContactForm(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name should be at least 2 characters long.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.'
  } else if (subject.length < 3) {
    errors.subject = 'Subject should be at least 3 characters long.'
  }

  if (!message) {
    errors.message = 'Please enter your message.'
  } else if (message.length < 10) {
    errors.message = 'Message should be at least 10 characters long.'
  }

  return errors
}

const inputClasses =
  'w-full rounded-xl bg-base-900/90 border border-white/[0.1] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-ink-100 placeholder:text-ink-500 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/40 transition-colors disabled:opacity-60 disabled:cursor-not-allowed'

export default function Contact() {
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const submittingRef = useRef(false)
  const formRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    if (errorMessage) setErrorMessage('')
    if (success) setSuccess(false)
    if (touched[name]) {
      setErrors(validateContactForm(nextValues))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validateContactForm(values))
  }

  const submitForm = async () => {
    if (submittingRef.current || loading) return

    const newErrors = validateContactForm(values)
    setErrors(newErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(newErrors).length > 0) {
      const firstInvalidField = ['name', 'email', 'subject', 'message'].find((field) => newErrors[field])
      if (firstInvalidField && formRef.current) {
        formRef.current.querySelector(`[name="${firstInvalidField}"]`)?.focus()
      }
      return
    }

    submittingRef.current = true
    setLoading(true)
    setSuccess(false)
    setErrorMessage('')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

    if (!serviceId || !templateId || !publicKey) {
      submittingRef.current = false
      setLoading(false)
      setErrorMessage(
        `The contact form is temporarily unavailable. Please reach out directly at ${profile.email}.`
      )
      return
    }

    try {
      const templateParams = {
        from_name: values.name.trim(),
        from_email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        to_email: profile.email,
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey)

      setSuccess(true)
      setValues(initialState)
      setErrors({})
      setTouched({})
    } catch (err) {
      console.error('Contact form delivery failed:', err?.status || 'REQUEST_FAILED')
      setErrorMessage(
        `We couldn't send your message right now. Your details are still saved below—please try again or email ${profile.email} directly.`
      )
    } finally {
      submittingRef.current = false
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submitForm()
  }

  const contactLinks = [
    { icon: HiOutlineEnvelope, label: profile.email, href: `mailto:${profile.email}` },
    { icon: FaLinkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: FaGithub, label: 'GitHub', href: profile.github },
    { icon: HiOutlineMapPin, label: profile.location, href: null },
  ]

  return (
    <section id="contact" className="section-block">
      <div className="container-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Get in touch.</h2>
          <p className="section-subtitle">
            Whether you have a job opportunity, a project proposal, or just want to connect, feel free to send me a message.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid lg:grid-cols-12 gap-6 sm:gap-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
            className="lg:col-span-5 min-w-0 space-y-3.5"
          >
            <p className="text-ink-400 text-xs sm:text-sm leading-relaxed mb-4">
              I am open to full-time developer roles, junior positions, and freelance projects. Direct messages will be sent to{' '}
              <span className="text-ink-200 font-mono text-xs bg-base-800 border border-white/[0.08] px-2 py-0.5 rounded break-all">
                {profile.email}
              </span>
              .
            </p>

            {contactLinks.map(({ icon: Icon, label, href }) => {
              const content = (
                <div className="card !p-4 flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center shrink-0">
                    <Icon className="text-accent-cyan text-base shrink-0" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-ink-200 truncate min-w-0">{label}</span>
                </div>
              )
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noreferrer"
                  className="block rounded-2xl focus-ring"
                >
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}
          </motion.div>

          <motion.form
            ref={formRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : 0.05 }}
            onSubmit={handleSubmit}
            noValidate
            aria-busy={loading}
            className="lg:col-span-7 min-w-0 card !p-5 sm:!p-8 space-y-4 sm:space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label htmlFor="contact-name" className="text-[11px] font-mono uppercase tracking-wider text-ink-400 block mb-1.5">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={loading}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                  placeholder="Praveen"
                  className={inputClasses}
                />
                {touched.name && errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="text-[11px] font-mono uppercase tracking-wider text-ink-400 block mb-1.5">
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={loading}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                  placeholder="your.email@example.com"
                  className={inputClasses}
                />
                {touched.email && errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="text-[11px] font-mono uppercase tracking-wider text-ink-400 block mb-1.5">
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                disabled={loading}
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(touched.subject && errors.subject)}
                aria-describedby={touched.subject && errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Job Opportunity / Project Inquiry"
                className={inputClasses}
              />
              {touched.subject && errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="text-[11px] font-mono uppercase tracking-wider text-ink-400 block mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={loading}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
                placeholder="Hi Praveen, I would like to discuss..."
                className={`${inputClasses} resize-none`}
              />
              {touched.message && errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <HiOutlineArrowPath className="animate-spin text-base shrink-0" />
                  Sending Message...
                </>
              ) : (
                'Send Message'
              )}
            </button>

            {success && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <HiOutlineCheckCircle className="text-lg shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Message sent successfully!</p>
                  <p className="text-xs text-emerald-300/80 mt-0.5">
                    Thank you for reaching out. Your message has been delivered to {profile.email}.
                  </p>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                aria-live="assertive"
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-300 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <HiOutlineExclamationTriangle className="text-lg shrink-0 mt-0.5" />
                <div className="space-y-2.5">
                  <div>
                    <p className="font-semibold">Unable to send message</p>
                    <p className="text-xs text-red-300/85 mt-0.5 leading-relaxed">{errorMessage}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={submitForm}
                      disabled={loading}
                      className="btn-secondary !py-1.5 !px-3 !text-xs border-red-400/30 hover:border-red-300/60"
                    >
                      <HiOutlineArrowPath className="text-xs shrink-0" />
                      Retry Sending
                    </button>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-xs font-medium text-ink-200 hover:text-accent-cyan underline underline-offset-4 rounded px-1 py-0.5 focus-ring"
                    >
                      Email directly
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
