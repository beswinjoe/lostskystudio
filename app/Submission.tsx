"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
export default function Submission({ career = false }: { career?: boolean }) {
  const [state, set] = useState("idle");
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "pending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    set("pending");
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind: career ? "career" : "pitch" }),
      });
      if (response.ok && (await response.json()).sent) {
        form.reset();
        set("sent");
      } else
        set(
          response.status === 429
            ? "limit"
            : response.status === 400
              ? "invalid"
              : "failed",
        );
    } catch {
      set("failed");
    }
  }
  return (
    <form onSubmit={send} method="post" action="/api/submit">
      <fieldset disabled={state === "pending"}>
        <div className="pair">
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        <input type="hidden" name="companySite" defaultValue="" />
        {career ? (
          <>
            <label>
              Role
              <input
                name="role"
                placeholder="e.g. Luau developer, 3D artist, animator"
                required
                maxLength={120}
              />
            </label>
            <label>
              Portfolio link
              <input
                type="url"
                pattern="https?://.+"
                name="portfolio"
                placeholder="https://"
                required
                maxLength={1024}
              />
            </label>
          </>
        ) : (
          <>
            <label>
              Game title
              <input name="game" required maxLength={120} />
            </label>
            <label>
              Game or demo link (optional)
              <input
                name="link"
                type="url"
                pattern="https?://.+"
                placeholder="https://"
                maxLength={1024}
              />
            </label>
            <label>
              What are you looking for?
              <select name="interest" required defaultValue="">
                <option disabled value="">
                  Choose an option
                </option>
                <option>Sell my game</option>
                <option>Investment</option>
                <option>Open to either</option>
              </select>
            </label>
          </>
        )}
        <label>
          {career
            ? "Additional information (optional)"
            : "Tell us about your game"}
          <textarea
            name="message"
            rows={4}
            required={!career}
            maxLength={3000}
            placeholder={
              career
                ? "What did you contribute to the projects in your portfolio?"
                : "What do players do, how far along is the game, and what would you like to do next?"
            }
          />
        </label>
        <button className="btn primary" type="submit">
          {state === "pending"
            ? "Sending…"
            : career
              ? "Send application"
              : "Submit game"}
          <ArrowRight />
        </button>
      </fieldset>
      <div role="status">
        {state === "sent"
          ? "Thank you. Your " +
            (career ? "application" : "pitch") +
            " has been sent."
          : state === "limit"
            ? "Please wait a few minutes before trying again."
            : state === "invalid"
              ? "Please check your details and links."
              : state === "failed"
                ? "Your submission wasn’t sent. Please try again later or contact us on Discord."
                : ""}
      </div>
    </form>
  );
}
