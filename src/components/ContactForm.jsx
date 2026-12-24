import { useState } from "react"
import { inquiryTypes, scales, sectors, site } from "../content/site"

const initial = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  region: "India",
  inquiry: "",
  sector: "",
  scale: "",
  details: "",
}

export default function ContactForm() {
  const [fields, setFields] = useState(initial)
  const [note, setNote] = useState("")

  function update(event) {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
  }

  function submit(event) {
    event.preventDefault()
    const subject = `APTADAKSHA inquiry — ${fields.inquiry || "General"} — ${fields.name}`
    const body = [
      `Name: ${fields.name}`,
      `Organisation: ${fields.organisation || "—"}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Region: ${fields.region}`,
      `Inquiry: ${fields.inquiry}`,
      `Sector: ${fields.sector}`,
      `Project scale: ${fields.scale || "—"}`,
      "",
      fields.details,
    ].join("\n")

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setNote(`Your email app should open a message to ${site.email}. The inquiry is sent only after you press send there.`)
  }

  const fieldClass =
    "mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-cream outline-none focus:border-gold"

  return (
    <form onSubmit={submit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm">
          Full name
          <input className={fieldClass} name="name" value={fields.name} onChange={update} required autoComplete="name" />
        </label>
        <label className="block text-sm">
          Organisation
          <input className={fieldClass} name="organisation" value={fields.organisation} onChange={update} autoComplete="organization" />
        </label>
        <label className="block text-sm">
          Email
          <input className={fieldClass} type="email" name="email" value={fields.email} onChange={update} required autoComplete="email" />
        </label>
        <label className="block text-sm">
          Phone
          <input className={fieldClass} type="tel" name="phone" value={fields.phone} onChange={update} required autoComplete="tel" />
        </label>
        <label className="block text-sm">
          Service region
          <input className={fieldClass} name="region" value={fields.region} onChange={update} required />
        </label>
        <label className="block text-sm">
          Inquiry type
          <select className={fieldClass} name="inquiry" value={fields.inquiry} onChange={update} required>
            <option value="">Select</option>
            {inquiryTypes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Sector
          <select className={fieldClass} name="sector" value={fields.sector} onChange={update} required>
            <option value="">Select</option>
            {sectors.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Estimated project scale
          <select className={fieldClass} name="scale" value={fields.scale} onChange={update}>
            <option value="">Select</option>
            {scales.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm">
        Project details
        <textarea className={`${fieldClass} min-h-36`} name="details" value={fields.details} onChange={update} required />
      </label>
      <p className="text-xs leading-5 text-mist">
        Submit opens a message in your email app addressed to {site.email}. Nothing is stored on this website.
      </p>
      <button type="submit" className="bg-gold px-5 py-3 text-sm font-semibold text-ink">
        Prepare email
      </button>
      {note && <p className="text-sm text-gold" role="status">{note}</p>}
    </form>
  )
}
