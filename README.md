# Idea Sculptor

Transform rough website ideas into clear, detailed, build-ready prompts with AI-powered assistance.

## About

Idea Sculptor is an intelligent web application that helps users articulate and refine their website concepts. Instead of struggling with vague ideas, users can describe their vision in simple terms, and the application uses AI to enhance, structure, and transform it into a comprehensive, developer-ready prompt that can be directly used for implementation.

## Features

- **AI-Powered Enhancement** - Refine website ideas into detailed, structured prompts using advanced AI
- **Bilingual Support** - Full English and Arabic interface with automatic RTL (Right-to-Left) text direction
- **Real-time Feedback** - Instant visual feedback with typing animations and toast notifications
- **Responsive Design** - Beautiful, modern UI that works seamlessly on desktop and mobile devices
- **Dark Theme** - Eye-friendly dark mode with glassmorphism design
- **Skeleton Loading** - Smooth loading states while processing requests
- **Type-Safe** - Built with TypeScript for enhanced development experience

## Tech Stack

**Frontend Framework & Build:**
- [React](https://react.dev/) 18.3.1 - Modern UI library
- [TypeScript](https://www.typescriptlang.org/) 5.8.3 - Type-safe JavaScript
- [Vite](https://vitejs.dev/) 5.4.19 - Lightning-fast build tool
- [React Router](https://reactrouter.com/) 6.30.1 - Client-side routing

**UI & Styling:**
- [Tailwind CSS](https://tailwindcss.com/) 3.4.17 - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Accessible React components
- [Radix UI](https://www.radix-ui.com/) - Primitive accessible components
- [Lucide React](https://lucide.dev/) - Beautiful icon library

**Form & Validation:**
- [React Hook Form](https://react-hook-form.com/) 7.61.1 - Efficient form handling
- [Zod](https://zod.dev/) 3.25.76 - TypeScript-first schema validation

**State & Data Management:**
- [TanStack React Query](https://tanstack.com/query/latest) 5.83.0 - Server state management
- React Context API - Local state management

**Utilities & UI Enhancements:**
- [Sonner](https://sonner.emilkowal.ski/) 1.7.4 - Toast notifications
- [Embla Carousel](https://www.embla-carousel.com/) 8.6.0 - Carousel component
- [Recharts](https://recharts.org/) 2.15.4 - Chart library
- [next-themes](https://github.com/pacocoursey/next-themes) 0.3.0 - Theme management
- [date-fns](https://date-fns.org/) 3.6.0 - Date utilities
- [clsx](https://github.com/lukeed/clsx) & [tailwind-merge](https://github.com/dcastil/tailwind-merge) - CSS utilities

**Development & Code Quality:**
- [ESLint](https://eslint.org/) 9.32.0 - Code linting
- [TypeScript ESLint](https://typescript-eslint.io/) - TypeScript linting rules
- [PostCSS](https://postcss.org/) 8.5.6 - CSS transformation

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or [Bun](https://bun.sh/) package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd idea-sculptor
```

2. Install dependencies:
```bash
npm install
# or with Bun:
bun install
```

3. Configure environment variables:

Create a `.env.local` file in the project root:
```env
VITE_API_URL=http://localhost:3000/api
```

Replace `http://localhost:3000/api` with your actual backend API URL.

### Development

Start the development server:
```bash
npm run dev
# or with Bun:
bun run dev
```

The application will be available at `http://localhost:5173` (or the port displayed in your terminal).

### Building for Production

Build the application:
```bash
npm run build
# or with Bun:
bun run build
```

Preview the production build locally:
```bash
npm run preview
# or with Bun:
bun run preview
```

## Project Structure

```
idea-sculptor/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── hero/         # Main section components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── IdeaInput.tsx
│   │   │   ├── ResultCard.tsx
│   │   │   ├── SubmitButton.tsx
│   │   │   ├── ResultSkeleton.tsx
│   │   │   └── BackgroundEffects.tsx
│   │   ├── ui/           # shadcn/ui components (40+ reusable components)
│   │   ├── LanguageSwitcher.tsx
│   │   └── NavLink.tsx
│   ├── pages/            # Page components
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── contexts/         # React Context providers
│   │   └── LanguageContext.tsx
│   ├── services/         # API communication
│   │   └── promptService.ts
│   ├── lib/              # Utility functions
│   │   ├── translations.ts   # i18n translations
│   │   ├── rtlDetector.ts    # RTL direction detection
│   │   └── utils.ts          # General utilities
│   ├── hooks/            # Custom React hooks
│   ├── App.tsx           # Main application component
│   ├── App.css           # App-specific styles
│   ├── index.css         # Global styles
│   └── main.tsx          # React DOM entry point
├── index.html            # HTML entry point
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── eslint.config.js      # ESLint configuration
├── components.json       # shadcn/ui configuration
└── package.json          # Project dependencies
```

## API Integration

The application communicates with a backend API for AI-powered idea enhancement:

**Endpoint:** `POST /api/improve-idea`

The API URL is configured via the `VITE_API_URL` environment variable. See [promptService.ts](src/services/promptService.ts) for implementation details.

## Internationalization (i18n)

The application supports multiple languages with automatic text direction handling:

- **English (en)** - LTR (Left-to-Right)
- **Arabic (ar)** - RTL (Right-to-Left)

Language switching is handled through the [LanguageContext](src/contexts/LanguageContext.tsx). Translations are defined in [lib/translations.ts](src/lib/translations.ts).

## Code Quality

The project uses ESLint for code linting and quality assurance:

```bash
npm run lint
# or with Bun:
bun run lint
```

## Scripts

Available npm scripts:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

Modern browsers with ES2020+ support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is built with [Lovable](https://lovable.dev/).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
