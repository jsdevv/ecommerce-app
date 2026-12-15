This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


E-Commerce Application

A simple e-commerce application built using Next.js, TypeScript, Redux Toolkit, and Tailwind CSS. It includes login functionality, product listing, product details, and a shopping cart.

 Features

- Login with demo credentials (mail:admin@test.com, password: admin123).
- Stores the login token in cookies.
- Uses Next.js Middleware to protect the Products and Cart pages.
- Redirects users based on their login status.
- Displays products with images, title, category, and price.
- Search products by title.
- Filter products by category.
- Add products to the cart.
- Includes loading and empty states.
- Handles missing product images with a fallback.
- Dynamic product details page using the product ID.
- Displays product description, price, rating, and review count.
- Allows users to add products to the cart.
- Uses Redux Toolkit to manage cart items.
- Add and remove products.
- Increase or decrease product quantity.
- Clear all items from the cart.
- Automatically calculates total quantity and price using Redux selectors.

Technologies Used:

- Next.js (App Router)
- TypeScript
- React
- Redux Toolkit
- Tailwind CSS
- Next.js Middleware
- Fake Store API

This project was developed as part of a frontend development assessment. The login functionality uses hardcoded credentials for demonstration purposes, and product data is fetched from the Fake Store API.