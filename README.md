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

## Starting the application through docker

If you would like to run the entire application, you must follow these steps:

1. Ensure the .env has NODE_ENV=development.

2. Ensure all of the below ENV variables are set:

```yaml
DATABASE_URL
UPLOADTHING_SECRET
COMPOSE_DATABASE_URL
RESEND_API_KEY
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
POSTGRES_USER
POSTGRES_PASSWORD
POSTGRES_DB
POSTGRES_PORT
POSTGRES_HOST
## INCLUDE THE BELOW ENV IF YOU CHOOSE THE EXPOSED PROFILE
WATCHTOWER_NOTIFICATION_URL
WATCHTOWER_NOTIFICATIONS
NGROK_AUTHTOKEN
```

3. Run and include secrets:

```bash
docker-compose --profile application up -d --build
## IF YOU WOULD LIKE EXPOSE THE WEBSITE TO NGROK
docker-compose --profile application-exposed up -d --build
```

4. Run docker compose up