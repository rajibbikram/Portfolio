# Rajib Bikram Shah - Portfolio Website

A modern, responsive portfolio website built with Next.js, featuring 3D graphics, smooth animations, and a professional showcase of projects and skills.

![Portfolio Preview](https://img.shields.io/badge/Next.js-15.4-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38b2ac?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

- **Modern UI/UX**: Clean, contemporary design with smooth animations using Framer Motion
- **3D Graphics**: Interactive 3D elements powered by Three.js and React Three Fiber
- **Responsive Design**: Fully responsive across all devices and screen sizes
- **Dark Mode**: Built-in theme switching for light/dark mode
- **Project Showcase**: Dynamic project gallery with category filtering
- **Contact Form**: Functional contact form with EmailJS integration
- **SEO Optimized**: Meta tags and semantic HTML for better search visibility
- **Performance**: Optimized images, lazy loading, and code splitting

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.4.6 (App Router)
- **UI Library**: React 19.1.0
- **Styling**: Tailwind CSS 4, Material UI
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons

### Backend & Services
- **Email Service**: EmailJS for contact form
- **Deployment**: Cloudflare Pages (@cloudflare/next-on-pages)

### Development Tools
- **Package Manager**: npm
- **Code Quality**: ESLint
- **Version Control**: Git

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   │   └── contact/    # Contact form endpoint
│   │   ├── projects/       # Project pages
│   │   ├── layout.js       # Root layout
│   │   ├── page.js         # Home page
│   │   └── globals.css     # Global styles
│   ├── components/         # React components
│   │   ├── Hero.js         # Hero section with 3D
│   │   ├── About.js        # About section
│   │   ├── Project.js      # Projects showcase
│   │   ├── Services.js     # Services section
│   │   ├── Contact.js      # Contact form
│   │   ├── Header.js       # Navigation header
│   │   └── Footer.js       # Footer
│   ├── data/              # Data files
│   │   ├── personal.js     # Personal information
│   │   ├── projects.js     # Projects data
│   │   ├── skills.js       # Skills data
│   │   ├── experience.js   # Work experience
│   │   └── socials.js      # Social media links
│   └── theme/             # Theme configuration
├── public/                 # Static assets
├── package.json           # Dependencies
└── next.config.mjs       # Next.js configuration
```

## 🎨 Key Components

### Hero Section
- Animated text and profile image
- 3D background effects
- Call-to-action buttons
- Social media links
- Scroll indicator

### Project Showcase
- Dynamic project cards with hover effects
- Category-based filtering
- Project detail pages
- Links to live demos and GitHub repositories

### Contact Form
- User-friendly form interface
- EmailJS integration for email delivery
- Form validation
- Success/error handling

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rajibbikram/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Cloudflare Pages (Recommended)
This project is configured for Cloudflare Pages deployment:

1. Install Wrangler CLI:
```bash
npm install -g wrangler
```

2. Build the project:
```bash
npm run build
```

3. Deploy using Wrangler:
```bash
wrangler pages deploy .next
```

### Vercel
Alternatively, deploy to Vercel:

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com/new)
3. Vercel will automatically detect Next.js and deploy

## 📝 Configuration

### Personal Information
Edit `src/data/personal.js` to update your personal details:
```javascript
export const personalData = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio",
  location: "Your Location",
  email: "your.email@example.com",
  // ... other fields
};
```

### Projects
Add or modify projects in `src/data/projects.js`:
```javascript
export const projectsData = [
  {
    id: 1,
    title: "Project Name",
    description: "Project description",
    image: "/path/to/image",
    technologies: ["Tech1", "Tech2"],
    // ... other fields
  },
  // ... more projects
];
```

### Skills
Update skills in `src/data/skills.js` to reflect your expertise.

## 🎯 Customization

### Colors and Theme
Modify the theme in `src/theme/theme.js` to customize colors and styling.

### Animations
Adjust animation parameters in component files using Framer Motion props.

### 3D Elements
Customize 3D elements in `Hero3D.js` and related components.

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Rajib Bikram Shah**
- Frontend Developer
- Kathmandu, Nepal
- Email: shahrajib278@gmail.com
- GitHub: [@rajibbikram](https://github.com/rajibbikram)
- LinkedIn: [Rajib Bikram Shah](https://www.linkedin.com/in/rajib-bikram-shah-55b81326a)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [Material UI](https://mui.com)
- Icons from [Lucide](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons)
- Animations by [Framer Motion](https://www.framer.com/motion)
- 3D graphics with [Three.js](https://threejs.org)

## 📞 Contact

For questions or collaboration opportunities, feel free to reach out via the contact form on the website or email at shahrajib278@gmail.com.

---

**Note**: This portfolio is continuously being improved. Check back for updates and new projects!