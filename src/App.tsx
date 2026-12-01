import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, ClipboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Inbox,
  Laptop,
  Linkedin,
  LoaderCircle,
  Mail,
  Monitor,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import ActivityPanel from './ActivityPanel';
import BrandLogo from './BrandLogo';
import CookieNotice from './CookieNotice';

type AuthMode = 'signin' | 'signup';
type AuthStep = 'form' | 'otp' | 'workspace' | 'desktop-route';

const DEMO_CODE = '123456';

function getReturnUrl() {
  const value = new URLSearchParams(window.location.search).get('returnUrl');
  return value?.startsWith('/') && !value.startsWith('//') ? value : null;
}

function isWorkflowUrl(value: string | null) {
  return Boolean(value && /^\/(?:workflow|builder)(?:\/|$)/.test(value));
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.17 3.57-8.81Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29v-3.1H1.29a12 12 0 0 0 0 10.78l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.98 11.98 0 0 0 12 0a12 12 0 0 0-10.71 6.61l4 3.1c.94-2.84 3.59-4.95 6.71-4.95Z" />
    </svg>
  );
}

function OtpInput({ value, onChange, disabled, hasError, onBack }: {
  value: string[];
  onChange: (next: string[]) => void;
  disabled: boolean;
  hasError: boolean;
  onBack: () => void;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  const updateDigit = (index: number, digit: string) => {
    const next = [...value];
    next[index] = digit;
    onChange(next);
    if (digit && index < 5) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onBack();
      return;
    }
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (value[index]) {
        updateDigit(index, '');
      } else if (index > 0) {
        const next = [...value];
        next[index - 1] = '';
        onChange(next);
        refs.current[index - 1]?.focus();
      }
    }
    if (event.key === 'ArrowLeft' && index > 0) refs.current[index - 1]?.focus();
    if (event.key === 'ArrowRight' && index < 5) refs.current[index + 1]?.focus();
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const digits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6).split('');
    if (!digits.length) return;
    const next = Array.from({ length: 6 }, (_, index) => digits[index] || '');
    onChange(next);
    refs.current[Math.min(digits.length, 6) - 1]?.focus();
  };

  return (
    <div className="otp-group" role="group" aria-label="Six-digit verification code" onPaste={handlePaste}>
      {value.map((digit, index) => (
        <input
          key={index}
          ref={element => { refs.current[index] = element; }}
          className={`otp-input ${hasError ? 'otp-input-error' : ''}`}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          pattern="[0-9]*"
          maxLength={1}
          aria-label={`Digit ${index + 1}`}
          aria-invalid={hasError}
          value={digit}
          disabled={disabled}
          onChange={event => updateDigit(index, event.target.value.replace(/\D/g, '').slice(-1))}
          onKeyDown={event => handleKeyDown(event, index)}
          onFocus={event => event.target.select()}
        />
      ))}
    </div>
  );
}

function Workspace({ email, returnUrl, onSignOut, onOpenBuilder }: {
  email: string;
  returnUrl: string | null;
  onSignOut: () => void;
  onOpenBuilder: () => void;
}) {
  const [notice, setNotice] = useState('');

  return (
    <main className="workspace">
      <header className="workspace-header">
        <a href="https://ampliflow.in" aria-label="Ampliflow home"><BrandLogo /></a>
        <button className="text-button" type="button" onClick={onSignOut}>Sign out</button>
      </header>
      <div className="workspace-body">
        <div className="workspace-welcome">
          <span className="success-icon"><Check size={26} strokeWidth={2.5} /></span>
          <span className="eyebrow">Account verified</span>
          <h1>You’re ready to build pipeline.</h1>
          <p>Signed in as <strong>{email}</strong>. Complete these steps to launch your first outreach campaign.</p>
        </div>
        <div className="onboarding-card">
          <div className="onboarding-progress"><span>Workspace setup</span><strong>1 of 4</strong></div>
          <div className="progress-track"><span /></div>
          <button className="setup-row" type="button" onClick={() => setNotice('LinkedIn connection would open the existing Unipile OAuth flow.')}>
            <span className="setup-icon"><Linkedin size={19} /></span>
            <span><strong>Connect LinkedIn</strong><small>Authenticate securely with Unipile OAuth</small></span>
            <ArrowRight size={18} />
          </button>
          <button className="setup-row" type="button" onClick={() => setNotice('Audience import is available after connecting LinkedIn.')}>
            <span className="setup-icon"><Users size={19} /></span>
            <span><strong>Import your audience</strong><small>Paste a search URL or upload a CSV</small></span>
            <ArrowRight size={18} />
          </button>
          <button className="setup-row" type="button" onClick={onOpenBuilder}>
            <span className="setup-icon"><Monitor size={19} /></span>
            <span><strong>Build your first sequence</strong><small>Open the visual workflow builder</small></span>
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="workspace-mobile-note"><Inbox size={17} /><span>Your account and setup are available on any device.</span></div>
        {returnUrl && <p className="saved-destination">Return destination saved: <strong>{returnUrl}</strong></p>}
        {notice && <p className="workspace-notice" role="status">{notice}</p>}
      </div>
    </main>
  );
}

