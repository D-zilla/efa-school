"use client";

import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import Button from "@/components/ui/Button";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class I", "Class II", "Class III", "Class IV", "Class V",
  "Class VI", "Class VII", "Class VIII", "Class IX", "Class X",
];

const fieldCls =
  "w-full font-sans text-[15px] text-ink bg-paper border-[1.5px] border-line-2 rounded-[11px] px-[15px] py-[13px] transition-[border-color,box-shadow,background-color] duration-150 focus:outline-none focus:border-saffron focus:bg-white focus:shadow-[0_0_0_4px_rgba(239,154,18,.14)] aria-invalid:border-red";
const labelCls = "block font-sans font-semibold text-[13.5px] text-ink mb-[7px]";

/** Admission enquiry form — validates locally and shows a success state. */
export default function EnquiryForm() {
  const [done, setDone] = useState(false);
  const [invalid, setInvalid] = useState<string[]>([]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const missing = ["student", "class", "parent", "phone"].filter(
      (k) => !String(data.get(k) ?? "").trim(),
    );
    setInvalid(missing);
    if (missing.length) return;
    setDone(true);
  }

  if (done) {
    return (
      <div className="bg-[#eafaf0] border-[1.5px] border-[#b7e6cb] rounded-[14px] p-[22px] text-center">
        <div className="mx-auto mb-3.5 flex size-[52px] items-center justify-center rounded-full bg-green text-white">
          <Check className="size-7" strokeWidth={2.5} aria-hidden />
        </div>
        <h4 className="font-serif text-[21px] text-navy">Thank you!</h4>
        <p className="font-sans text-[14.5px] text-muted mt-2">
          Your enquiry has been received. Our team will reach out to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-[18px]">
        <div className="mb-[18px]">
          <label htmlFor="enq-student" className={labelCls}>
            Student&rsquo;s name <span className="text-red">*</span>
          </label>
          <input
            id="enq-student"
            name="student"
            type="text"
            required
            placeholder="Child's full name"
            aria-invalid={invalid.includes("student") || undefined}
            className={fieldCls}
          />
        </div>
        <div className="mb-[18px]">
          <label htmlFor="enq-class" className={labelCls}>
            Class applying for <span className="text-red">*</span>
          </label>
          <select
            id="enq-class"
            name="class"
            required
            defaultValue=""
            aria-invalid={invalid.includes("class") || undefined}
            className={fieldCls}
          >
            <option value="" disabled>
              Select a class
            </option>
            {CLASSES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-[18px]">
        <div className="mb-[18px]">
          <label htmlFor="enq-parent" className={labelCls}>
            Parent / guardian name <span className="text-red">*</span>
          </label>
          <input
            id="enq-parent"
            name="parent"
            type="text"
            required
            placeholder="Your name"
            aria-invalid={invalid.includes("parent") || undefined}
            className={fieldCls}
          />
        </div>
        <div className="mb-[18px]">
          <label htmlFor="enq-phone" className={labelCls}>
            Phone number <span className="text-red">*</span>
          </label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            required
            placeholder="10-digit mobile"
            aria-invalid={invalid.includes("phone") || undefined}
            className={fieldCls}
          />
        </div>
      </div>
      <div className="mb-[18px]">
        <label htmlFor="enq-email" className={labelCls}>
          Email (optional)
        </label>
        <input id="enq-email" name="email" type="email" placeholder="you@example.com" className={fieldCls} />
      </div>
      <div className="mb-[18px]">
        <label htmlFor="enq-message" className={labelCls}>
          Message (optional)
        </label>
        <textarea
          id="enq-message"
          name="message"
          placeholder="Anything you'd like us to know?"
          className={`${fieldCls} resize-y min-h-24`}
        />
      </div>
      <div className="mt-1.5">
        <Button type="submit" variant="saffron" className="w-full justify-center">
          <Send aria-hidden />
          Submit enquiry
        </Button>
        <p className="font-sans text-[12.5px] text-muted-2 mt-3.5 text-center">
          Prefer to talk? Call our admissions desk — we reply within a day.
        </p>
      </div>
    </form>
  );
}
