export const metadata = {
title: "ExploraTuCiudad",
description: "Mini guía interactiva de tu ciudad",
};

import "./globals.css";
import "../styles/navbar.css";
import "../styles/pages.css";
import "../styles/responsive.css";
import Navbar from "../components/Navbar";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}