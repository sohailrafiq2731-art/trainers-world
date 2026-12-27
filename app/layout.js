// import { html } from "framer-motion/client";
import "./globals.css";
import { Toaster } from "sonner"; 

export const metadata = {
  title: "Trainers World | Fitness & Sports Training",
  description:
    "Professional fitness, sports and personal training in Pakistan. Explore strength training, gymnastics, badminton, boxing, Zumba, athletics and more.",

};

export default function RootLayout ({ children }) {
  return (
    <html lang="en">
      <body>
    <Toaster position="top-right" richColors />
    {children}
</body>
    </html>
  );
}