# Creative Concepts - Design Agency PWA 🚀

## 🎨 Overview
Professional portfolio website for **Creative Concepts**, a modern graphic design agency. Built as a **Progressive Web App (PWA)** with advanced animations, offline support, and production-ready performance.

**Phase 5 Complete** - All core features implemented and optimized.

## ✨ Features
- **Responsive Design** - Mobile-first, Tailwind CSS + Custom Glassmorphism.
- **Animations** - GSAP + ScrollTrigger (smooth reveals, interactive elements).
- **Dark Mode** - System preference detection, persistent toggle logic, and a click-origin ripple transition.
- **PWA Features**:
  - **Installable** - Custom "Install App" prompt.
  - **Offline Caching** - Service Worker caches core assets for offline viewing.
  - **Offline Fallback** - Custom `offline.html` page for navigation errors.
  - **Push Notifications** - Permission-based notification system ready.
- **Interactivity**:
  - **Portfolio Lightbox** - Full-screen modal for detailed project views.
  - **Smooth Navigation** - Sticky glassmorphism navbar + mobile sidebar.
  - **Contact Form** - Collects client orders through Formspree for CSV export to desktop Excel.
- **Performance**:
  - **Lazy Loading** - Images optimized for fast initial load.
  - **SEO Optimized** - OpenGraph and Twitter metadata included.

## 📁 File Structure
```
.
├── index.html          # Main application (all sections)
├── offline.html        # Fallback page for offline access
├── style.css           # Global styles, grid, and animations
├── assets/fonts.css    # Self-hosted font-face declarations
├── assets/fonts/       # Local WOFF2 fonts and their OFL licenses
├── tailwind.generated.css # Locally built Tailwind utilities
├── script.js           # Interactive logic, PWA handling, GSAP
├── work.js             # Work-page carousel and theme controls
├── sw.js               # Service Worker (asset caching & push notifications)
├── manifest.json       # PWA manifest configuration
├── icons/              # SVG/PNG Icons for PWA
└── README.md          # Project documentation
```

## 🚀 Quick Start
1. **Open** `index.html` in a local server (e.g., Live Server in VS Code).
2. **Explore** the different sections: Hero, Portfolio, Services, About, Blog, and Contact.
3. **Test PWA**:
   - Install the app using the "Install App ⚡" button.
   - Go offline to see the cached portfolio or the custom offline page.
4. **Interactions**:
   - Toggle Dark/Light mode in the navbar.
   - Click portfolio items to open the Lightbox.
   - Submit the contact form to see feedback.

## 🛠 Tech Stack
- **HTML5** / **Tailwind CSS** (locally built for production)
- **GSAP 3.12** (Animations)
- **Service Worker API** (PWA)
- **Lenis** (Previously enabled, now restored to native for standard feel)
- **Fonts**: Self-hosted Inter, Playfair Display, Dancing Script, and Poppins

## 📱 PWA Status
```
✅ Manifest.json (Branding, Colors, Icons)
✅ Service Worker (Shell caching, Offline page)
✅ Install Prompt (Custom trigger)
✅ Push Notifications (Basic implementation)
```

## � Deployment Instructions
To go live, follow these steps:

### 1. Host on Vercel (Recommended)
- Import the project repository in the Vercel dashboard, or deploy from the project folder with the Vercel CLI. `.vercelignore` keeps local development and build files out of uploads.
- Keep `vercel.json` at the project root so Vercel applies the response security headers.

### 2. GitHub Pages
- Go to Repository **Settings** > **Pages**.
- Select the `main` branch and `/root` folder.
- Ensure your `manifest.json` uses relative paths (already configured).

Before deploying after changing Tailwind classes, run `npm ci` and `npm run build:css`, then publish `tailwind.generated.css` with the site files. `.gitignore` and `_config.yml` exclude local development folders and build inputs from publishing. Fonts are self-hosted in `assets/fonts/` and included in the service-worker cache for offline use.

The pages include a Content Security Policy and referrer policy, and GSAP CDN scripts are version-pinned with SRI. Vercel applies the response headers in `vercel.json`, including `X-Content-Type-Options` and `frame-ancestors`. GitHub Pages alone cannot set arbitrary response headers, so use a compatible host or proxy if those headers are required.

### Client order form and Excel
The website can remain on GitHub Pages. Formspree receives and temporarily stores submissions; you can export them as CSV and open/save the file in desktop Excel. The workbook stays local, but submissions are held by Formspree until you export or delete them.

1. Create a Formspree account and a new form, then copy its endpoint from the form's **Integration** page. It looks like `https://formspree.io/f/your-form-id`.
2. Set that endpoint as the `content` value of the `formspree-endpoint` meta tag in `index.html`.
3. In Formspree, add and verify `edwardkwameadomamissah73@gmail.com` under **Account**. Open the form's **Workflow** settings, add or edit its **Email** action, and select this verified address as the recipient.
4. Publish the updated site and submit a test inquiry. Confirm the submission appears in Formspree and the notification email arrives at the requested address.
5. Export submissions from the form's **Submissions** page as CSV, then open the CSV in Excel and save it as a local workbook. Delete the hosted submissions after exporting if you want to remove the online copies.

The CSV includes `submittedAt`, `name`, `email`, the selected `projectType` value(s), and `orderDetails`.
Formspree's documentation currently lists CSV export on its Personal, Professional, and Business plans. Check its current pricing before choosing a plan.

### 3. Production Icons
- Replace the SVG files in `icons/` with high-quality **PNG** files (192x192 and 512x512) for better cross-device support.
- Update `manifest.json` if the file extensions change.

## 📄 License
© 2024 Creative Concepts. Built with ❤️ for professional designers.
