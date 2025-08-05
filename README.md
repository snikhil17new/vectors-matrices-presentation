# Vectors & Matrices - Landing Page

A full-screen centered landing page for the "Vectors & Matrices" interactive educational presentation.

## Features

- **Dark theme** with gradient background
- **Large heading** for "Vectors & Matrices" with gradient text effect
- **Three feature boxes** displaying Goal, Audience, and Duration
- **Responsive design** - horizontal row on desktop, vertical stack on mobile
- **Interactive animations** with hover effects and floating elements
- **Modern styling** using Tailwind CSS with cyan, emerald, and pink accents

## Design Elements

### Color Scheme
- Background: Dark gradient (#0f0f23 to #16213e)
- Text: White primary, gray secondary
- Accents: Cyan (#22d3ee), Emerald (#34d399), Pink (#f472b6)

### Layout
- **Desktop**: Three feature boxes in horizontal row
- **Mobile**: Feature boxes stacked vertically
- **Full-screen**: Centered content with proper spacing
- **Decorative**: Floating mathematical icons with subtle animations

### Typography
- Large responsive heading (5xl to 8xl on different screen sizes)
- Gradient text effect on main title
- Clear hierarchy with proper spacing

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── App.tsx          # Main landing page component
├── main.tsx         # React entry point
├── index.css        # Global styles and animations
└── ...

public/
└── vite.svg         # Vite icon

config files:
├── tailwind.config.js    # Tailwind CSS configuration
├── vite.config.ts       # Vite build configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies
```

## Key Components

### FeatureBox Component
Reusable component for displaying the three main features:
- **Goal**: Educational objectives and approach
- **Audience**: Target learners and prerequisites  
- **Duration**: Time commitment and format

### Animations
- Fade-in effects for main content
- Slide-up animation for feature boxes
- Floating animations for decorative elements
- Hover effects with transform and shadow changes

## Educational Context

This landing page introduces the interactive presentation system designed for teaching mathematical concepts to beginners. The presentation follows educational best practices:

- **Progressive disclosure** of complex concepts
- **Visual-first learning** with diagrams and animations
- **Audience participation** through interactive elements
- **Real-world applications** to reinforce learning

## Technology Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for utility-first styling
- **Custom animations** for enhanced UX
- **Responsive design** for all device sizes
