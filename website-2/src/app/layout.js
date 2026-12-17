import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreProvider from "./StoreProvider";

export const metadata = {
  title: "Sand Studio | Interior Design Studio",
  description: "Bespoke residential and commercial interior design across Kerala and India.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><StoreProvider><Navbar/><main>{children}</main><Footer/></StoreProvider></body></html>;
}
