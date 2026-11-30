# CraftProfile Studio — Resume & Marriage Biodata Maker

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/Build-Zero%20Build%20Step-2ea44f?style=flat-square)
![Export](https://img.shields.io/badge/Export-PDF%20%7C%20DOC-2563eb?style=flat-square)

**CraftProfile Studio** is a zero-dependency, client-side web application for creating print-ready **Professional Resumes** and **Marriage Biodata** documents. It features a split-pane studio editor, live A4 (`210 × 297 mm`) preview, customizable layouts, color palettes, typography, vector SVG icons or expressive emojis, profile photo framing, and one-click exports to **PDF** and **Microsoft Word (`.doc`)**.

---

## Table of Contents

- [Key Features](#key-features)
- [Supported Modes & Fields](#supported-modes--fields)
- [Layouts, Themes & Typography](#layouts-themes--typography)
- [Exporting Documents (PDF & DOC)](#exporting-documents-pdf--doc)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Data Privacy & Persistence](#data-privacy--persistence)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)

---

## Key Features

- **Dual-Mode Document Studio**: Switch seamlessly between **Professional Resume** and **Marriage Biodata** from the top navigation bar without losing your data.
- **Real-Time A4 Preview**: Live `210 × 297 mm` paper preview with zoom controls (`50%` to `130%` and a quick `Fit` reset button).
- **3-Way Icon & Emoji System**:
  - **Crisp Vector Icons (Pro)** — Inline SVG icons for clean, executive, ATS-friendly documents.
  - **Expressive Emojis** — Full emoji indicators for section headers, contact details, and biodata rows.
  - **Minimal (Text Only)** — Pure typographic layout with no icons or emojis.
  - Includes a **Quick Copy Emoji** toolbar tailored to the active mode for pasting symbols into any custom text field.
- **Profile Photograph Upload & Framing**: Upload any image from your device (stored locally as a Base64 Data URL so it embeds cleanly in both PDF and `.doc` exports) and choose between **Executive Rounded**, **Circular**, or **Classic Portrait (3:4)** frames.
- **Dynamic Repeatable Sections**: Add, edit, remove, and reorder (`↑` / `↓`) **Work Experience**, **Education**, and **Key Projects** entries on the fly.
- **Instant Sample Data & Reset**: Load realistic sample profiles for either mode to explore layouts immediately, or reset the active form with one click.

---

## Supported Modes & Fields

### 1. Professional Resume
- **Personal & Contact**: Full Name, Professional Headline, Email, Phone, Location, LinkedIn / Portfolio URL, Executive Summary.
- **Work Experience**: Role / Title, Duration, Company, Key Achievements (repeatable & reorderable).
- **Education**: Degree / Program, Institution, Year, Honors / GPA (repeatable & reorderable).
- **Core Skills & Languages**: Comma-separated skills rendered as tags/pills, Certifications / Awards, and Languages.
- **Key Projects**: Project Title, Link / Reference, Summary (repeatable & reorderable).

### 2. Marriage Biodata
- **Header & Invocation**: Preset formal/sacred headers (e.g., `|| श्री गणेशाय नमः ||`, `ॐ नमः शिवाय`, `☬ ੴ Ik Onkar ☬`, `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`, `With God's Grace`, or clean header) + customizable Document Title.
- **Personal Details**: Full Name, Date of Birth, Age, Time of Birth, Place of Birth, Height, Complexion, Blood Group, Mother Tongue, Religion / Caste, Gotra / Rashi / Nakshatra, Manglik Status, Diet / Lifestyle, Hobbies & Interests, and About / Introduction.
- **Education & Career**: Highest Qualification, Occupation / Designation, Organization, Annual Income, Work Location.
- **Family Background**: Father's Name & Occupation, Mother's Name & Occupation, Siblings, Family Type & Native Place.
- **Partner Preferences**: Free-text expectations and preferred qualities.
- **Contact Details**: Contact Person, Phone Number, Email, Residential Address.

---

## Layouts, Themes & Typography

| Mode | Available Layouts | Color Palettes |
| :--- | :--- | :--- |
| **Professional Resume** | • Executive Two-Column (Sidebar + Main)<br>• Classic ATS Single-Column | • Executive Navy<br>• Corporate Slate<br>• Deep Emerald<br>• Oxford Burgundy |
| **Marriage Biodata** | • Framed Traditional (Double-line border)<br>• Modern Editorial (Top-accented card) | • Royal Maroon & Gold<br>• Rose & Ivory<br>• Ivory & Sage<br>• Peacock Teal |

**Typography Options:**
- `Inter` — Modern Sans-Serif
- `Plus Jakarta Sans` — Executive Geometric
- `Cormorant Garamond` + `Georgia` — Classic Editorial Serif

---

## Exporting Documents (PDF & DOC)

### Export PDF
1. Click **Export PDF** in the top-right studio bar.
2. The browser print dialog opens with a dedicated `@media print` A4 stylesheet (`@page { size: A4 portrait; margin: 0; }`) and an auto-generated filename (`Resume_<Name>` or `Marriage_Biodata_<Name>`).
3. Select **Save as PDF** as the destination and ensure **Background graphics** is checked so sidebar colors, borders, and theme accents render accurately.

### Export DOC (`.doc`)
1. Click **Export DOC** in the top-right studio bar.
2. The app generates a UTF-8 Word-compatible HTML document (`application/msword`) with inline styles, table-based layouts (preserving both two-column and single-column structures), embedded Base64 photo, and emojis (when enabled).
3. Your browser downloads `Resume_<Name>.doc` or `Marriage_Biodata_<Name>.doc`, which opens directly in Microsoft Word, LibreOffice Writer, or Google Docs.

---

## Project Structure

```text
Resume and bio data maker/
├── index.html   # Studio layout, mode switcher, appearance controls, and forms
├── styles.css   # Responsive split-pane UI, A4 paper themes, and @media print rules
├── app.js       # State management, live preview renderer, SVG/emoji engine, and PDF/DOC exporters
└── README.md    # Project documentation
```

---

## Getting Started

No package manager, bundler, or backend server is required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. **Open in browser**
   - Double-click `index.html`, or
   - Serve locally with any static file server:
     ```bash
     # Using Python
     python -m http.server 8000

     # Or using Node.js
     npx serve .
     ```
3. Visit `http://localhost:8000` in your browser and start creating your document.

> **Note**: Google Fonts (`Inter`, `Plus Jakarta Sans`, `Cormorant Garamond`) and `Lucide` editor UI icons load via CDN when online, with graceful system-font fallbacks when offline.

---

## Data Privacy & Persistence

- **100% Client-Side**: All form inputs, uploaded photographs, and generated exports are processed entirely in your browser. Nothing is uploaded to any external server.
- **Auto-Save**: Changes are automatically saved to your browser's `localStorage` under `craftprofile_studio_v2` so your work persists across page reloads.

---

## Browser Support

Works in all modern evergreen browsers:
- Google Chrome / Microsoft Edge (recommended for crisp PDF printing)
- Mozilla Firefox
- Apple Safari

---

## Contributing

Contributions, layout ideas, and theme suggestions are welcome:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/new-theme`).
3. Commit your changes (`git commit -m "Add new biodata theme"`).
4. Push to the branch (`git push origin feature/new-theme`) and open a Pull Request.

---

## License

This project is open source and available under the [MIT License](LICENSE).
