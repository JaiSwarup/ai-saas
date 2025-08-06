# Component Documentation

## 📚 Component Library Overview

ADmyBRAND AI Suite includes a comprehensive component library with 15+ reusable components organized by functionality.

## 🎨 UI Components (`components/ui/`)

### `Reveal.tsx`
**Purpose**: Scroll-triggered animation wrapper  
**Props**:
- `children`: React nodes to animate
- `className?`: Additional CSS classes
- `threshold?`: Intersection observer threshold (default: 0.1)
- `rootMargin?`: Observer root margin (default: "0px 0px -50px 0px")
- `triggerOnce?`: Whether to trigger animation only once (default: true)

**Usage**:
```tsx
<Reveal>
  <h1>This text will animate in on scroll</h1>
</Reveal>
```

### `PricingCard.tsx`
**Purpose**: Feature-rich pricing plan display  
**Props**:
- `title`: Plan name
- `description`: Plan description
- `price`: Price display
- `period`: Billing period
- `features`: Array of feature strings
- `buttonText`: CTA button text
- `buttonHref`: CTA button link
- `isPopular?`: Highlight as popular plan

### `TemplateCard.tsx`
**Purpose**: Campaign template showcase  
**Props**:
- `title`: Template name
- `description`: Template description
- `imageUrl`: Template preview image
- `imageAlt?`: Image alt text

### `TestimonialCard.tsx`
**Purpose**: Customer review display  
**Props**:
- `quote`: Customer testimonial text
- `author`: Customer name
- `role`: Customer job title
- `avatar`: Customer photo URL
- `rating`: Star rating (1-5)
- `isDraggable?`: Enable drag interactions

### `StackedTestimonials.tsx`
**Purpose**: Layered testimonial carousel layout  
**Features**: Drag-to-navigate, auto-rotation, responsive stacking

## 🏠 Layout Components (`components/layout/`)

### `Header.tsx`
**Purpose**: Site navigation header  
**Features**: 
- Sticky positioning with glassmorphism effect
- Responsive mobile menu
- Scroll-based styling changes
- Smooth navigation links

### `Footer.tsx`
**Purpose**: Site footer with links and social media  
**Features**:
- Multi-column layout
- Social media links
- Newsletter signup
- Legal links

## 📑 Section Components (`components/sections/`)

### `HeroSection.tsx`
**Purpose**: Landing page hero with CTA  
**Features**:
- Compelling headline with typewriter effect
- Dual CTA buttons
- Hero image with glassmorphism overlay

### `FeaturesSection.tsx`
**Purpose**: AI features showcase  
**Features**:
- Grid layout with animated icons
- Hover interactions
- Feature descriptions

### `TemplatesSection.tsx`
**Purpose**: Campaign template gallery  
**Features**:
- Template card grid
- Category filtering
- Preview functionality

### `HowItWorksSection.tsx`
**Purpose**: Process explanation with carousel  
**Features**:
- Step-by-step carousel
- Progress indicators
- Navigation controls
- Auto-advance

### `TestimonialsSection.tsx`
**Purpose**: Customer success stories  
**Features**:
- Stacked testimonial layout
- Customer avatars
- Rating displays
- Background patterns

### `PricingSection.tsx`
**Purpose**: Pricing plans with calculator  
**Features**:
- Pricing plan cards
- Interactive calculator modal
- Feature comparisons
- Toggle between plans

### `BlogSection.tsx`
**Purpose**: Resource and blog content  
**Features**:
- Article previews
- Category tags
- Read time estimates

### `FAQSection.tsx`
**Purpose**: Frequently asked questions  
**Features**:
- Collapsible question/answer pairs
- Smooth expand animations
- Search functionality

### `CTASection.tsx`
**Purpose**: Final call-to-action  
**Features**:
- Prominent CTA button
- Background effects
- Social proof elements

## 🎛️ Dashboard Components (`components/dashboard/`)

### `Sidebar.tsx`
**Purpose**: Dashboard navigation sidebar  
**Props**:
- `selectedItem`: Currently selected nav item
- `onItemSelect`: Function to handle item selection
**Features**: Animated icons, hover effects, responsive sizing

### `DashboardHeader.tsx`
**Purpose**: Dashboard top navigation  
**Features**: Brand display, upgrade CTA, responsive layout

### `StatsCards.tsx`
**Purpose**: Animated statistics display  
**Features**: 
- Real-time data display
- Trend indicators
- Background images
- Smooth animations

### `MarketingAssistant.tsx`
**Purpose**: AI marketing chat interface  
**Features**:
- Chat input with autocomplete
- Quick action buttons
- Message history
- AI response indicators

### `FinancialAssistant.tsx`
**Purpose**: Financial AI helper  
**Features**:
- Financial query input
- Quick analysis buttons
- Privacy indicators
- Secure data handling

## 🔐 Authentication Components (`components/login/`)

### `LoginForm.tsx`
**Purpose**: User authentication form  
**Features**:
- Email/password validation
- Social login options
- Password reset flow
- Animated interactions

### `CubesCanvas.tsx`
**Purpose**: 3D interactive background  
**Features**:
- Three.js 3D rendering
- Mouse interaction
- Particle system
- Performance optimized

## 🎯 Custom Hooks (`hooks/`)

### `useHeaderScroll.ts`
**Purpose**: Header scroll behavior  
**Returns**: `{ onTop: boolean }` - Whether page is scrolled to top
**Usage**: Implement sticky header with style changes

## ⚙️ Configuration (`config/`)

### `siteConfig.ts`
**Purpose**: Site-wide configuration  
**Exports**:
- `site`: Website URL
- `title`: Site title
- `description`: Site description

## 🛠️ Utilities (`lib/`)

### `utils.ts`
**Purpose**: Utility functions  
**Functions**:
- `cn()`: Tailwind class name merger with clsx
- Additional helper functions

## 📱 Responsive Design

All components follow mobile-first design principles:
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Flexible Layouts**: CSS Grid and Flexbox
- **Touch-Friendly**: Appropriate touch targets
- **Performance**: Optimized for mobile networks

## 🎨 Styling System

### Glassmorphism Classes
- `.glass`: Standard glass effect
- `.glass-dark`: Dark variant
- `.glass-darker`: Darker variant

### Animation Classes
- Framer Motion variants for consistent animations
- Custom easing functions
- Performance-optimized transforms

## ♿ Accessibility

All components include:
- Proper ARIA labels
- Keyboard navigation
- Focus management
- Screen reader support
- Color contrast compliance

## 🧪 Testing

Components are designed for easy testing:
- Semantic markup
- Data attributes for testing
- Isolated component logic
- Mock-friendly API calls
