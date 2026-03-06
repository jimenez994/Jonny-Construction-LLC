# Quality Craftsmanship - Construction Website

A modern, professional construction website built with Next.js 14, TypeScript, and Tailwind CSS. Designed to showcase remodeling services, build trust with homeowners, and make it easy for customers to request a quote.

## Features

- **Homepage** – Hero, services overview, featured projects, why choose us, testimonials, and quote form
- **Services Page** – Detailed service listings with photos and descriptions
- **Projects/Portfolio** – Project gallery with before/after sliders
- **About Page** – Company story and values
- **Contact Page** – Quote form, contact info, and service areas
- **Responsive Design** – Mobile-first, works on all devices
- **Professional Styling** – Charcoal, white, and construction orange color palette
- **Modern Typography** – Inter and Montserrat fonts

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization

- **Contact Info** – Update phone, email, and service areas in `Footer.tsx` and `contact/page.tsx`
- **Images** – Replace Unsplash placeholder URLs with your own project photos
- **Content** – Edit service descriptions, testimonials, and about text in respective page files
- **Colors** – Adjust the color palette in `tailwind.config.ts`

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Homepage
│   ├── services/
│   ├── projects/
│   ├── about/
│   └── contact/
└── components/       # Reusable UI components
    ├── Header.tsx
    ├── Footer.tsx
    ├── Hero.tsx
    ├── ServicesOverview.tsx
    ├── FeaturedProjects.tsx
    ├── WhyChooseUs.tsx
    ├── Testimonials.tsx
    ├── QuoteForm.tsx
    ├── BeforeAfterSlider.tsx
    └── CallToAction.tsx
```
# Jonny-Construction-LLC
