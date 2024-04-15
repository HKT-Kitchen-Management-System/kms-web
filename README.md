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

## Entity Relationship Diagram (ERD)

![ERD](./prisma/ERD.svg)

## Starting the database

1. Ensure the .env has NODE_ENV=development.

2. Run:

```bash
npm run init:db
```

This will intilise a new database in a docker container.




Hello
