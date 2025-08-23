# Providers

Contains **foundational provider components** that wrap the application with global context and state management.

## 📁 Structure
```
providers/
├── index.ts              # Exports all providers
├── AuthProvider.tsx      # Authentication context
├── ThemeProvider.tsx     # Theme context
└── Providers.tsx         # Composite wrapper
```

## 🎯 Purpose
**Infrastructure-level providers** that:
- Provide global context across the app
- Bridge external libraries with app functionality
- Maintain cross-project reusability

## 🚀 Usage
Import and use at application root to wrap entire app with necessary context providers.
