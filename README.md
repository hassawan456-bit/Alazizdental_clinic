# Al Aziz Dental Clinic website

A responsive, frontend-only one-page dental clinic website built with React, Vite, Tailwind CSS, JavaScript and Lucide icons. Appointment requests are prepared as WhatsApp Click-to-Chat messages; the patient must press Send in WhatsApp, and the clinic must confirm the visit. The form does not save data in this site.

## Project structure

- `src/components/` contains the header, each page section, footer and floating WhatsApp contact button.
- `src/config/clinicConfig.js` is the single place for editable clinic details and the WhatsApp Click-to-Chat helper.
- The **Our dentists** and **Results** menu items open separate page views. Dentist profiles and before/after entries are managed in `clinicConfig.js`.
- The Online Consultation section prepares a WhatsApp inquiry; the clinic confirms the time and details directly.
- `src/App.jsx` composes the page; `src/main.jsx` starts the React app; `src/index.css` contains responsive styling and Tailwind directives.
- `public/images/` is the destination for clinic or licensed stock photography. See its README for the expected filenames.

## Install and run

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production build, run `npm run build`; preview it locally with `npm run preview`.

## Update clinic details

Clinic address, listed hours, map link, call number, and email are in `src/config/clinicConfig.js`. `phone` is the listed call number; `whatsappNumber` is the separate WhatsApp number supplied by the clinic. The public hours are Monday–Thursday and Saturday–Sunday, 2–4 PM and 8–10 PM; Friday is closed. Edit these values in the config if the listing changes.

`whatsappDefaultMessage` is the message prefilled for visitors when they click a general WhatsApp link. `whatsappBusinessAutoReply` is the suggested greeting text for the clinic to set in the WhatsApp Business app. A website Click-to-Chat link cannot send an automatic reply from the clinic; enable that reply in WhatsApp Business under **Business tools → Greeting message**.

Dentist profiles are in the `dentists` list in `src/config/clinicConfig.js`. Dr. Azhar M. Aziz's portrait is `public/images/dr-azhar-m-aziz.jpg`; Dr. M. Hassan Khursheed's portrait is `public/images/dr-m-hassan-khursheed.jpg`. Edit verified profile details in the config as needed.

Treatment titles, descriptions, comparison images and source/license credits are in the `smileResults` list in `src/config/clinicConfig.js`. The Results page currently uses licensed external examples and labels them as third-party cases, not Al Aziz Dental Clinic patients. Replace them with clinic-approved patient photos when available, retaining patient permission and updating the visible source note.

Sample testimonials are explicitly labeled and should only be replaced with real reviews used with permission.

## Replace images

Replace the temporary photos in `public/images/` with optimized clinic photographs, retaining the existing filenames. Update the `logo` path in `src/config/clinicConfig.js` if you add a branded logo. Keep useful alt text, use a consistent crop, and retain lazy loading for below-the-fold photos. The current images are locally served Unsplash placeholders; the dentist portrait and clinic scenes should be replaced with approved clinic images before launch.

## Deploy on Cloudflare Pages

1. Push this project to a Git repository and connect it in Cloudflare Pages.
2. Choose **Vite** (or use the custom settings): build command `npm run build`, output directory `dist`.
3. Use Node.js 18 or newer for the build environment. No environment variables or server-side functions are required.
4. Deploy and check the published page, especially the clinic WhatsApp number and contact links.
