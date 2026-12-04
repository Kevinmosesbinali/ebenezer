# Ebenezer Investments — Corporate Website & CMS

Official corporate web application and content management system for **Ebenezer Investments** (Area 6, Lilongwe, Malawi).

## Features

- **Public Pages**: Home, About Us (with Executive Director Jane Mfune), Our Services (Screen Printing, Embroidery Services, Skills Development & Vocational Training, Entrepreneurship Development, Business Support Services, Product Supply & Procurement), Projects & Impact (including Sports & Youth Skills), Photo Gallery, News & Updates, and Contact Us.
- **Interactive Maps & Messaging**: Google Maps Platform (`@vis.gl/react-google-maps`) with editable office coordinates, plus editable telephone, email, and WhatsApp integration.
- **Administrator CMS Dashboard (`/admin`)**: Google-authenticated role-based dashboard (`super_admin` and `editor` roles) for managing company details, homepage copy, services, projects, gallery uploads, news articles, customer enquiries, and map coordinates.
- **SEO & Discoverability**: Route-specific metadata, OpenGraph/Twitter tags, Schema.org JSON-LD, `public/robots.txt`, and `public/sitemap.xml`.

## Database & Security Architecture

- **Primary Database**: Cloud Firestore (defined in `firebase-blueprint.json` and secured by `firestore.rules`).
- **Collections**: `siteSettings`, `services`, `projects`, `gallery`, `news`, `enquiries` (PII-isolated: public create, admin read/update/delete), and `admins` (RBAC registry).
- **Image Uploads**: Handled by Express `POST /api/upload` (verifying Firebase Auth ID tokens). Uploads automatically route to Cloudinary when `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` are set, or persist safely under `/uploads`.

## Local Installation

```bash
npm install
cp .env.example .env
# Populate VITE_GOOGLE_MAPS_API_KEY (and optional Cloudinary credentials) in .env
npm run dev
```

The server starts on `http://localhost:3000`.

## Administrator Setup

1. Ensure `firebase-applet-config.json` is configured with your Firebase project.
2. Deploy `firestore.rules` to your Firebase project.
3. Visit `/admin` and sign in with the primary administrator Google account (`kevinmosesbinali@gmail.com`).
4. Use the **Administrators** tab inside the CMS to assign `super_admin` or `editor` roles to additional team Google accounts by email.
5. Visit **Contact & Map** and **Company & Home** to verify the exact physical address, telephone number, email, and WhatsApp number before publishing.

## Deploying to GitHub & Render

1. Push the repository to GitHub (`.gitignore` excludes `node_modules`, `dist`, and `.env`).
2. Create a new **Web Service** on Render connected to your GitHub repository:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `NODE_ENV=production`
     - `VITE_GOOGLE_MAPS_API_KEY=<your-restricted-google-maps-api-key>`
     - `VITE_CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>` (recommended for persistent media storage on Render)
     - `VITE_CLOUDINARY_UPLOAD_PRESET=<your-unsigned-upload-preset>`
3. Add your Render domain to **Firebase Console → Authentication → Settings → Authorized domains** and to your Google Maps API key HTTP referrer restrictions.
