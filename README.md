# Suraj Maurya - Portfolio Website

A professional, modern, and responsive portfolio website built with React.js and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design for all devices (mobile, tablet, desktop)
- **Dark/Light Mode**: Toggle between dark and light themes
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Professional Sections**: Hero, About, Skills, Projects, Education, and Contact
- **Interactive Elements**: Hover effects, smooth scrolling, and engaging UI components

## 🛠️ Technologies Used

- **Frontend**: React.js with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📱 Sections

### 1. Hero Section
- Personal introduction and tagline
- Call-to-action buttons
- Technology icons showcase

### 2. About Section
- Professional summary
- Key achievements with icons
- Personal motivation

### 3. Skills Section
- Technical skills organized by categories
- Proficiency levels with animated progress bars
- Future learning goals

### 4. Projects Section
- Featured projects with detailed descriptions
- Technologies used
- Key achievements and features
- Project links (GitHub, Live Demo)

### 5. Education Section
- Educational background
- Certifications and achievements
- Continuous learning goals

### 6. Contact Section
- Contact information
- Social media links
- Contact form
- Professional interests

## 🎨 Design Features

- **Color Scheme**: Professional blues and grays with accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent spacing using Tailwind's spacing system
- **Shadows**: Subtle shadows for depth and modern feel
- **Gradients**: Beautiful gradient backgrounds and accents
- **Hover Effects**: Interactive hover states for better UX

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   └── Contact.tsx
├── App.tsx
├── index.tsx
└── index.css
```

## 🎯 Customization

### Personal Information
Update the following files to customize the portfolio for your needs:
- `src/components/Hero.tsx` - Update name, tagline, and introduction
- `src/components/About.tsx` - Modify personal summary and achievements
- `src/components/Skills.tsx` - Update skills and proficiency levels
- `src/components/Projects.tsx` - Add your own projects
- `src/components/Education.tsx` - Update educational background
- `src/components/Contact.tsx` - Update contact information and social links

### Styling
- Modify `tailwind.config.js` for custom colors and themes
- Update `src/index.css` for additional custom styles
- Adjust component-specific styles in each component file

### Colors
The portfolio uses a custom color palette defined in `tailwind.config.js`:
- Primary colors: Blue shades
- Dark mode colors: Custom dark theme
- Accent colors: Various colors for different sections

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

- Toggle between light and dark themes
- Automatically saves preference
- Smooth transitions between themes

## 📧 Contact Form

The contact form is currently set up to log submissions to the console. To make it functional:
1. Add form handling logic in `src/components/Contact.tsx`
2. Integrate with a backend service or email service
3. Add form validation and error handling

## 🔧 Performance Optimizations

- Lazy loading of components
- Optimized images and assets
- Efficient CSS with Tailwind
- Smooth animations with Framer Motion

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, please open an issue in the repository.

---

**Built with ❤️ using React.js and Tailwind CSS**
