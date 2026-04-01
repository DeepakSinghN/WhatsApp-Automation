# WhatsApp Automation

A modern marketing landing page for a WhatsApp automation product, built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

## What This Project Uses

- Next.js 15 with the App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion for scroll and floating animations
- Lucide React for footer icons
- `next/font` with Plus Jakarta Sans

## Features

- Responsive single-page landing experience
- Animated hero, feature, workflow, proof, FAQ, CTA, and sticky footer sections
- Mobile-friendly layout and spacing
- Soft gradients, glassmorphism cards, and WhatsApp-inspired color palette
- Reduced-motion support for accessibility

## Project Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  landing-page.tsx
  ui/footer.tsx
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Commands

Build the app:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## How To Customize

- Update page content in `components/landing-page.tsx`
- Update footer links and contact details in `components/ui/footer.tsx`
- Adjust colors, surfaces, and global visual tokens in `app/globals.css`
- Change metadata, global font, and layout shell in `app/layout.tsx`

## Notes

- The current CTA email is a placeholder: `hello@example.com`
- `node_modules` and `.next` are generated locally and should not be committed

## Repository

Intended GitHub remote:

`https://github.com/DeepakSinghN/WhatsApp-Automation.git`
