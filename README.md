# Ampliflow — Mobile Authentication Redesign

Responsive authentication concept for [Ampliflow](https://ampliflow.in), built as the "show your work" artifact for the **Frontend Developer Intern (vibe code)** role.

## Problem

At mobile widths, the marketing site is fully responsive, but **Sign in** and the pricing page's **Start free trial** open a screen that says *"Best on the big screen"* — no email field, Google OAuth, or OTP flow. High-intent mobile visitors are blocked before account creation.

## Fix

- Authentication (sign-in, sign-up, Google OAuth, email, OTP) works at **every viewport**.
- Below the desktop breakpoint the decorative activity panel is hidden and the card becomes a single column: 24px gutters, 48px controls, visible focus, inline loading/error states, and stacked cookie actions.
- The desktop-only restriction applies **only to the workflow builder route**, which offers **Email me a desktop link**, **Continue setup on phone**, and **Back to website** instead of a dead end.
- Safe internal `returnUrl` values survive sign-in; external redirect values are rejected.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. Demo OTP: **`123456`**.

Try the desktop-route fallback with a preserved return URL:

```
http://localhost:5173/?returnUrl=/workflow/new
```

## Automated checks

Tested at 320, 390, 768, 1024, and 1440px:

- Zero axe-core WCAG A/AA violations
- No horizontal overflow or browser errors
- Keyboard-only flows (Tab / Enter / Escape)
- OTP paste, backspace, invalid code, and resend
- All interactive touch targets ≥ 44px
- Return URLs preserved for safe paths, rejected for external paths

## Stack

React 19, TypeScript, Vite 6, lucide-react, custom CSS design tokens pulled from the live site (`#2f37d9`, Inter, 10px input radius, 46px desktop / 48px mobile controls).