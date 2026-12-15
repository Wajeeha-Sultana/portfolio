import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 10l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ContactForm() {
  const [name,   setName]   = useState('')
  const [email,  setEmail]  = useState('')
  const [body,   setBody]   = useState('')
  const [state,  setState]  = useState<FormState>('idle')
  const [errMsg, setErrMsg] = useState('')
  const reducedMotion = useReducedMotion()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (state === 'submitting') return
    setState('submitting')
    setErrMsg('')

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
      if (!accessKey) throw new Error('missing key')

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New message from your portfolio',
          name,
          email,
          message: body,
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error('send failed')
      setState('success')
    } catch (err) {
      setErrMsg('Could not send right now. Please email wajeehasultana937@gmail.com directly.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <motion.div
        initial={reducedMotion ? {} : { opacity: 0, scale: 0.97 }}
        animate={reducedMotion ? {} : { opacity: 1, scale: 1 }}
        className="flex flex-col items-start gap-3 py-8"
      >
        <div className="dark:text-signal text-signal-dark">
          <CheckIcon />
        </div>
        <p className="font-display text-h3 dark:text-peak text-text-dark font-500">
          Message received.
        </p>
        <p className="font-body text-small dark:text-white/50 text-text-dark/55 max-w-xs">
          Thanks for reaching out. I'll get back to you within a couple of days.
        </p>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
      aria-label="Contact form"
      noValidate
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="font-mono text-xs dark:text-white/40 text-text-dark/50 tracking-wide">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            className="form-input"
            autoComplete="name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="font-mono text-xs dark:text-white/40 text-text-dark/50 tracking-wide">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="form-input"
            autoComplete="email"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="font-mono text-xs dark:text-white/40 text-text-dark/50 tracking-wide">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={body}
          onChange={e => setBody(e.target.value)}
          placeholder="Research collaboration, job opportunity, or just hello."
          className="form-input resize-none"
        />
      </div>

      <AnimatePresence>
        {state === 'error' && errMsg && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-mono text-xs text-red-400"
            role="alert"
          >
            {errMsg}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        id="contact-submit"
        type="submit"
        disabled={state === 'submitting'}
        className="btn-primary self-start disabled:opacity-50 disabled:cursor-not-allowed"
        aria-busy={state === 'submitting'}
      >
        {state === 'submitting' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
