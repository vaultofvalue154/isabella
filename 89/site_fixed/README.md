# CallAMedic

CallAMedic is a front-end prototype for a Ghana-based home healthcare platform. It connects patients with verified healthcare professionals, home visits, pharmacies, laboratories, and personal medical records.

The project is intentionally built with plain HTML, CSS, and JavaScript so it can be opened, demonstrated, and customized without a framework or build process.

## Project structure

```text
CallAMedic/
 index.html            # Home page and service overview
 about.html            # Human-centered project background and values
 booking.html          # Home-visit booking workflow
 pharmacy.html         # Medication catalogue and shopping cart
 labs.html             # Laboratory registration and directory
 professionals.html    # Healthcare professional application form
 records.html          # Patient records, history, complaints, and help
 contact.html           # Contact form and support pathways
 C-A-MEDIC.html        # Legacy all-in-one entry page
 styles.css             # Shared design system and responsive styles
 app.js                 # Shared application logic and demo data
 README.md              # Project documentation
```

## Page guide

### `index.html`

The landing page introduces CallAMedic and contains:

- The main healthcare value proposition
- The verification and credentialing explanation
- Featured healthcare professionals
- Patient testimonials and review content
- Calls to action linking to booking, pharmacy, laboratories, and professional registration

### `booking.html`

The booking page contains the home-visit flow. A user can select a service, choose a date and time, enter contact information, describe their care needs, and review the booking summary.

### `about.html`

The About page explains the human reason for the project: families need a clearer, less stressful way to find healthcare. It introduces the project values of listening, visible trust, local care, and simple next steps.

### `pharmacy.html`

The pharmacy page provides a searchable medicine catalogue with category filters. The front-end also includes:

- Add-to-cart interactions
- Cart quantity updates
- Prescription-required indicators
- Product image upload previews
- Checkout and payment modal screens
- Order tracking UI

### `labs.html`

The laboratories page contains the laboratory directory and registration workflow. A laboratory can provide its name, contact details, location, license information, services, logo, and supporting documents.

### `professionals.html`

The professional application page allows a healthcare worker to submit a profile, contact details, qualifications, service areas, availability, profile photo, and supporting documents.

### `records.html`

The records page is the patient dashboard. It includes profile information, appointment history, pharmacy order history, medical records, complaints, FAQs, and support tickets.

### `contact.html`

The Contact page gives patients, families, professionals, and laboratories a friendly route to ask for help. Its form uses browser-required validation and JavaScript feedback after submission.

## DIPT006 requirement coverage

The website is organized to match the semester project outline:

| Requirement | Where it is demonstrated |
|---|---|
| Five or more connected pages | Home, About, Booking, Pharmacy, Labs, Professionals, Records, and Contact |
| Semantic HTML5 structure | `header`, `nav`, `main`, `section`, `article`, `form`, and `footer` elements |
| Consistent navigation | Shared navigation and footer links across the main pages |
| External CSS | `styles.css` |
| Responsive design | Flexible grids, mobile navigation styles, and responsive breakpoints in `styles.css` |
| Functional form | Booking, professional, laboratory, records, review, and contact forms |
| JavaScript interaction | Mobile menu, routing, filtering, cart, validation, previews, modals, and feedback messages |
| Relevant content | Healthcare service cards, medicine catalogue, provider profiles, laboratory cards, forms, lists, and testimonials |
| Accessibility basics | Page titles, descriptions, labels, required fields, button controls, status messages, and image alternative text |
| Organized files | Separate HTML pages with shared `styles.css` and `app.js` |

The project also demonstrates optional enhancement ideas from the outline, including search, filtering, shopping-cart simulation, booking functionality, sign-in UI, order tracking, and medical-record UI.

## Human-centered design choices

The interface was revised to sound like a service speaking to patients and families rather than a software product speaking to developers. The copy uses plain language, acknowledges that healthcare can be stressful, and explains what a person can do next. The About page explains the people-centered motivation, while the Contact page gives users a clear place to ask for help instead of forcing them to navigate alone.

## How the multi-page setup works

Each HTML page contains the shared navigation, page sections, modals, and footer. The `data-page` attribute on the `<body>` element identifies the active page:

```html
<body class="grain" data-page="booking">
```

The shared CSS uses that value to display only the relevant workspace:

```css
body[data-page="booking"] #tab-booking {
  display: block;
}
```

The shared JavaScript uses the same value to highlight the correct navigation item and route buttons to the appropriate HTML file. This keeps the visual system and interactions consistent across pages while allowing each page to have its own URL.

## Shared CSS: `styles.css`

`styles.css` contains:

