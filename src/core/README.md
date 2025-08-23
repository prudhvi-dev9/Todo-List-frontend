# Core

This folder contains **foundational infrastructure code** and abstractions that can be maintained and reused across multiple projects.

## 📁 Structure

```
core/
├── types/            # TypeScript type definitions & interfaces
├── exceptions/       # Custom exception classes (future)
├── services/         # Core application services
├── utils/           # Cross-project utility functions
└── config/          # Application configuration
```

## 🎯 Purpose

The core folder serves as a **project-agnostic foundation** containing:
- **Reusable abstractions** that work across different applications
- **TypeScript definitions** for better type safety
- **Infrastructure services** that don't contain business logic
- **Utilities** that can be extracted and used in other projects

## 🔧 What It Contains

### **Types** (`types/`)
- Global TypeScript interfaces
- API response types
- Common data structures
- Error types and exception interfaces

### **Services** (`services/`)
- HTTP client configurations
- Authentication utilities
- Global state management
- Configuration services

### **Future Expansions**
- **Custom exceptions** for standardized error handling
- **Cross-platform utilities** for multi-project use

## 🚀 Philosophy

This folder is designed for **future growth** and **cross-project compatibility**. Code here should be:
- **Generic enough** to work in multiple contexts
- **Well-typed** using TypeScript
- **Framework-agnostic** when possible

## ✨ Benefits

- **Consistency** across multiple applications
- **Reusability** of core functionality
- **Centralized** type definitions
- **Scalable** architecture for future needs

> **Note:** This is a custom organizational pattern, not a Next.js standard. Use based on your project's complexity and team preferences.