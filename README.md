
# Alanya Smiles - Dental Tourism Website

A modern, production-ready single-page marketing website built with **Eleventy (11ty)** and **Tailwind CSS v4.1** for Alanya Smiles dental tourism services in Turkey.

## 🎯 Project Overview

**Alanya Smiles** is a comprehensive dental tourism package provider in Alanya, Turkey. This website serves as a marketing landing page optimized for patients from Lithuania, Latvia, Estonia, Russia, and international English-speaking markets.

## 🚀 Quick Start

```bash
npm run dev
```

Access the site at: `http://localhost:8080`

## 📁 Project Structure

```
src/
├── pages/
│   └── index.njk                # Main single-page site (all sections)
├── _includes/
│   ├── layouts/
│   │   └── base.njk             # Main layout
│   └── components/
│       ├── header.njk           # Navigation/header
│       ├── footer.njk           # Footer
│       └── ...                  # Other UI components
├── assets/
│   ├── css/input.css            # Tailwind CSS source
│   ├── js/script.js             # Main JavaScript (UI/UX logic)
│   ├── images/                  # Images & favicons
│   └── ...
├── _data/site.json              # Site configuration
├── robots.txt                   # SEO config
└── sitemap.xml.njk              # Dynamic sitemap
```

## 🛠️ Development Commands

```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run build:css     # Build CSS minified
npm run dev:css       # Watch CSS
npm run dev:11ty      # Watch Eleventy
```

## 📦 Build Output

```
_site/
├── index.html
├── assets/
├── sitemap.xml
└── robots.txt
```

## 📝 Features

- ✅ Single-page application (SPA) with smooth anchor navigation
- ✅ Advanced UI/UX: collapsible service cards, smooth scrolling, sticky header
- ✅ SEO optimized (sitemap, robots.txt, favicons)
- ✅ Mobile responsive & accessible HTML
- ✅ Fast static site generation
- ✅ Tailwind CSS v4.1 with custom theme
