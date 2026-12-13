"use client";

import { useState } from "react";
import { EMAIL, SOCIALS } from "@/app/data/site";
import { sfx } from "@/app/lib/sound";
import { toast } from "@/app/lib/store";
import Magnetic from "../ui/Magnetic";
import { Bouncy } from "../ui/Reveal";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(f: FormData): Errors {
  const e: Errors = {};
  if (!String(f.get("name") ?? "").trim()) e.name = "What should I call you?";
  if (!/^\S+@\S+\.\S+$/.test(String(f.get("email") ?? ""))) e.email = "That email looks off.";
  if (String(f.get("message") ?? "").trim().length < 5) e.message = "Say a little more.";
  return e;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [last, setLast] = useState<FormData | null>(null);

  const send = async (data: FormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      sfx.blip();
    } catch {
      setStatus("error");
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLast(data);
    send(data);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast("Copied! Talk soon.");
    } catch {
      toast(EMAIL);
    }
  };

  return (
    <section id="contact" data-chapter="contact" className="chapter contact" aria-labelledby="contact-title">
      <p className="badge mono">
        <span className="pulse" /> Kurukshetra, India · IST
      </p>
      <h2 id="contact-title" className="contact__title display">
        <Bouncy text="SAY HI." />
      </h2>
      <button className="contact__email" onClick={copy} data-cursor="COPY">
        {EMAIL}
        <span className="mono">click to copy</span>
      </button>

      <div className="contact__grid">
        {status === "sent" ? (
          <div className="sent">
            <b className="display">Got it.</b>
            <p>Your message is in my inbox. I’ll get back to you soon.</p>
            <button className="btn btn--sm" onClick={() => setStatus("idle")}>Send another</button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            {(["name", "email", "message"] as const).map((f) => (
              <div key={f} className={`field ${errors[f] ? "has-error" : ""}`}>
                {f === "message" ? (
                  <textarea id={f} name={f} rows={4} placeholder=" " aria-invalid={!!errors[f]} aria-describedby={`${f}-err`} />
                ) : (
                  <input id={f} name={f} type={f === "email" ? "email" : "text"} placeholder=" " autoComplete={f} aria-invalid={!!errors[f]} aria-describedby={`${f}-err`} />
                )}
                <label htmlFor={f} className="mono">
                  {f === "name" ? "Your name" : f === "email" ? "Your email" : "Your message"}
                </label>
                <span id={`${f}-err`} className="field__err mono" role="alert">
                  {errors[f]}
                </span>
              </div>
            ))}
            {status === "error" ? (
              <p className="form__error mono" role="alert">
                Something broke (works on my machine, though).{" "}
                <button type="button" className="link" onClick={() => last && send(last)}>Retry</button>
              </p>
            ) : null}
            <Magnetic>
              <button className="btn btn--big" disabled={status === "sending"}>
                {status === "sending" ? (
                  <span className="sending" aria-label="Sending">
                    <i /><i /><i /><i /><i />
                  </span>
                ) : (
                  "Send it →"
                )}
              </button>
            </Magnetic>
          </form>
        )}
        <ul className="socials">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="social">
                <span className="display">{s.label}</span>
                <span className="social__arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
