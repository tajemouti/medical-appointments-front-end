<a name="readme-top"></a>

<div align="center">
  <img src="public/brand/ajrass-logo-3d.svg" alt="Ajrass Brand Logo" width="120" />
  <h1>Health Clinic</h1>
  <p><strong>React 18 + Redux Toolkit + Tailwind CSS + Leaflet OpenStreetMap &bull; Trilingual (EN / FR / AR RTL) &bull; OpenFDA &amp; NIH Medical Reference &bull; AI Care Navigator &bull; PWA</strong></p>
</div>

---

# 📗 Table of Contents

- [📖 About the Project](#about-project)
  - [🛠 Built With](#built-with)
    - [Tech Stack](#tech-stack)
    - [Key Features](#key-features)
  - [🚀 Live Demo](#live-demo)
  - [Kanban Board](#kanban-board)
- [💻 Getting Started](#getting-started)
  - [Setup](#setup)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Usage](#usage)
  - [Run tests](#run-tests)
  - [Back-end API Project](#back-end)
- [👥 Authors](#authors)
- [🔭 Future Features](#future-features)
- [🤝 Contributing](#contributing)
- [⭐️ Show your support](#support)
- [🙏 Acknowledgements](#acknowledgements)
- [📝 License](#license)

# 📖 Health Clinic <a name="about-project"></a>

**Health Clinic** is the modern React + Redux Toolkit front-end application for the **Health Clinic** medical appointments platform. Styled with the **Clinical Serenity** design system (Porcelain, Medical Teal & Vital Coral, plus **Night Shift Clinic** dark mode), it connects to the Ruby on Rails 7.2 API to deliver a trilingual (`EN` / `FR` / `عربي` RTL) specialist directory, interactive **Leaflet OpenStreetMap** clinic locations, verified patient reviews, a live-slot appointment booking wizard, `.ics` calendar export, real **OpenFDA** & **NIH ClinicalTables** medical reference lookups, an **AI Care Navigator**, a Render cold-start wake-up loader, and full PWA support.

## 🛠 Built With <a name="built-with"></a>

### Tech Stack <a name="tech-stack"></a>

- **React 18 & Redux Toolkit**
- **Tailwind CSS** (Light & Night Shift Clinic Dark Mode)
- **Leaflet + OpenStreetMap**
- **Progressive Web App (Manifest + Service Worker)**

### Key Features <a name="key-features"></a>

- **Editorial Medical Home & Specialist Directory:** Live clinic stats, 1-click Demo Patient login, trilingual search, specialty/city/fee/rating filters, sort controls, and bundled high-resolution doctor portraits.
- **Rich Doctor Profile + Interactive Clinic Map + Reviews:** Experience, languages, consultation duration, Leaflet clinic map, and verified patient reviews with live rating updates.
- **Smart Appointment Booking Wizard & Dashboard:** Live available time slots (double-booking protected), In-Person / Telehealth mode, Upcoming/Past/Cancelled tabs, inline Reschedule modal, Cancel, and 1-click `.ics` calendar export.
- **Health Reference Hub (OpenFDA & NIH):** Real-time medication label and medical condition lookup via the Rails API proxy.
- **AI Care Navigator:** Symptom analysis with NIH condition suggestions, specialty routing, urgency badge, and matched specialists.
- **Full Trilingual (`EN` / `FR` / `AR` RTL) + Direct Swagger API Explorer Link.**

## 🚀 Live Demo <a name="live-demo"></a>

- [Live Demo Link](https://tajemouti-health-clinic.netlify.app/)

## Kanban Board <a name="kanban-board"></a>

- Kanban board [Link](https://github.com/users/tajemouti/projects/2/).
- Kanban board initial state [screenshots](https://drive.google.com/drive/folders/11Uh-CsI_r65uAamgyMZMkqwdepEgTCUx?usp=sharing).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 💻 Getting Started <a name="getting-started"></a>

### Setup <a name="setup"></a>

Clone this repository:

```bash
git clone https://github.com/tajemouti/medical-appointments-front-end.git
cd medical-appointments-front-end
```

You can also clone the back-end API project:

```bash
git clone https://github.com/tajemouti/medical-appointments-back-end.git
```

### Prerequisites <a name="prerequisites"></a>

- Node.js 18+
- npm

### Install <a name="install"></a>

```bash
cp .env.example .env
npm install --legacy-peer-deps
```

### Usage <a name="usage"></a>

```bash
npm start
```

### Run tests <a name="run-tests"></a>

```bash
npm test -- --watchAll=false
npm run lint
npm run build
```

### Back-end API Project <a name="back-end"></a>

Back-end API project [link](https://github.com/tajemouti/medical-appointments-back-end).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 👥 Authors <a name="authors"></a>

- GitHub: [@Shah](https://github.com/shahzaman900)
- GitHub: [@Wonde](https://github.com/wacoo)
- GitHub: [@Enoch](https://github.com/Bettenoch)
- GitHub: [@Ajrass](https://github.com/tajemouti) — Portfolio: [ajrass.vercel.app](https://ajrass.vercel.app)

## 🔭 Future Features <a name="future-features"></a>

- **Enhanced Patient Health Records**
- **Live Telehealth Video Rooms**
- **Push Appointment Reminders**

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🤝 Contributing <a name="contributing"></a>

Contributions, issues, and feature requests are welcome!

Feel free to check the [issues page](../../issues/).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## ⭐️ Show your support <a name="support"></a>

Kindly give this project a star if you like it.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🙏 Acknowledgments <a name="acknowledgements"></a>

We would like to thank [Murat Korkmaz](https://www.behance.net/muratk) for the original [Design](https://www.behance.net/gallery/26425031/Vespa-Responsive-Redesign) on Behance.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 📝 License <a name="license"></a>

This project is [MIT](/LICENSE) licensed.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
