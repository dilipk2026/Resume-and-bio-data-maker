# CraftProfile Studio — Executive Resume & Marriage Biodata Builder

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Build](https://img.shields.io/badge/Setup-Zero%20Build%20Step-2ea44f?style=flat-square)
![Export](https://img.shields.io/badge/Export-PDF%20%7C%20DOC%20%7C%20JSON-2563eb?style=flat-square)

**CraftProfile Studio** is a zero-dependency, client-side web application for crafting print-ready **Professional Resumes** and **Marriage Biodata** documents. Built with a split-pane studio interface, it pairs live A4 (`210 × 297 mm`) previewing and multi-page overflow detection with one-click exports to **PDF**, **Microsoft Word (`.doc`)**, and **JSON**.

---

## Table of Contents

- [Highlights](#highlights)
- [Document Modes & Fields](#document-modes--fields)
- [Layouts, Palettes & Typography](#layouts-palettes--typography)
- [Photo Studio & Optimization](#photo-studio--optimization)
- [Export & Backup Matrix](#export--backup-matrix)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Privacy & Local Persistence](#privacy--local-persistence)
- [Browser Compatibility](#browser-compatibility)
- [Contributing & License](#contributing--license)

---

## Highlights

- **Tri-Mode Workspace**: Switch seamlessly between **Professional Resume**, **Marriage Biodata**, and **Cover Letter** without losing form state.
- **Multi-Profile Manager & Undo/Redo**: Create, rename, delete, and switch between multiple saved profiles in `localStorage`, with Undo/Redo history (`35` steps).
- **ATS Completeness Meter**: Live Resume readiness score (`0–100%`) checking contact info, summary, measurable metrics, education, and skills.
- **Multilingual Marriage Biodata**: Switch Biodata section & field labels between **English**, **हिन्दी (Hindi)**, **मराठी (Marathi)**, and **ગુજરાતી (Gujarati)**, with **Royal Corner Motifs**, **Kundali (Nadi / Gan)**, and extended family (*Mama*, *Grandparents*) fields.
- **Custom Sections, Grouped Skills & QR Code**: Add unlimited custom Resume sections, group skills by category (`Group: Skill1, Skill2`), and embed a scannable **QR Code** in any document.
- **Custom Color, Density & Photo Cropper**: Pick any custom primary color, adjust spacing density (**Compact / Balanced / Relaxed**), and zoom/pan crop photos interactively before embedding.
- **Live A4 Preview & Overflow Detection**: Real-time `210 × 297 mm` preview with `50%–130%` zoom, a `Fit` reset, a live page-count badge (`1 Page` / `2+ Pages (Overflow)`), and a non-printing dashed `297 mm` page-break guide.
- **3-Way Icon & Emoji Engine**:
  - **Crisp Vector Icons (Pro)** — Inline SVG icons for executive, ATS-friendly documents.
  - **Expressive Emojis** — Emoji accents across headers, contact items, and biodata rows.
  - **Minimal (Text Only)** — Pure typographic presentation.
  - Includes a mode-aware **Quick Copy Emoji** bar for pasting symbols into any field.
- **Dynamic Section Management**: Add, edit, remove, and reorder (`↑` / `↓`) **Work Experience**, **Education**, **Key Projects**, and **Siblings Details**.
- **Responsive Across All Devices**: Adapts from small phones (`320px+`) and tablets to ultrawide desktops (`1440px+`), with a sticky mobile **Edit Details / Live Preview** switcher and automatic A4 zoom-to-fit scaling.
- **Auto-Calculated Age**: Typing a Date of Birth in Marriage Biodata (`15 August 1997`, `15/08/1997`, `1997-08-15`, etc.) automatically computes and updates the **Age** field in real time.
- **Sample Data & Reset**: Load realistic sample profiles for either mode or clear the active form in one click.

---

## Document Modes & Fields

### Professional Resume
- **Personal & Contact**: Full Name, Professional Headline, Email, Phone, Location, LinkedIn / Portfolio URL, Executive Summary.
- **Work Experience**: Role / Title, Duration, Company, Key Achievements *(repeatable & reorderable)*.
- **Education**: Degree / Program, Institution, Year, Honors / GPA *(repeatable & reorderable)*.
- **Core Skills & Languages**: Comma-separated skills rendered as tags/pills, Certifications / Awards, and Languages.
- **Key Projects**: Project Title, Link / Reference, Summary *(repeatable & reorderable)*.

### Marriage Biodata
- **Header & Invocation**: Formal/sacred header presets (`|| श्री गणेशाय नमः ||`, `ॐ नमः शिवाय`, `☬ ੴ Ik Onkar ☬`, `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`, `With God's Grace`, or clean header) + customizable Document Title.
- **Personal Details**: Full Name, Date of Birth, Age, Time of Birth, Place of Birth, Height, Complexion, Blood Group, Mother Tongue, Religion / Caste, Gotra / Rashi / Nakshatra, Manglik Status, Diet / Lifestyle, Hobbies & Interests, and About / Introduction.
- **Education & Career**: Highest Qualification, Occupation / Designation, Organization, Annual Income, Work Location.
- **Family Background**: Father's Name & Occupation, Mother's Name & Occupation, repeatable & reorderable **Siblings Details** *(Relation, Marital Status, Name, Education / Occupation)*, and Family Type & Native Place.
- **Partner Preferences**: Expectations and preferred qualities.
- **Contact Details**: Contact Person, Phone Number, Email, Residential Address.

---

## Layouts, Palettes & Typography

| Mode | Layouts | Color Palettes |
| :--- | :--- | :--- |
| **Professional Resume** | • Executive Two-Column (Sidebar + Main)<br>• Classic ATS Single-Column | • Executive Navy<br>• Corporate Slate<br>• Deep Emerald<br>• Oxford Burgundy |
| **Marriage Biodata** | • Framed Traditional (Double-line border)<br>• Royal Corner Motifs<br>• Modern Editorial (Top-accented card) | • Royal Maroon & Gold<br>• Rose & Ivory<br>• Ivory & Sage<br>• Peacock Teal |
| **Cover Letter** | • Executive Letter (Matches Resume header & theme) | • Executive Navy • Corporate Slate<br>• Deep Emerald • Oxford Burgundy |

**Typography Options (9 Font Pairings):**
- **Modern Sans-Serif**: `Inter`, `Plus Jakarta Sans`, `Poppins`, `Lato`, `DM Sans`
- **Editorial & Formal Serif**: `Cormorant Garamond & Georgia`, `Playfair Display & Lora`, `Merriweather`, `EB Garamond`

---

## Photo Studio & Optimization

- **Three Ways to Add a Photo**:
  1. **Drag & Drop** — Drop any `PNG`, `JPG`, or `WEBP` directly onto the photo dropzone.
  2. **Upload from Device** — Click **Upload Photo** (or anywhere in the dropzone) to browse files.
  3. **Image URL / Link** — Paste an `http://` or `https://` image link and click **Use Link** (or press `Enter`).
- **Automatic Canvas Compression**: Uploaded and dropped local images are automatically resized to a maximum of `480 × 480 px` (`JPEG`, `0.86` quality) to keep `localStorage` usage and `.doc` exports lightweight.
- **Per-Mode Optional Toggle & Placement**: Enable or disable **Include Profile Photo (Optional)** independently for Resume and Marriage Biodata, and customize **Frame** (*Executive Rounded*, *Circular*, *Classic Portrait 3:4*) and **Position** (*Right* / *Left*).

---

## Export & Backup Matrix

| Format | Action | Details |
| :--- | :--- | :--- |
| **PDF (1-Click)** | **Download PDF** | Generates and downloads an A4 `.pdf` file via `html2pdf.js` (automatically falls back to the print dialog when offline). |
| **PDF (Vector Print)** | **Print** | Opens the browser print dialog with `@page { size: A4 portrait; margin: 0; }`. Select **Save as PDF** and enable **Background graphics**. |
| **Microsoft Word** | **Export DOC** | Downloads a UTF-8 `.doc` file with inline styles, table-based two-column/single-column layouts, embedded photo, and emojis (when enabled). |
| **JSON Profile** | **Save JSON / Load JSON** | Exports your complete workspace state to a `.json` file for backup or multi-profile switching, and restores it anytime. |

---

## Project Structure

```text
Resume and bio data maker/
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Actions workflow for automatic GitHub Pages deployment
├── index.html           # Studio layout, SEO/Open Graph meta, mode switcher, and forms
├── styles.css           # Responsive split-pane UI, A4 paper themes, mobile tabs, and @media print rules
├── app.js               # State management, live preview, image compression, auto-age, and exporters
├── .gitignore           # Ignored OS, editor, and build artifacts
├── LICENSE              # MIT License
└── README.md            # Documentation
```

---

## Quick Start

No package manager, bundler, or backend server is required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. **Launch locally**
   - Open `index.html` directly in your browser, **or**
   - Serve via any static HTTP server:
     ```bash
     python -m http.server 8000
     # or: npx serve .
     ```
3. Visit `http://localhost:8000` and start building your document.

> **Offline Note**: Google Fonts, `Lucide` icons, and `html2pdf.js` load via CDN when online, with graceful system-font and print-dialog fallbacks when offline.

---

## Deploying to GitHub Pages

This repository includes a preconfigured GitHub Actions workflow at `.github/workflows/deploy.yml` for zero-config hosting on **GitHub Pages**:

1. Push this project to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: CraftProfile Studio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow will run automatically and publish your live site at:
   `https://<your-username>.github.io/<your-repo-name>/`

---

## Privacy & Local Persistence

- **100% Client-Side**: All form inputs, photos, and exports are processed locally in your browser—no data is sent to any external server.
- **Auto-Save**: Changes are automatically persisted in `localStorage` under `craftprofile_studio_v2`.

---

## Browser Compatibility

Tested for modern evergreen browsers:
- Google Chrome / Microsoft Edge *(recommended for PDF printing)*
- Mozilla Firefox
- Apple Safari

---

## Contributing & License

Contributions, new themes, and layout improvements are welcome:
1. Fork the repository and create a feature branch (`git checkout -b feature/new-theme`).
2. Commit your changes and open a Pull Request.

Licensed under the [MIT License](LICENSE).
