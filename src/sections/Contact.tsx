import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { isPlaceholder, site, socials } from '../config/site'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Fill } from '../components/ui/Fill'
import { SocialIcon } from '../components/ui/SocialIcon'
import { buttonClass } from '../components/ui/button'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputClass =
  'mt-1.5 w-full rounded-frame border border-line bg-bg px-3 py-2.5 text-ink placeholder:text-faint transition-colors focus:border-trace focus:outline-none'

export function Contact() {
  const email = socials.find((s) => s.id === 'email')
  const emailAddress = email && !isPlaceholder(email.url) ? email.url.replace(/^mailto:/, '') : null
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    if (!emailAddress) return
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${emailAddress}`
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const from = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    if (data.get('_gotcha')) return

    if (site.contactFormEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(site.contactFormEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        form.reset()
      } catch {
        setStatus('error')
      }
      return
    }

    // No form service configured: open the visitor's email app, pre-filled.
    if (!emailAddress) return
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`)
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  const canSend = !!site.contactFormEndpoint || !!emailAddress

  return (
    <Section
      id="contact"
      index="08"
      eyebrow="Contact"
      title="Let's build something, or talk about it"
      intro={<p>Internship openings, project collaborations, questions about something I've built, or just engineering talk. I'm happy to hear from you.</p>}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {socials.map((s) => {
              const pending = isPlaceholder(s.url)
              const inner = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center border border-line-strong text-ink transition-colors group-hover:border-trace group-hover:text-trace">
                    <SocialIcon id={s.id} className="size-[1.1rem]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="label block uppercase tracking-[0.12em]">{s.label}</span>
                    <span className="block truncate text-ink">
                      <Fill text={s.handle} />
                    </span>
                  </span>
                  {pending ? (
                    <span className="font-mono text-[0.7rem] text-faint">not set</span>
                  ) : (
                    <ArrowUpRight aria-hidden className="size-4 text-faint transition-colors group-hover:text-trace" />
                  )}
                </>
              )
              return (
                <li key={s.id}>
                  {pending ? (
                    <div className="flex items-center gap-4 py-4 opacity-80" title="Placeholder: set this link in src/config/site.ts">
                      {inner}
                    </div>
                  ) : (
                    <a href={s.url} {...(s.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-4 py-4">
                      {inner}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
          {emailAddress && (
            <button type="button" onClick={copyEmail} className="mt-4 inline-flex items-center gap-2 font-label text-sm font-semibold text-muted hover:text-trace">
              {copied ? <Check className="size-4 text-ok" /> : <Copy className="size-4" />}
              {copied ? 'Email copied' : 'Copy email address'}
            </button>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="crop border border-line bg-surface p-6 sm:p-8" aria-describedby="form-note">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="label uppercase tracking-[0.12em]">Name</span>
                <input name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="label uppercase tracking-[0.12em]">Email</span>
                <input name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@example.com" />
              </label>
            </div>
            {/* Honeypot: hidden from people, filled in by spam bots (Formspree drops those). */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <label className="mt-5 block">
              <span className="label uppercase tracking-[0.12em]">Message</span>
              <textarea name="message" required rows={5} className={`${inputClass} resize-y`} placeholder="What would you like to talk about?" />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={!canSend || status === 'sending'} className={buttonClass('primary')}>
                <Send className="size-4" /> {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p id="form-note" role="status" className="text-sm text-muted">
                {!canSend && 'Add your email in src/config/site.ts to enable this form.'}
                {canSend && status === 'idle' && (site.contactFormEndpoint ? 'Your message goes straight to my inbox.' : 'Opens your email app with the message ready to send.')}
                {status === 'sent' && (site.contactFormEndpoint ? 'Thanks, your message was sent.' : 'Your email app should open now.')}
                {status === 'error' && 'Sending failed. Please use the email link instead.'}
              </p>
            </div>
          </form>
          <p className="mt-4 text-sm text-faint">
            Based in <Fill text={site.location} />.
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
