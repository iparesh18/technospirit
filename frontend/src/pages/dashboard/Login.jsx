import { useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Eye, EyeOff, Inbox, LayoutGrid, Lock, PhoneCall } from "lucide-react";
import { useAuth } from "@/context/authContext";
import usePageMeta from "@/hooks/usePageMeta";

/**
 * The way in.
 *
 * No credentials are printed on this screen, and none exist in this file. The
 * development identity lives in the backend's `.env` (ADMIN_EMAIL /
 * ADMIN_INITIAL_PASSWORD) and is bcrypt-hashed before it reaches Mongo —
 * putting a hint here would ship it to every visitor who finds the URL.
 *
 * Two panels in the BITS light theme: a navy brand plate (whose door this is,
 * and what is behind it) and a white working panel with the form — readable
 * sentence-case labels, a show/hide control on the password, and the site's
 * brand-blue primary button.
 */
export default function Login() {
  /**
   * noindex, and robots.txt is not a substitute for it.
   *
   * `Disallow: /dashboard` stops the crawl, not the indexing: a disallowed URL
   * that Google finds referenced anywhere can still be listed, as a bare URL
   * with no snippet, precisely because the rule forbids fetching the page that
   * would say otherwise. The meta directive is the one that removes it — and
   * it only works on a page Google is allowed to fetch, so the two rules are
   * doing different jobs rather than repeating one.
   *
   * This page is also the only dashboard route reachable without a session, so
   * it is the one that can actually be crawled and the one that most needs it.
   */
  usePageMeta({
    title: "Admin — BITS",
    description: "BITS internal dashboard.",
    noindex: true,
  });

  const { status, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [reveal, setReveal] = useState(false);
  const emailRef = useRef(null);
  const inFlight = useRef(false);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  // Already signed in — do not show a login form to a live session.
  if (status === "authenticated") {
    return <Navigate to={location.state?.from?.pathname ?? "/dashboard"} replace />;
  }

  const set = (key) => (event) => {
    setValues((v) => ({ ...v, [key]: event.target.value }));
    setError(null);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (inFlight.current) return;

    if (!values.email.trim() || !values.password) {
      setError("Enter both an email and a password.");
      return;
    }

    inFlight.current = true;
    setBusy(true);
    setError(null);

    try {
      await signIn(values.email.trim(), values.password);
      navigate(location.state?.from?.pathname ?? "/dashboard", { replace: true });
    } catch (err) {
      // The server deliberately gives one message for "no such admin" and
      // "wrong password"; this shows exactly what it said and invents nothing.
      setError(err.message);
      setValues((v) => ({ ...v, password: "" }));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  return (
    <div className="ts-login" data-zone="paper">
      <aside className="ts-login-brand" aria-label="BITS admin">
        <div>
          <div className="ts-login-mark" aria-label="BITS">
            BITS<i aria-hidden="true" />
          </div>
          <span className="ts-label ts-login-mark-sub">BUSINESS IT SERVICES</span>
        </div>

        <div>
          <p className="ts-login-pitch">The inbox behind the site.</p>
          <ul className="ts-login-list">
            <li>
              <LayoutGrid size={17} strokeWidth={1.8} aria-hidden="true" />
              Overview of every enquiry and call
            </li>
            <li>
              <Inbox size={17} strokeWidth={1.8} aria-hidden="true" />
              Inquiries from the contact form
            </li>
            <li>
              <PhoneCall size={17} strokeWidth={1.8} aria-hidden="true" />
              Booked calls, in the client&apos;s time zone
            </li>
          </ul>
        </div>

        <span className="ts-label ts-login-brand-foot">BITSNJ.COM · INTERNAL</span>
      </aside>

      <main className="ts-login-panel">
        <div className="ts-login-card">
          <span className="ts-label ts-login-eyebrow">ADMIN</span>
          <h1 className="ts-display-tight ts-login-title">Sign in</h1>
          <p className="ts-login-lead">Use your BITS admin account to continue.</p>

          <form className="ts-login-form" onSubmit={onSubmit} noValidate>
            <div className="ts-login-field">
              <label htmlFor="admin-email" className="ts-login-label">
                Email
              </label>
              <input
                ref={emailRef}
                id="admin-email"
                name="email"
                type="text"
                inputMode="email"
                autoComplete="username"
                spellCheck="false"
                autoCapitalize="none"
                value={values.email}
                onChange={set("email")}
                className="ts-login-input"
                disabled={busy}
                aria-invalid={error ? true : undefined}
              />
            </div>

            <div className="ts-login-field">
              <label htmlFor="admin-password" className="ts-login-label">
                Password
              </label>
              <div className="ts-login-control">
                <input
                  id="admin-password"
                  name="password"
                  type={reveal ? "text" : "password"}
                  autoComplete="current-password"
                  value={values.password}
                  onChange={set("password")}
                  className="ts-login-input"
                  disabled={busy}
                  aria-invalid={error ? true : undefined}
                />
                <button
                  type="button"
                  className="ts-login-reveal"
                  onClick={() => setReveal((v) => !v)}
                  aria-label={reveal ? "Hide password" : "Show password"}
                  aria-pressed={reveal}
                >
                  {reveal ? <EyeOff size={18} strokeWidth={1.8} /> : <Eye size={18} strokeWidth={1.8} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="ts-login-error" role="alert">
                <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                <span>{error}</span>
              </p>
            )}

            <button type="submit" className="ts-login-submit" disabled={busy}>
              <span>{busy ? "Signing in…" : "Sign in"}</span>
              {!busy && <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />}
            </button>
          </form>

          <p className="ts-login-foot">
            <Lock size={14} strokeWidth={1.8} aria-hidden="true" />
            Authorised personnel only.
            <a href="/">Back to site</a>
          </p>
        </div>
      </main>
    </div>
  );
}