- Color variables for the teal, brick, gold, paper, and ink palette
- Typography definitions and font-family helpers
- Navigation and responsive mobile menu styles
- Buttons, cards, forms, modals, badges, tables, and notifications
- Home page sections and dashboard layouts
- Pharmacy, booking, laboratory, and professional application components
- Responsive breakpoints for smaller screens
- Page-specific visibility rules based on `data-page`

The main color variables are defined near the top of the file in `:root`. To rebrand the prototype, update those variables rather than searching through every component.

## Shared JavaScript: `app.js`

`app.js` is a browser-side script with no external JavaScript dependencies. It is responsible for:

- Page navigation and route mapping
- Mobile navigation menu behavior
- Rendering professionals, laboratories, medicines, reviews, FAQs, and records
- Pharmacy search and category filtering
- Shopping cart operations and checkout UI
- Sign-in, sign-up, profile, and sign-out demo flows
- Booking form interactions
- Professional and laboratory application forms
- Image and document preview handlers
- Medical record and complaint submission UI
- Toast notifications, success dialogs, tracking dialogs, and payment dialogs

The route map is defined inside `switchTab()`:

```js
const pageMap = {
  home: 'index.html',
  booking: 'booking.html',
  pharmacy: 'pharmacy.html',
  labs: 'labs.html',
  apply: 'professionals.html',
  records: 'records.html'
};
```

If a new page is added, it should be added to this map and to the page-visibility selectors in `styles.css`.

## Demo data and state

The prototype uses JavaScript arrays and browser storage rather than a backend database. Demo data includes medicines, healthcare professionals, laboratories, reviews, FAQs, bookings, orders, and medical records.

Some interactions persist data in `localStorage`, allowing a user to refresh the page and retain parts of the demo session. Other values exist only in memory and are cleared when the page is closed or refreshed.

This behavior is suitable for a presentation prototype, but it is not suitable for real patient data.

## Running the project

### Option 1: Open directly

Double-click `index.html` to open the project in a browser. Most UI features will work, although browsers can apply restrictions to some file-upload or local-storage behavior when pages are opened with a `file://` URL.

### Option 2: Use a local server

From the project directory, run:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

Using a local server is recommended because it behaves more like a deployed website and makes page-to-page navigation more reliable.

## Customization guide

### Change the brand

1. Update the brand name and logo markup in the navigation section of each HTML page.
2. Update the color variables at the top of `styles.css`.
3. Update the page titles and metadata in each `<head>` section.
4. Replace or remove the Google Fonts import if a different typography system is required.

### Add a medicine

Find the medicines data array in `app.js` and add another object with the same fields as the existing medicines. The renderer uses fields such as name, generic name, category, price, stock, description, icon, and prescription status.

### Add a professional or laboratory

Add an object to the relevant demo data array in `app.js`. The existing render functions will create the corresponding cards when the page loads.

### Add a new page

1. Copy an existing HTML page and update its title and `data-page` value.
2. Add the new page ID to the visibility selectors in `styles.css`.
3. Add the page route to `pageMap` in `app.js`.
4. Add a navigation item and footer link.
5. Add a short description to this README.

## Accessibility and responsive behavior

The prototype includes semantic headings, labels for many form fields, keyboard-friendly buttons, responsive layouts, and a mobile navigation menu. When extending the project:

- Keep form labels associated with their inputs.
- Use descriptive `alt` text for meaningful images.
- Preserve visible focus states.
- Do not rely on color alone to communicate errors or status.
- Test layouts at mobile, tablet, and desktop widths.

## Production work still required

This project is a UI prototype and requires a backend before real use. A production implementation would need:

- Secure authentication and session management
- A database for users, professionals, bookings, medicines, orders, laboratories, and records
- Server-side validation for every form
- Role-based permissions for patients, professionals, laboratories, pharmacists, and administrators
- Encrypted medical-record storage and secure document uploads
- Payment-provider integration with server-side verification
- Appointment availability and scheduling logic
- Email/SMS/WhatsApp notifications
- Audit logs and monitoring
- HTTPS, rate limiting, backups, and security testing
- Compliance review for applicable Ghanaian healthcare and privacy requirements

Never use the current local-storage demo state to store real patient information, prescriptions, identity documents, or payment details.

## Troubleshooting

### A page looks blank

Check that the page has the correct `data-page` value and that the matching selector exists in `styles.css`.

### Buttons do not work

Confirm that `app.js` is loaded immediately before `</body>` and that the browser console does not report a JavaScript error.

### Styles are missing

Confirm that `styles.css` is in the same directory as the HTML files and that the page contains:

```html
<link rel="stylesheet" href="styles.css">
```

### Navigation does not change pages

Run the project through a local server and make sure the filenames match the route map in `app.js` exactly.

## License and status

This is a student/concept prototype. It has no production backend and should be treated as a demonstration project until the security, privacy, infrastructure, and healthcare requirements above have been implemented.
