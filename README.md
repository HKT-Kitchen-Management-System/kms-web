# KMS Website Application

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Chromatic

Chromatic is a software tool that tests UI components in a browser environment. It gives the ability to review changes in UI components, catch UI bugs early, and ensure consistency across different platforms and browsers.

```bash
npm run chromatic
```

## Storybook

Storybook holds showcases our components for the project, it provides an easy way to find components with documentation, then reuse them throughout the website.

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) with your browser to see the result.

## Coding Practices for Next.js TypeScript Project

### TypeScript Typing

#### Function Parameters and Return Values

- All functions must have TypeScript types specified for parameters and return values.
- Use TypeScript interfaces or types to define complex data structures.

Example:

```typescript
// Good
interface User {
  id: number;
  name: string;
}

function getUser(id: number): User {
  // Function body
  return { id, name: "John Doe" };
}

// Bad - Missing type declarations
function getUser(id) {
  // Function body
  return { id, name: "John Doe" };
}
```

### Variable and Function Documentation

Use TypeScript doc comments (/** */) to explain variables, functions, and their purpose.
Follow JSDoc conventions for documenting parameters, return types, and descriptions.
example:

```typescript
/** Represents a user object */
interface User {
  id: number;
  name: string;
}

/**
 * Fetches a user by ID
 * @param {number} id - The ID of the user to fetch
 * @returns {User} The user object
 */
function getUser(id: number): User {
  // Function body
  return { id, name: "John Doe" };
}
```

## Next.js Best Practices

Use Next.js data fetching methods like getStaticProps or getServerSideProps for server-side data fetching.
Organize pages, components, and utilities into separate directories for better code organization.
Utilize TypeScript's strict mode ("strict": true in tsconfig.json) for enhanced type checking.
Take advantage of TypeScript's type inference to minimize explicit type declarations where possible.

## Entity Relationship Diagram (ERD)

![ERD](./prisma/ERD.svg)

## Seeding the Database

1. Ensure the .env has NODE_ENV=development.

2. Run:

```bash
npm run db:dev:seed
```
