import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'hanggi-banchan-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function readWaitlist() {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    if (storedValue === null) {
      return { emails: [], hasStorageError: false }
    }

    const storedEmails = JSON.parse(storedValue)
    if (
      !Array.isArray(storedEmails) ||
      storedEmails.some((email) => typeof email !== 'string')
    ) {
      return { emails: [], hasStorageError: true }
    }

    const emails = [
      ...new Set(
        storedEmails
          .map(normalizeEmail)
          .filter((email) => EMAIL_PATTERN.test(email)),
      ),
    ]

    return { emails, hasStorageError: false }
  } catch {
    return { emails: [], hasStorageError: true }
  }
}

function Waitlist() {
  const [stored, setStored] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(() =>
    stored.hasStorageError ? content.waitlist.storageError : '',
  )
  const [feedbackType, setFeedbackType] = useState(() =>
    stored.hasStorageError ? 'storage-error' : '',
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = normalizeEmail(email)

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback(content.waitlist.error)
      setFeedbackType('validation-error')
      return
    }

    const emails = stored.emails.includes(normalizedEmail)
      ? stored.emails
      : [...stored.emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
      setStored({ emails, hasStorageError: false })
      setEmail('')
      setFeedback(content.waitlist.done)
      setFeedbackType('success')
    } catch {
      setFeedback(content.waitlist.storageError)
      setFeedbackType('storage-error')
    }
  }

  return (
    <section className="waitlist-section section-pad" id="waitlist">
      <div className="section-wrap waitlist-layout">
        <div className="waitlist-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            {content.waitlist.eyebrow}
          </p>
          <h2>{content.waitlist.title}</h2>
          <p className="section-description">{content.waitlist.description}</p>
        </div>
        <div className="waitlist-card">
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="waitlist-email">
              {content.waitlist.emailLabel}
            </label>
            <div className="waitlist-controls">
              <input
                autoComplete="email"
                id="waitlist-email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={content.waitlist.emailPlaceholder}
                type="email"
                value={email}
              />
              <button className="waitlist-submit" type="submit">
                {content.waitlist.submitLabel}
              </button>
            </div>
            {feedback && (
              <p
                aria-live="polite"
                className={`waitlist-feedback ${feedbackType}`}
                role={feedbackType === 'success' ? 'status' : 'alert'}
              >
                {feedback}
              </p>
            )}
          </form>
          <p className="waitlist-count">
            {content.waitlist.countLabel}
            <strong>{stored.emails.length}</strong>
            {content.waitlist.countUnit}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
