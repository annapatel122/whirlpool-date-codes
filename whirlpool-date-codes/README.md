# Whirlpool Date Codes Decoder

A web application built with Next.js that decodes Whirlpool appliance date codes to determine the manufacturing date and warranty information.

## Features

- Decode Whirlpool date codes to find manufacturing dates
- Check warranty status based on date codes
- Simple and intuitive web interface
- API endpoint for programmatic access

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

Enter a Whirlpool date code in the input field on the homepage to decode it. The app will display the manufacturing date and warranty information.

## API

The app provides an API endpoint at `/api/decode` for decoding date codes programmatically.

Example request:
```
POST /api/decode
Content-Type: application/json

{
  "code": "1234567890"
}
```

## Technologies Used

- Next.js
- React
- Tailwind CSS
- TypeScript

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
