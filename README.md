# ADmyBRAND AI Suite 🚀

> Transform your advertising with AI-powered brand intelligence. Create, optimize, and scale your campaigns with data-driven insights and automated creative solutions.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://ai-saas-mauve-gamma.vercel.app/)

[![Next.js](https://img.shields.io/badge/Next.js-15.4.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## ✨ Overview

ADmyBRAND AI Suite is a modern SaaS landing page showcasing an AI-powered marketing tool. Built with cutting-edge web technologies, it features stunning visual design, smooth animations, and a comprehensive component library.

### 🎯 Key Features

- **🌟 Modern Landing Page**: Complete with hero, features, pricing, testimonials, and FAQ sections
- **🎨 2025 Design Trends**: Glassmorphism effects, subtle animations, and premium typography
- **📱 Mobile-First Responsive**: Flawless experience across all devices
- **⚡ Interactive Components**: 3D canvas animations, pricing calculator, and smooth scrolling
- **🧩 Reusable Component Library**: 12+ modular UI components
- **🎭 Advanced Animations**: Framer Motion powered scroll animations and micro-interactions
- **🔐 Authentication System**: Complete login/signup flow with 3D interactive background
- **📊 Dashboard Interface**: AI-powered marketing dashboard with real-time stats

## 🛠️ Tech Stack

### Core Technologies

- **[Next.js 15.4.5](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development
- **[Tailwind CSS 4.0](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Advanced animations and interactions

### 3D & Interactions

- **[Three.js](https://threejs.org/)** - 3D graphics and interactive canvas
- **[Lucide React](https://lucide.dev/)** - Beautiful SVG icons

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting and formatting
- **[PostCSS](https://postcss.org/)** - CSS processing
- **[pnpm](https://pnpm.io/)** - Fast, disk space efficient package manager

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/JaiSwarup/ai-saas
   cd ai-saas
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
ads/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public routes (landing page)
│   ├── (private)/         # Protected routes (dashboard)
│   ├── auth/              # Authentication pages
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── dashboard/         # Dashboard specific components
│   ├── layout/            # Layout components (Header, Footer)
│   ├── login/             # Authentication components
│   ├── sections/          # Landing page sections
│   └── ui/                # UI component library
├── config/                # Configuration files
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
└── public/                # Static assets
```

## 🧩 Component Library

### UI Components

- **Reveal** - Scroll-triggered animations
- **PricingCard** - Feature-rich pricing display
- **TemplateCard** - Campaign template showcase
- **TestimonialCard** - Customer review display
- **StackedTestimonials** - Layered testimonial layout

### Dashboard Components

- **Sidebar** - Animated navigation sidebar
- **DashboardHeader** - Dashboard top navigation
- **StatsCards** - Animated statistics display
- **MarketingAssistant** - AI chat interface
- **FinancialAssistant** - Financial AI helper

### Interactive Components

- **CubesCanvas** - 3D interactive background
- **Pricing Calculator** - Dynamic pricing tool
- **Contact Form** - Validated contact form (coming soon)

## 🎨 Design Features

### Visual Design

- **Glassmorphism Effects** - Modern glass-like UI elements
- **Gradient Backgrounds** - Dynamic color overlays
- **Typography Hierarchy** - Clear, readable font system
- **Micro-interactions** - Hover and click animations

### Animations

- **Scroll Animations** - Elements animate in on scroll
- **Page Transitions** - Smooth navigation between pages
- **3D Interactions** - Interactive Three.js canvas
- **Loading States** - Skeleton screens and spinners

## 📱 Responsive Design

- **Mobile-First Approach** - Optimized for mobile devices
- **Breakpoint System** - Tailored for all screen sizes
- **Touch Interactions** - Mobile-friendly gestures
- **Performance Optimized** - Fast loading on all devices

## 🔧 Development

### Available Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

### Customization

1. **Site Configuration** - Edit `config/siteConfig.ts`
2. **Styling** - Modify Tailwind config and global CSS
3. **Components** - Add new components in `components/` directory
4. **Content** - Update section data in component files

## 🚀 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com/):

1. **Connect your repository** to Vercel
2. **Configure build settings** (auto-detected)
3. **Deploy** with zero configuration

**Live Demo**: [Your Vercel Link Here](YOUR_VERCEL_LINK_HERE)

## 📈 Performance

- **Core Web Vitals** - Optimized for Google's performance metrics
- **Image Optimization** - Next.js automatic image optimization
- **Code Splitting** - Automatic bundle optimization
- **SEO Ready** - Meta tags and structured data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- AI-powered development workflow
- Open source community contributions

---

Built with ❤️ using Next.js, TypeScript, and modern web technologies.
