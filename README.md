# 🌴 Hacker House Goa 2026 - ID Generator

An interactive, responsive web application built to generate official event identity cards for the **Hacker House Goa 2026** event. Built with a retro, vibrant aesthetic, this tool allows attendees to input their details, upload a profile picture, and generate a downloadable, shareable digital ID badge.

---

## ✨ Features

- **Real-Time Canvas Generation:** Uses HTML5 `<canvas>` to instantly composite the user's photo, name, and role onto the official Hacker House Goa background template.
- **Custom Photo Upload:** Allows users to upload their own profile picture, which is automatically scaled, cropped, and perfectly integrated into the card layout.
- **Instant Download:** Generates a high-resolution PNG of the ID card that users can download directly to their device with one click.
- **Social Sharing:** Built-in "Share" functionality that drafts a pre-filled post for X (formerly Twitter) containing event hashtags (`#HHGoa2026`, `#FrameInGoa`).
- **Fully Responsive:** Split-screen layout that gracefully collapses into a stacked mobile layout, ensuring a perfect experience on desktop, tablet, and mobile.
- **Modern Tech Stack:** Fast, responsive UI built with Next.js, React, and styled entirely with Tailwind CSS.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Image Processing:** HTML5 Canvas API
- **Icons:** Inline SVG Icons

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps:

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd hh-goa-2026-id
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

---

## 📂 Project Structure

```text
hh-goa-2026-id/
├── public/                 # Static assets
│   ├── bg.png              # The main high-res ID card background template
│   ├── image.png           # Website background element 1
│   └── image2.png          # Website background element 2
├── src/
│   ├── app/                
│   │   ├── layout.tsx      # Global layout and fonts
│   │   ├── page.tsx        # Main application entry point
│   │   └── globals.css     # Global Tailwind CSS styles
│   └── components/         
│       └── Generator.tsx   # The core ID generator component & canvas logic
└── package.json            # Project dependencies and scripts
```

---

## 🎨 Branding & Contact

**247PM STUDIO**
- **X (Twitter):** [@247PMSTUDIO](https://twitter.com/247PMSTUDIO)
- **Telegram:** [@TWOFOURTYSEVENPM](https://t.me/TWOFOURTYSEVENPM)
- **Email:** SATAPATHYPRAYASU@GMAIL.COM

© 2026 HH-GOA. ALL RIGHTS RESERVED.
