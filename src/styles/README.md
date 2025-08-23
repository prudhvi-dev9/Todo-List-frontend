# Styles

Contains **global styles**, **themes**, and **styling configurations** for the Next.js application.

## 📁 Structure
```
styles/
├── globals.css          # Global application styles
├── theme.ts             # Material UI theme configuration
├── variables.css        # CSS custom properties
└── components/          # Component-specific styles
```

## 🎯 Purpose
Centralized location for:
- Global CSS files (moved from app folder)
- Material UI theme customizations
- CSS variables and design tokens
- Component-specific styling

## 🔧 Material UI Integration
Theme configurations and Material UI customizations are organized here for better maintainability and reusability across the application.

## ✨ Benefits
- **Centralized styling** management
- **Easy theme switching** and customization
- **Better organization** than scattered style files
- **Import flexibility** - styles can be imported as needed