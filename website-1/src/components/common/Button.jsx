
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Button({
  href = "/contact",
  children = "Get in Touch",
  variant = "primary",
}) {
  const styles = {
    primary:
      "bg-[#F36B32] text-white hover:bg-[#dc5824]",
    dark:
      "bg-[#1B1B1B] text-white hover:bg-[#333]",
    outline:
      "border border-black/20 text-[#1B1B1B] hover:bg-[#1B1B1B] hover:text-white",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition duration-300 ${styles[variant]}`}
    >
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
