import { useState } from 'react'
import { motion } from 'framer-motion'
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

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }
  if (!values.message.trim()) {
    errors.message = 'Please enter your message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters long.'
  }
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (touched[name]) {
      setErrors(validate({ ...values, [name]: value }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate(values)
    setErrors(newErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    setSuccess(false)
    setErrorMessage('')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setLoading(false)
      setErrorMessage(
        'EmailJS environment variables are not set yet. Please configure VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file.'
      )
      return
    }

    try {
      const templateParams = {
        from_name: values.name,
        from_email: values.email,
        subject: values.subject,
        message: values.message,
        to_email: 'praveenmp315@gmail.com',
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey)

      setSuccess(true)
      setValues(initialState)
      setTouched({})
    } catch (err) {
      console.error('EmailJS Error:', err)
      setErrorMessage(
        err?.text || 'Failed to send message. Please check your EmailJS service configuration or try again later.'
      )
    } finally {
      setLoading(false)
    }
  }

  const contactLinks = [
    { icon: HiOutlineEnvelope, label: profile.email, href: `mailto:${profile.email}` },
    { icon: FaLinkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: FaGithub, label: 'GitHub', href: profile.github },
    { icon: HiOutlineMapPin, label: profile.location, href: null },
  ]

  return (
    <section id="contact" className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Get in touch with me.</h2>
          <p className="mt-2 text-ink-400 text-xs sm:text-sm max-w-xl">
            Whether you have a job opportunity, a project proposal, or just want to connect, feel free to send me a message!
          </p>
        </motion.div>

        <div className="mt-6 sm:mt-8 grid lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-3 sm:space-y-4"
          >
            <p className="text-ink-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
              I am open to full-time developer roles, junior positions, and freelance projects. Direct messages will be sent to <span className="text-ink-200 font-mono text-[11px] sm:text-xs bg-white/[0.05] px-2 py-0.5 rounded break-all">praveenmp315@gmail.com</span>.
            </p>

            {contactLinks.map(({ icon: Icon, label, href }) => {
              const content = (
                <div className="card !p-3.5 sm:!p-4 flex items-center gap-3 sm:gap-3.5 hover:shadow-glow-blue transition-all">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/[0.05] flex items-center justify-center shrink-0 border border-white/[0.08]">
                    <Icon className="text-accent-cyan text-base sm:text-lg shrink-0" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-ink-200 truncate">{label}</span>
                </div>
              )
              return href ? (
                <a key={label} href={href} target={href.startsWith('mailto:') ? '_self' : '_blank'} rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}
          </motion.div>

          {/* Form Column */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-3 card !p-5 sm:!p-8 space-y-4 sm:space-y-5 border-white/[0.08]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Name input */}
              <div>
                <label htmlFor="name" className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-ink-400 block mb-1">
                  Your Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Praveen"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm
                    text-ink-100 placeholder:text-ink-700 focus:outline-none focus:border-accent-purple/70
                    focus:ring-1 focus:ring-accent-purple/40 transition-colors"
                />
                {touched.name && errors.name && (
                  <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email input */}
              <div>
                <label htmlFor="email" className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-ink-400 block mb-1">
                  Your Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="your.email@example.com"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm
                    text-ink-100 placeholder:text-ink-700 focus:outline-none focus:border-accent-purple/70
                    focus:ring-1 focus:ring-accent-purple/40 transition-colors"
                />
                {touched.email && errors.email && (
                  <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Subject input */}
            <div>
              <label htmlFor="subject" className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-ink-400 block mb-1">
                Subject *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Job Opportunity / Project Inquiry"
                className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm
                  text-ink-100 placeholder:text-ink-700 focus:outline-none focus:border-accent-purple/70
                  focus:ring-1 focus:ring-accent-purple/40 transition-colors"
              />
              {touched.subject && errors.subject && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            {/* Message input */}
            <div>
              <label htmlFor="message" className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-ink-400 block mb-1">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Hi Praveen, I would like to discuss..."
                className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm
                  text-ink-100 placeholder:text-ink-700 focus:outline-none focus:border-accent-purple/70
                  focus:ring-1 focus:ring-accent-purple/40 transition-colors resize-none"
              />
              {touched.message && errors.message && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full sm:w-auto justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <HiOutlineArrowPath className="animate-spin text-base sm:text-lg shrink-0" />
                  Sending Message...
                </>
              ) : (
                'Send Message'
              )}
            </button>

            {/* Feedback messages */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 sm:p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <HiOutlineCheckCircle className="text-lg sm:text-xl shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Message sent successfully!</p>
                  <p className="text-[11px] sm:text-xs text-emerald-300/80 mt-0.5">
                    Thank you for reaching out. Your message has been delivered to praveenmp315@gmail.com.
                  </p>
                </div>
              </motion.div>
            )}

            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 sm:p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <HiOutlineExclamationTriangle className="text-lg sm:text-xl shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Delivery Notice</p>
                  <p className="text-[11px] sm:text-xs text-red-300/80 mt-0.5 leading-relaxed">{errorMessage}</p>
                </div>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
