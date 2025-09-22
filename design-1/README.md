# Code Asthram - Design 1: Clean SaaS / Enterprise

This directory contains the source code for the "Clean SaaS / Enterprise" design variant of the Code Asthram landing page.

## About This Design

- **Aesthetic:** Minimal, whitespace-heavy, and professional.
- **Color Palette:** Neutral grays with a primary Indigo accent.
- **Key Features:** Subtle micro-interactions, smooth reveals, and a sticky glassmorphism header.
- **Target Audience:** School administrators and enterprise clients.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  Navigate to this directory:
    ```bash
    cd design-1
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Running Tests

To run the unit tests with Vitest:

```bash
npm run test
```

## Building for Production

To create a production-ready build of the application:

```bash
npm run build
```

The output files will be generated in the `dist/` directory.

## Deployment

This Vite application is ready for deployment on platforms like Vercel, Netlify, or any static site host.

### Deploying with Vercel/Netlify

1.  Push your code to a Git repository (GitHub, GitLab, etc.).
2.  Import the project into your Vercel or Netlify dashboard.
3.  Set the **Root Directory** to `design-1`.
4.  Configure the build settings:
    - **Build Command:** `npm run build`
    - **Output Directory:** `dist`
5.  Deploy! The platform will automatically build and deploy your site.