function DesktopRouteNotice({ returnUrl, onBack }: { returnUrl: string | null; onBack: () => void }) {
  const desktopLink = `https://app.ampliflow.in${returnUrl || '/workflow'}`;
  const emailHref = `mailto:?subject=${encodeURIComponent('Continue with Ampliflow on desktop')}&body=${encodeURIComponent(`Open ${desktopLink} on your desktop to continue building your sequence.`)}`;

  return (
    <main className="desktop-route">
      <header className="workspace-header">
        <a href="https://ampliflow.in" aria-label="Ampliflow home"><BrandLogo /></a>
        <span className="signed-in-badge"><CheckCircle2 size={15} /> Signed in</span>
      </header>
      <section className="desktop-route-card">
        <div className="device-illustration" aria-hidden="true">
          <span><Smartphone size={28} /></span><ArrowRight size={18} /><span><Laptop size={30} /></span>
        </div>
        <span className="eyebrow">Visual workflow builder</span>
        <h1>A little more room to build.</h1>
        <p>The branching campaign canvas works best on desktop. Your account is ready, and you can continue setup here on your phone.</p>
        {returnUrl && <p className="saved-destination">Return destination saved: <strong>{returnUrl}</strong></p>}
        <div className="desktop-route-actions">
          <a className="button button-primary" href={emailHref}>
            <Mail size={17} /> Email me a desktop link
          </a>
          <button className="button button-secondary" type="button" onClick={onBack}>Continue setup on phone</button>
        </div>
        <a className="back-website" href="https://ampliflow.in"><ArrowLeft size={15} /> Back to Ampliflow website</a>
      </section>
    </main>
  );
}

