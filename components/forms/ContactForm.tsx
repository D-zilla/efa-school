"use client";

import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import Button from "@/components/ui/Button";

const fieldCls =
  "w-full font-sans text-[15px] text-ink bg-paper border-[1.5px] border-line-2 rounded-[11px] px-[15px] py-[13px] transition-[border-color,box-shadow,background-color] duration-150 focus:outline-none focus:border-saffron focus:bg-white focus:shadow-[0_0_0_4px_rgba(239,154,18,.14)] aria-invalid:border-red";
const labelCls = "block font-sans font-semibold text-[13.5px] text-ink mb-[7px]";

/** Contact form — validates locally and shows a success state. */
export default function ContactForm() {
  const [done, setDone] = useState(false);
  const [invalid, setInvalid] = useState<string[]>([]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const missing = ["name", "phone", "message"].filter((k) => !String(data.get(k) ?? "").trim());
    setInvalid(missing);
    if (missing.length) return;
    setDone(true);
  }

  if (done) {
    return (
      <div className="bg-[#eafaf0] border-[1.5px] border-[#b7e6cb] rounded-[14px] p-6 text-center">
        <div className="mx-auto mb-3.5 flex size-[52px] items-center justify-center rounded-full bg-green text-white">
          <Check className="size-7" strokeWidth={2.5} aria-hidden />
        </div>
        <h4 className="font-serif text-[21px] text-navy">Message sent!</h4>
        <p className="font-sans text-[14.5px] text-muted mt-2">
          Thank you for reaching out. We&rsquo;ll get back to you as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-[18px]">
        <div className="mb-[18px]">
          <label htmlFor="c-name" className={labelCls}>
            Your name <span className="text-red">*</span>
          </label>
          <input
            id="c-name"
            name="name"
            type="text"
            required
            placeholder="Full name"
            aria-invalid={invalid.includes("name") || undefined}
            className={fieldCls}
          />
        </div>
        <div className="mb-[18px]">
          <label htmlFor="c-phone" className={labelCls}>
            Phone <span className="text-red">*</span>
          </label>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            required
            placeholder="Mobile number"
            aria-invalid={invalid.includes("phone") || undefined}
            className={fieldCls}
          />
        </div>
      </div>
      <div className="mb-[18px]">
        <label htmlFor="c-email" className={labelCls}>
          Email (optional)
        </label>
        <input id="c-email" name="email" type="email" placeholder="you@example.com" className={fieldCls} />
      </div>
      <div className="mb-[18px]">
        <label htmlFor="c-subject" className={labelCls}>
          Subject
        </label>
        <select id="c-subject" name="subject" className={fieldCls} defaultValue="Admission enquiry">
          <option>Admission enquiry</option>
          <option>Fee details</option>
          <option>General question</option>
          <option>Feedback</option>
          <option>Other</option>
        </select>
      </div>
      <div className="mb-[18px]">
        <label htmlFor="c-message" className={labelCls}>
          Message <span className="text-red">*</span>
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          placeholder="How can we help you?"
          aria-invalid={invalid.includes("message") || undefined}
          className={`${fieldCls} resize-y min-h-[120px]`}
        />
      </div>
      <Button type="submit" variant="saffron" className="w-full justify-center">
        <Send aria-hidden />
        Send message
      </Button>
      <p className="font-sans text-[12.5px] text-muted-2 mt-3.5 text-center">
        You can also reach us directly by phone, WhatsApp or email.
      </p>
    </form>
  );
}
