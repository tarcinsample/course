# Code Asthram - Design 2: Playful & Gamified

This directory contains the source code for the "Playful & Gamified" design variant of the Code Asthram landing page.

## About This Design

- **Aesthetic:** Bright, colorful, and engaging, with rounded shapes and energetic animations.
- **Color Palette:** Saturated and vibrant primary colors (bright blue, orange, pink).
- **Key Features:** Animated characters/stickers, bouncy interactions, and gamification visuals.
- **Target Audience:** Kids, parents, and coding competitions.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  Navigate to this directory:
    ```bash
    cd design-2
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
3.  Set the **Root Directory** to `design-2`.
4.  Configure the build settings:
    - **Build Command:** `npm run build`
    - **Output Directory:** `dist`
5.  Deploy! The platform will automatically build and deploy your site.
