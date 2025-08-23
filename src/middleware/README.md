# Middleware

This folder contains all middleware logic for the Next.js application, organized in a modular and maintainable structure.

## 📁 Structure

```
middleware/
├── index.ts          # Exports all middleware functions
├── auth.ts           # Authentication middleware
├── logging.ts        # Request logging middleware
├── rateLimit.ts      # Rate limiting middleware
└── cors.ts           # CORS handling middleware
```

## 🎯 Purpose

This folder serves as the **centralized middleware repository** where each middleware has a specific responsibility. The main `src/app/middleware.ts` file acts as an **orchestrator** that imports and applies these middleware functions based on route conditions.

## 🔄 How it Works

1. **Individual middleware files** contain specific logic (auth, logging, etc.)
2. **index.ts** exports all middleware for easy importing
3. **Main middleware file** (`src/app/middleware.ts`) imports and orchestrates these middleware

## ➕ Adding New Middleware

1. Create a new file (e.g., `validation.ts`)
2. Export your middleware function
3. Add export to `index.ts`
4. Import and use in main middleware file

**Example:**
```typescript
// validation.ts
export function validationMiddleware(request: NextRequest) {
  // Your validation logic
  return NextResponse.next()
}

// index.ts
export { validationMiddleware } from './validation'
```

## 🚀 Usage

Middleware functions are imported and used in `src/app/middleware.ts`:

```typescript
import { authMiddleware, loggingMiddleware } from '../middleware'

export function middleware(request: NextRequest) {
  // Apply middleware based on routes
  if (request.nextUrl.pathname.startsWith('/protected')) {
    return authMiddleware(request)
  }
  return NextResponse.next()
}
```

## ✨ Benefits

- **Modular**: Each middleware has single responsibility
- **Reusable**: Easy to apply to different routes
- **Testable**: Individual middleware can be unit tested
- **Maintainable**: Clean separation of concerns