export default function App() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [step, setStep] = useState<AuthStep>('form');
  const [returnUrl] = useState<string | null>(getReturnUrl);
  const [email, setEmail] = useState('');
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setStatus('');
  };

  const submitEmail = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setStatus('');
    const normalizedEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError('Enter a valid work email address.');
      return;
    }
    setSubmitting(true);
    await new Promise(resolve => window.setTimeout(resolve, 650));
    setEmail(normalizedEmail);
    setSubmitting(false);
    setDigits(Array(6).fill(''));
    setStep('otp');
  };

  const simulateGoogle = async () => {
    setError('');
    setStatus('');
    setSubmitting(true);
    await new Promise(resolve => window.setTimeout(resolve, 550));
    setSubmitting(false);
    setStatus('Google sign-in will connect to Ampliflow’s existing OAuth flow in production.');
  };

  const verifyCode = async (event: FormEvent) => {
    event.preventDefault();
    const code = digits.join('');
    setError('');
    setStatus('');
    if (code.length !== 6) {
      setError('Enter all six digits from your email.');
      return;
    }
    setSubmitting(true);
    await new Promise(resolve => window.setTimeout(resolve, 650));
    setSubmitting(false);
    if (code !== DEMO_CODE) {
      setError('That code doesn’t match. Try again or resend the code.');
      return;
    }
    const shouldOpenWorkflow = isWorkflowUrl(returnUrl) && window.matchMedia('(max-width: 1023px)').matches;
    setStep(shouldOpenWorkflow ? 'desktop-route' : 'workspace');
  };

  const resendCode = async () => {
    setSubmitting(true);
    setError('');
    await new Promise(resolve => window.setTimeout(resolve, 500));
    setSubmitting(false);
    setDigits(Array(6).fill(''));
    setStatus(`A new code has been sent to ${email}.`);
  };

  const reset = () => {
    setStep('form');
    setMode('signin');
    setEmail('');
    setDigits(Array(6).fill(''));
    setError('');
    setStatus('');
  };

  const backToForm = () => {
    setStep('form');
    setError('');
    setStatus('');
  };

  if (step === 'workspace') {
    return <Workspace email={email} returnUrl={returnUrl} onSignOut={reset} onOpenBuilder={() => {
      if (window.matchMedia('(max-width: 1023px)').matches) setStep('desktop-route');
      else window.alert('The visual workflow builder would open here on desktop.');
    }} />;
  }

  if (step === 'desktop-route') return <DesktopRouteNotice returnUrl={returnUrl} onBack={() => setStep('workspace')} />;

  return (
    <div className="auth-shell">
      <a className="skip-link" href="#auth-form">Skip to authentication</a>
      <main className="auth-main">
        <header className="auth-header">
          <a href="https://ampliflow.in" aria-label="Ampliflow home"><BrandLogo /></a>
          <a className="auth-website-link" href="https://ampliflow.in">Back to website <ArrowRight size={14} /></a>
        </header>

        <div className="auth-center">
          <div className="auth-form-wrap" id="auth-form">
            {step === 'form' ? (
              <>
                <div className="auth-heading">
                  <span className="mobile-auth-eyebrow">{mode === 'signup' ? '7-day free trial' : 'Welcome back'}</span>
                  <h1>{mode === 'signup' ? 'Start building your pipeline' : 'Sign in to Ampliflow'}</h1>
                  <p>{mode === 'signup'
                    ? 'Create your account with your work email. Cancel anytime.'
                    : 'Enter your email and we’ll send you a 6-digit code.'}</p>
                </div>

                <button className="oauth-button" type="button" onClick={simulateGoogle} disabled={submitting}>
                  {submitting ? <LoaderCircle className="spin" size={18} /> : <GoogleIcon />}
                  Continue with Google
                </button>
                <div className="auth-divider"><span /><span>or</span><span /></div>

                <form onSubmit={submitEmail} noValidate>
                  <div className="field-group">
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'auth-error' : mode === 'signup' ? 'trial-note' : undefined}
                      onChange={event => { setEmail(event.target.value); setError(''); }}
                      autoFocus
                    />
                  </div>
                  {error && <p className="form-error" id="auth-error" role="alert">{error}</p>}
                  {status && <p className="form-status" role="status">{status}</p>}
                  <button className="button button-primary auth-submit" type="submit" disabled={submitting || !email.trim()}>
                    {submitting && <LoaderCircle className="spin" size={17} />}
                    {mode === 'signup' ? 'Start free trial' : 'Continue with email'}
                    {!submitting && <ArrowRight className="mobile-button-arrow" size={17} />}
                  </button>
                  {mode === 'signup' && <p className="trial-note" id="trial-note"><ShieldCheck size={15} /> 7 days free on every plan. Cancel anytime.</p>}
                </form>

                <p className="auth-switch">
                  {mode === 'signin' ? 'New to Ampliflow?' : 'Already have an account?'}{' '}
                  <button type="button" onClick={() => changeMode(mode === 'signin' ? 'signup' : 'signin')}>
                    {mode === 'signin' ? 'Start your free trial' : 'Sign in'}
                  </button>
                </p>
              </>
            ) : (
              <>
                <button className="back-button" type="button" onClick={backToForm} disabled={submitting}>
                  <ArrowLeft size={16} /> Back
                </button>
                <div className="auth-heading otp-heading">
                  <span className="success-icon mail-icon"><Mail size={23} /></span>
                  <h1>Check your inbox</h1>
                  <p>We sent a 6-digit code to <strong>{email}</strong>.</p>
                </div>
                <form onSubmit={verifyCode} noValidate>
                  <OtpInput value={digits} onChange={next => { setDigits(next); setError(''); }} disabled={submitting} hasError={Boolean(error)} onBack={backToForm} />
                  {error && <p className="form-error" role="alert">{error}</p>}
                  {status && <p className="form-status" role="status">{status}</p>}
                  <p className="demo-code">Prototype code: <button type="button" onClick={() => setDigits(DEMO_CODE.split(''))}>123456 <span>Fill code</span></button></p>
                  <button className="button button-primary auth-submit" type="submit" disabled={submitting || digits.join('').length !== 6}>
                    {submitting && <LoaderCircle className="spin" size={17} />}
                    Verify and continue
                    {!submitting && <ArrowRight size={17} />}
                  </button>
                </form>
                <div className="code-actions">
                  <span>Didn’t receive it?</span>
                  <button type="button" onClick={resendCode} disabled={submitting}>Resend code</button>
                </div>
                <p className="security-note"><ShieldCheck size={15} /> The code expires in 10 minutes.</p>
              </>
            )}
          </div>
        </div>

        <footer className="auth-footer">© 2026 Ampliflow — a product of Ossian Design Lab</footer>
      </main>
      <ActivityPanel />
      <CookieNotice />
    </div>
  );
}
