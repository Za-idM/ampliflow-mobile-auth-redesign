# Ampliflow — mobile auth redesign

I audited ampliflow.in before applying for the frontend internship. This repo is the fix for the problem that stood out the most.

## Live

Live: https://ampliflow-mobile-auth-redesign.vercel.app/

Return-URL demo: https://ampliflow-mobile-auth-redesign.vercel.app/?returnUrl=/workflow/new

## The problem

The marketing site works fine on a phone. The auth flow doesn't.

Tap **Sign in** — or **Start free trial** on a "Smartphone " from the pricing page and you land on a screen that says "Best on the big screen." No email field, no Google sign-in, no OTP. It just tells you to reopen the site on a laptop.

That screen is the last step before someone creates an account, and it doesn't need a wide canvas. The workflow builder does. Blocking signup on mobile felt like dropping high-intent visitors for no reason, so I rebuilt it.

## What's here

- Sign-in and sign-up on one card, same messaging for the 7-day trial
- Email + OTP: 6 boxes, paste support, error state for a wrong code, resend
- Google sign-in button
- Cookie consent that stacks on narrow screens
- The desktop-only notice now lives only on the workflow builder route and it offers **Email me a desktop link**, **Continue setup on phone**, and **Back to website** instead of a dead end
- Return URLs survive sign-in: `/?returnUrl=/workflow/new`

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. Demo OTP: `123456`.

## Notes

- Single-column card below 600px with 48px controls.The decorative activity panel hides below 920px
- Tested at 320, 390, 768, 1024 and 1440px
- Keyboard flows work: Tab/Enter, and Escape backs out of the OTP step
- Contrast passes axe-core WCAG A/AA checks
- React 19, TypeScript, Vite, plain CSS — no UI kit, on purpose, so it matches the site's own tokens (`#2f37d9`, Inter, 10px radius)
