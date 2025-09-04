# LoveSync - Christian Dating App Frontend

A modern, faith-based dating application built with Next.js, designed to help Christian singles find meaningful relationships based on shared values and beliefs.

## ✨ Features

- **Faith-Based Matching**: Connect with like-minded Christian singles
- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Professional Testimonials**: Real success stories from couples
- **Responsive Design**: Works perfectly on all devices
- **Smooth Animations**: Engaging user experience with CSS animations
- **Glassmorphism Effects**: Modern design trends for premium feel

## 🚀 Tech Stack

- **Framework**: Next.js 14.2.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4.0
- **Animations**: Custom CSS animations + Intersection Observer
- **Deployment**: Optimized for Vercel/Netlify

## 📱 Screenshots

### Homepage

- Hero section with compelling call-to-action
- Feature highlights showcasing app benefits
- How it works section explaining the process
- App showcase with side-by-side content
- Professional testimonials from real couples
- Download section for mobile apps

### Navigation

- Sleek header with logo
- Responsive hamburger menu
- Glassmorphism effects on scroll
- Smooth transitions and animations

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/lovesync-frontend.git
   cd lovesync-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
lovesync-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with navigation
│   │   ├── page.tsx            # Homepage with all components
│   │   └── globals.css         # Global styles and animations
│   ├── components/
│   │   ├── Hero.tsx            # Hero section with CTA
│   │   ├── Features.tsx        # App features showcase
│   │   ├── HowItWorks.tsx      # How the app works
│   │   ├── AppShowcase.tsx     # App selling points
│   │   ├── Testimonials.tsx    # User success stories
│   │   ├── DownloadSection.tsx # App download CTA
│   │   ├── Navigation.tsx      # Header navigation
│   │   └── Footer.tsx          # Site footer
│   └── types/                  # TypeScript type definitions
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind CSS configuration
├── next.config.js              # Next.js configuration
└── package.json                # Dependencies and scripts
```

## 🎨 Design Features

### **Responsive Design**

- Mobile-first approach
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Flexible layouts that adapt to all screen sizes

### **Animations**

- **Float animations** for hero elements
- **Scroll-triggered animations** using Intersection Observer
- **Smooth transitions** for interactive elements
- **Continuous scrolling** testimonials

### **Color Scheme**

- **Primary**: Purple (`purple-600`) to Pink (`pink-600`) gradient
- **Secondary**: Gray scale for text and backgrounds
- **Accents**: Yellow for star ratings, white for cards

### **Typography**

- **Font**: Inter (Google Fonts)
- **Hierarchy**: Clear heading and text sizing
- **Readability**: Optimized line heights and spacing

## 🔧 Configuration

### Tailwind CSS

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Custom color extensions
      },
    },
  },
  plugins: [],
};
```

### Next.js

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimizations and configurations
};

module.exports = nextConfig;
```

## 📱 Components Overview

### **Hero Section**

- Compelling headline and subtitle
- Trust indicators and social proof
- Feature highlights with hover effects
- Call-to-action button
- Scroll indicator

### **Features**

- Key app benefits
- Icon-based feature cards
- Hover animations

### **How It Works**

- Step-by-step process
- Visual flow explanation
- User journey mapping

### **App Showcase**

- Side-by-side content layout
- App selling points
- Statistics and benefits
- Image placeholder for future content

### **Testimonials**

- Professional card design
- Nigerian names and locations
- Continuous left-scrolling animation
- Success stories from real couples

### **Navigation**

- Responsive header
- Animated hamburger menu
- Glassmorphism effects on scroll
- Smooth transitions

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository
2. Vercel will auto-detect Next.js
3. Deploy with zero configuration

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Deploy with build hooks

### Manual Deployment

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Christian Community** for inspiration and feedback
- **Design Community** for modern UI/UX patterns

## 📞 Support

- **Email**: support@lovesync.app
- **Website**: [lovesync.app](https://lovesync.app)
- **Documentation**: [docs.lovesync.app](https://docs.lovesync.app)

---

**Built with ❤️ for the Christian community**
