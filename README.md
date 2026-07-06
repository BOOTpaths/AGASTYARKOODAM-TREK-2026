# BOOTpaths | Agasthyarkoodam Trek 2026

Welcome to the **BOOTpaths Agasthyarkoodam Trek 2026 (Off-Season Special)** project repository! This is an immersive, high-converting, and responsive single-page landing website built for BOOTpaths to promote the exclusive 3-day wilderness trek to the sacred Agasthyarkoodam peak in the Western Ghats.

---

## 🏔️ Project Overview

This web application serves as a landing page for outdoor enthusiasts who want to join BOOTpaths on a trek inside the protected **Agasthyamalai Biosphere Reserve** (Kerala, India). The site includes comprehensive information about the trek, packages, rules, batch schedules, and an interactive image gallery.

---

## 🛠️ Technology Stack

The project is built entirely on a modern, high-performance **Vanilla Web Stack** to ensure fast load times, excellent search engine optimization (SEO), and smooth CSS transitions.

- **Structure**: Semantic [HTML5](file:///d:/BOOTPATHS/sooraj_AG-trek/Agasthyarkoodam%20-%201/index.html)
- **Styling**: Vanilla [CSS3](file:///d:/BOOTPATHS/sooraj_AG-trek/Agasthyarkoodam%20-%201/style.css) (custom glassmorphism, responsive grid layouts, custom properties, and premium dark/natural forest aesthetics)
- **Interactions**: Vanilla [JavaScript ES6+](file:///d:/BOOTPATHS/sooraj_AG-trek/Agasthyarkoodam%20-%201/script.js) (no external frameworks or heavy libraries)
- **Typography & Icons**: Google Fonts (*Outfit* and *Inter*) and FontAwesome (v6.4.0)
- **Official Sports Partner**: Decathlon Kottayam

---

## 💡 Key Features

### 1. Interactive 3-Day Trail Map
A timeline navigation widget that lets users click through each day of the 50 km wilderness trail:
- **Day 1**: Bonacaud to Athirumala Base Camp (~17 km)
- **Day 2**: Athirumala to Peak Summit & Back (~16 km)
- **Day 3**: Athirumala Base Camp to Bonacaud (~17 km)
Each day displays key milestones, terrain details, difficulty levels, and a visual spotlight.

### 2. Live Gear Checklist (Decathlon Kottayam Partnered)
An interactive checklist to help trekkers prepare for the demanding trek. It features:
- Core items like ergonomic backpacks, waterproof boots, and LED headlamps.
- A **live progress tracker** that updates dynamically (e.g., "3/8 items ready") with visual success styling once 100% completed.

### 3. Month Batch Selector
A tabbed grid displaying available trek batches across four months (September, October, November, and December 2026). It showcases:
- Real-time status badges (`Open`, `Filling Fast`, `Almost Full`).
- Direct integration links for pre-registration Google Forms per month.

### 4. Guided vs. Forest Packages
A clear comparison card layout highlighting what is included/excluded in the two main packages:
- **BOOTpaths Guided Expedition** (Accompanied by a certified Team Leader, insurance coverage, and support).
- **Forest Guided Expedition** (Standard Kerala Forest Department guides).

### 5. Smart WhatsApp Inquiry Form
A validation-supported inquiry form. When a user submits their details (Name, Phone, Email, and Message), the form:
- Validates inputs client-side (checks for Indian phone pattern and email regex).
- Dynamically generates a pre-filled WhatsApp message.
- Redirects the user directly to the booking coordinator's WhatsApp (`+919446102200`) to finalize their booking.

### 6. Interactive Gallery & Lightbox
A filterable photo gallery page ([gallery.html](file:///d:/BOOTPATHS/sooraj_AG-trek/Agasthyarkoodam%20-%201/gallery.html)) where users can filter photographs by:
- Trail Paths
- Flora & Fauna
- Summit Views
Clicking any image opens a premium **Lightbox Modal** with full-screen navigation (Previous/Next) and detailed captions. It supports mouse navigation, click-away closing, and keyboard controls (Arrow keys and Escape).

---

## 📁 Repository Structure

```
📂 Agasthyarkoodam - 1/
├── 📂 Assets/                 # Image assets (logos, gallery, and background photos)
├── 📄 index.html             # Main single-page landing site
├── 📄 gallery.html           # Photo gallery and Lightbox viewer
├── 📄 style.css              # Custom styles, transitions, and layout configurations
├── 📄 script.js              # Application logic (ScrollSpy, form, checklist, etc.)
└── 📄 README.md              # Project documentation (this file)
```

---

## 🚀 How to Run Locally

Since this is a lightweight static project, you can run it directly:

1. **Direct browser opening**: Double-click [index.html](file:///d:/BOOTPATHS/sooraj_AG-trek/Agasthyarkoodam%20-%201/index.html) or run it using a local live server extension (e.g., VS Code Live Server).
2. **Using python server**:
   ```bash
   python -m http.server 8000
   ```
   Then navigate to `http://localhost:8000`.

---

## 📋 Strict Guidelines Highlights

- **Eco-consciousness**: Strict plastic counting is enforced at the Bonacaud Forest Station. All plastic items are tracked.
- **Medical Fitness**: A physical fitness certificate signed by a practitioner within 15 days of the trek is mandatory.
- **Safety**: No alcohol, smoking, or night trekking. Authorized guide escort is mandatory.
- **Age limit**: Minimum 14 years.
