import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Form Validation with React Hook Form & Zod - Student Registration | SEO Optimized",
  description: "Learn form validation using React Hook Form and Zod schema validation. Complete student registration form with real-time validation, error handling, and password confirmation. Perfect for web development experiments and SEO optimization demonstrations.",
  keywords: "form validation, react hook form, zod validation, student registration, form validation tutorial, react forms, schema validation, web development, SEO optimization, form handling, input validation, password validation, email validation",
  authors: [{ name: "DJ Sanghvi Web Development" }],
  creator: "DJ Sanghvi Web Development",
  publisher: "DJ Sanghvi Web Development",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://form-validation-seo-demo.vercel.app",
    title: "Form Validation with React Hook Form & Zod - Student Registration",
    description: "Learn form validation using React Hook Form and Zod schema validation. Complete student registration form with real-time validation and error handling.",
    siteName: "Form Validation Demo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Form Validation Demo - Student Registration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Form Validation with React Hook Form & Zod - Student Registration",
    description: "Learn form validation using React Hook Form and Zod schema validation. Complete student registration form with real-time validation.",
    images: ["/og-image.jpg"],
    creator: "@djsanghvi",
  },
  alternates: {
    canonical: "https://form-validation-seo-demo.vercel.app",
  },
  category: "Web Development",
  classification: "Educational",
  other: {
    "application-name": "Form Validation Demo",
    "apple-mobile-web-app-title": "Form Validation",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "mobile-web-app-capable": "yes",
    "theme-color": "#3b82f6",
    "color-scheme": "light",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#3b82f6',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
