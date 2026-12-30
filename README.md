# StayDriftn Sim

Website for StayDriftn Sim, a mobile drift simulator van in Okinawa, Japan. It's a sister brand of [StayDriftn](https://staydriftn.com).

**Live:** https://staydriftnsim.com

![StayDriftn Sim homepage](docs/screenshot.jpg)

## Features

- Bold, poster-style single page: the experience, the rig setup, coaching, an exclusive Assetto Corsa track replica, pricing, rentals and merch, sponsors and FAQ
- Separate desktop and mobile layouts for the image-heavy sections, rather than one squashed layout
- Contact form that sends enquiries via [Resend](https://resend.com) (`app/api/contact`)
- Scroll-reveal animations, a custom 404 page, generated sitemap and robots, and JSON-LD structured data

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Resend · Vercel

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```
