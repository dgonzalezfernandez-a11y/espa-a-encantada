# España Encantada

An enchanting, illustrative web guide to the top tourist cities in Spain, showcasing the best places to eat, drink, and visit.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dgonzalezfernandez-a11y/espa-a-encantada)

## About The Project

España Encantada is a visually breathtaking, illustrative web guide designed to attract tourists to Spain's most vibrant cities. The application adopts a whimsical, hand-crafted aesthetic, using custom illustrations, sketchy graphics, and playful typography to create an immersive and memorable user experience.

The core of the application is a showcase of top cities like Barcelona, Madrid, and Seville. The homepage serves as a stunning visual portal, drawing users in with a large hero illustration and a grid of beautifully designed city cards. Each city has a dedicated detail page, elegantly organized with tabs for 'Eat', 'Drink', 'Visit', and 'Tours'. The entire site is bilingual, offering a seamless toggle between English and Spanish.

### Key Features

*   **Stunning Illustrative Design:** A unique, hand-crafted aesthetic that creates an immersive user experience.
*   **Comprehensive City Guides:** Explore top Spanish cities with curated recommendations for dining, drinks, sightseeing, and tours.
*   **Interactive UI:** Smooth animations, hover states, and micro-interactions that make browsing a delight.
*   **Bilingual Support:** Instantly switch between English and Spanish content with a single click.
*   **Fully Responsive:** A flawless experience across desktops, tablets, and mobile devices.
*   **Built for Performance:** Fast, lightweight, and optimized for a great user experience.

## Technology Stack

This project is built with a modern, high-performance tech stack:

*   **Framework:** [React](https://react.dev/)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **Routing:** [React Router DOM](https://reactrouter.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
*   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
*   **Animation:** [Framer Motion](https://www.framer.com/motion/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Deployment:** [Cloudflare Workers](https://workers.cloudflare.com/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have [Bun](https://bun.sh/) installed on your machine.

### Installation

1.  Clone the repository:
    ```sh
    git clone https://github.com/your-username/espana_encantada.git
    ```
2.  Navigate to the project directory:
    ```sh
    cd espana_encantada
    ```
3.  Install dependencies:
    ```sh
    bun install
    ```

## Development

To run the application in development mode, use the following command. This will start a local server, typically on `http://localhost:3000`.

```sh
bun dev
```

The server will automatically reload when you make changes to the source files.

### Building for Production

To create a production-ready build of the application, run:

```sh
bun build
```

This command bundles the application into the `dist` directory, optimized for deployment.

## Deployment

This project is configured for seamless deployment to Cloudflare Pages.

### Deploy via Wrangler CLI

1.  **Login to Cloudflare:**
    If you haven't already, log in to your Cloudflare account using Wrangler.
    ```sh
    npx wrangler login
    ```

2.  **Deploy the application:**
    Run the deploy script to build and deploy your application.
    ```sh
    bun deploy
    ```
    Wrangler will handle the build process and deploy the static assets and worker functions to your Cloudflare account.

### Deploy via Git

Alternatively, you can deploy directly from your GitHub repository.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dgonzalezfernandez-a11y/espa-a-encantada)

Click the button above to deploy this repository to Cloudflare Pages. You will be prompted to connect your GitHub account and configure the project.

## License

Distributed under the MIT License. See `LICENSE` for more information.