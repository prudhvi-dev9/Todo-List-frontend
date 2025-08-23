# Assets Folder README

## Purpose
The `src/assets/` folder contains application assets that are **NOT publicly accessible** and must be imported into your components.

## What Goes Here
- Images for components (`.png`, `.jpg`, `.svg`)
- Icons and graphics
- Fonts
- JSON data files
- Style sheets (`.css`, `.scss`)

## Key Point
**These assets are processed by Next.js build system** - they are NOT directly accessible via URL like files in the `public/` folder.

## Usage
```jsx
// Import assets like this:
import logo from '@/assets/images/logo.png'
import userData from '@/assets/data/users.json'
import styles from '@/assets/styles/component.module.css'

// Then use in components:

```

## Structure Example
```
src/assets/
├── images/
├── icons/
├── fonts/
├── data/
└── styles/
```

**Remember**: Use `public/` for files that need direct URL access, use `assets/` for files imported in code.