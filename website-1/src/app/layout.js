
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreProvider from "./StoreProvider";

export const metadata = {
  title: "SandS Studio | Interior Design",
  description:
    "SandS Studio creates thoughtful interior spaces that combine aesthetics, comfort and functionality.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
