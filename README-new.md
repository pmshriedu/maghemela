# Jorethang Maghey Sankranti Mela 2026 - Web Presentation

A fully animated web-based PPT presentation system showcasing the **71st Jorethang Maghey Sankranti Mela 2026** - Northeast India's grandest cultural festival.

## 🌟 Features

### 🎭 Premium Presentation Experience

- **17 comprehensive slides** covering all aspects of the festival
- **Full-screen presentation mode** with smooth transitions
- **Professional animations** using Framer Motion
- **Confetti celebration** on the opening slide
- **Mobile-responsive design** with swipe gestures
- **Keyboard navigation** support

### 🎨 Modern Tech Stack

- **Next.js 16** (App Router) with TypeScript
- **Tailwind CSS** for styling with custom gradients
- **Framer Motion** for advanced animations
- **shadcn/ui** components for consistent UI
- **Lucide React** for beautiful icons
- **Canvas Confetti** for celebration effects

### 🎪 Festival Content Highlights

- 71 years of cultural excellence
- 13 comprehensive festival dimensions
- New attractions for 2026 including Art & Literature pavilion
- Budget breakdown and logistics overview
- Tourism and accommodation information
- Sustainability initiatives
- Digital experience features

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd maghemela-pptweb
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### 🏠 Landing Page

- Beautiful gradient background with animated elements
- "Start Presentation" button to enter full presentation mode
- Festival branding and key information display

### 📊 Presentation Navigation

- **Arrow Keys**: Navigate between slides (← →)
- **Space Bar**: Next slide
- **Escape**: Exit presentation mode
- **G Key**: Toggle thumbnail grid view
- **Home/End**: Jump to first/last slide
- **Mobile Swipe**: Left/right gestures for navigation

### 🎮 Presentation Controls

- **Play/Pause button**: Auto-advance slides (5-second intervals)
- **Grid button**: Show thumbnail overview
- **Exit button**: Return to landing page
- **Progress bar**: Visual slide progress indicator
- **Slide counter**: Current position display

## 📁 Project Structure

```
app/
├── globals.css                 # Global styles and custom CSS
├── layout.tsx                  # Root layout with font configuration
├── page.tsx                    # Landing page with animated intro
└── presentation/
    ├── page.tsx               # Main presentation component
    ├── slides.ts              # All slide content data
    ├── Slide.tsx              # Individual slide renderer
    └── SlideController.tsx    # Navigation and control logic

components/
├── ui/                        # shadcn/ui components
│   ├── button.tsx
│   ├── card.tsx
│   └── badge.tsx
├── SwipeHandler.tsx           # Mobile swipe gesture handling
└── [other components]

lib/
└── utils.ts                   # Utility functions

public/
└── slides/                    # Placeholder images
    └── README.md             # Image specifications
```

## 🎨 Slide Types & Layouts

### 1. **Hero Slides**

- Full-screen backgrounds with overlay
- Large typography with festival branding
- Confetti animations for special moments

### 2. **Icon Grid Layouts**

- Responsive card-based layouts
- Animated hover effects
- Perfect for features, highlights, and categories

### 3. **Timeline Views**

- Chronological content presentation
- Animated progress indicators
- Historical progression display

### 4. **Two-Column Layouts**

- Side-by-side content comparison
- Tourism and accommodation information
- Features vs benefits presentation

### 5. **Budget Breakdown**

- Animated progress bars
- Color-coded categories
- Percentage-based visualization

### 6. **Full Background Slides**

- Map overlays and location information
- Venue layouts and logistics
- Thank you and contact slides

## 🎭 Slide Content Overview

1. **Opening Hero** - Festival introduction with confetti
2. **Executive Summary** - Key festival highlights
3. **History & Evolution** - 71-year timeline
4. **Why Northeast's Grandest** - 10 distinguishing factors
5. **13 Dimensions** - Comprehensive festival scope
6. **New 2026 Attractions** - What's new this year
7. **Audience Segments** - Festival for everyone
8. **Venues & Zones** - Layout and locations
9. **Tourism & Accommodation** - Visitor information
10. **Investors Meet** - Business opportunities
11. **Sustainability** - Green initiatives
12. **Digital Experience** - Technology features
13. **Budget Overview** - Financial breakdown
14. **Logistics Map** - Operational planning
15. **Timeline** - Preparation schedule
16. **Future Roadmap** - 3-year vision
17. **Thank You** - Contact and next steps

## 🎨 Design Philosophy

### Color Palette

- **Festive gradients**: Orange, pink, purple, teal, blue
- **Cultural richness**: Warm, vibrant, celebratory colors
- **Professional contrast**: High readability with elegant overlays

### Typography

- **Playfair Display**: Elegant serif for headings
- **Inter**: Clean sans-serif for body text
- **Responsive scaling**: Optimized for all screen sizes

### Animation Strategy

- **Smooth transitions**: 0.5s easing for slide changes
- **Staggered content**: Delayed animations for visual flow
- **Hover effects**: Interactive card transformations
- **Mobile optimized**: Touch-friendly gestures

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Mobile Devices**: iOS Safari, Android Chrome
- **Progressive Enhancement**: Graceful fallbacks for older browsers

## 📱 Mobile Experience

- **Touch Gestures**: Swipe left/right for navigation
- **Responsive Design**: Optimized layouts for all screen sizes
- **Touch-Friendly Controls**: Large tap targets
- **Portrait/Landscape**: Adaptive layouts

## 🔧 Customization

### Adding New Slides

1. Add slide data to `slides.ts`
2. Choose appropriate layout type
3. Include content, animations, and styling
4. Test responsive behavior

### Modifying Animations

- Edit `Slide.tsx` for individual slide animations
- Adjust `SlideController.tsx` for navigation effects
- Customize `framer-motion` variants as needed

### Styling Updates

- Update `tailwind.config.ts` for theme changes
- Modify `globals.css` for custom styles
- Adjust gradients and color schemes

## 📈 Performance

- **Optimized Images**: Placeholder system for development
- **Code Splitting**: Next.js automatic optimization
- **Lazy Loading**: Components loaded on demand
- **Animation Performance**: GPU-accelerated transformations

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm run build
vercel --prod
```

### Other Platforms

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for the Jorethang Maghey Sankranti Mela 2026 presentation.

## 🎉 Credits

- **Festival**: Jorethang Maghey Sankranti Mela Committee
- **Technology**: Next.js, Tailwind CSS, Framer Motion
- **Design**: Professional presentation template
- **Development**: Modern web technologies

---

**Experience the magic of Northeast India's grandest cultural festival through this immersive web presentation!** 🎭🌟
