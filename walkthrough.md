
# Astro + React + Framer Motion Conversion

I have successfully converted your React application into a modern Astro project.

## Changes Made

1.  **Project Initialization**: Created a new Astro project with React and Tailwind CSS integrations.
2.  **Dependencies**: Installed `framer-motion`, `lucide-react`, `clsx`, and `tailwind-merge`.
3.  **Component Refactoring**:
    *   Split the large `App` component into smaller, manageable components in `src/components/`:
        *   `Navigation.jsx`
        *   `Hero.jsx`
        *   `SpacesMap.jsx`
        *   `SpaceCard.jsx`
        *   `TeachersFlow.jsx`
        *   `PricingAndBooking.jsx`
        *   `Footer.jsx`
        *   `App.jsx` (Main container)
    *   Extracted data to `src/data/index.js`.
4.  **Framer Motion Integration**:
    *   Added page transitions using `AnimatePresence` in `App.jsx`.
    *   Added entrance animations to `Hero`, `SpacesMap`, and `TeachersFlow`.
    *   Added hover effects to buttons and cards.
    *   Added a "blob" animation in the background using `framer-motion` and custom CSS.
5.  **Styling**:
    *   Moved custom CSS (animations, fonts) to `src/styles/custom.css`.
    *   Updated `src/styles/custom.css` to use Tailwind v4 syntax (`@import "tailwindcss";`).
    *   Ensured dynamic Tailwind classes work by creating a `Safelist` component that forces Tailwind to generate the necessary classes.

## How to Run

1.  **Install dependencies** (if not already done):
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Project Structure

*   `src/pages/index.astro`: The main entry point. It mounts the React `App` component.
*   `src/components/`: Contains all React components.
*   `src/data/`: Contains the static data.
*   `src/styles/`: Contains global styles.

Enjoy your new high-performance Astro app!
