"use client";

import { useState } from "react";
import { contact } from "@/content";
import { siteConfig, hasFormEndpoint } from "@/lib/config";
import { Check } from "./icons";

type Status = "idle" | "sending" | "success" | "error";

/**
 * Project-inquiry form. POSTs to `siteConfig.formEndpoint` when set (Formspree
 * /Web3Forms-style JSON), otherwise composes a pre-filled mailto draft so the
 * form is functional out of the box with no backend.
 */
export function ProjectForm() {
  const f = contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!hasFormEndpoint) {
      const subject = encodeURIComponent(`New project inquiry — ${data.get("name") ?? ""}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\n` +
          `Email: ${data.get("email")}\n` +
          `Company / project: ${data.get("company")}\n` +
          `What is it: ${data.get("type")}\n\n` +
          `${data.get("message")}`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form">
        <div className="form-success">
          <span className="tick">
            <Check aria-hidden="true" />
          </span>
          <h3>{f.successTitle}</h3>
          <p>{f.successBody}</p>
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">{f.nameLabel}</label>
          <input id="name" name="name" required placeholder={f.namePlaceholder} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">{f.emailLabel}</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder={f.emailPlaceholder}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="company">{f.companyLabel}</label>
          <input
            id="company"
            name="company"
            placeholder={f.companyPlaceholder}
            autoComplete="organization"
          />
        </div>
        <div className="field">
          <label htmlFor="type">{f.typeLabel}</label>
          <select id="type" name="type" defaultValue={f.typeOptions[0]}>
            {f.typeOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">{f.messageLabel}</label>
        <textarea id="message" name="message" rows={4} required placeholder={f.messagePlaceholder} />
      </div>

      <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"}>
        {status === "sending" ? f.sending : f.submit}
      </button>

      {status === "error" && <p className="form-status err">{f.errorMsg}</p>}
      <p className="form-note">{f.note}</p>
    </form>
  );
}
