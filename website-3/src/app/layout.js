import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreProvider from "./StoreProvider";

export const metadata = {
  title: "Spaces & Dimension | 3D Visualization Studio",
  description: "Photorealistic 3D architectural and interior visualization across Dubai and India.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><StoreProvider><Navbar/><main>{children}</main><Footer/></StoreProvider></body></html>;
}
