"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "~/lib/utils";

const links = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/cosmo",
    label: "Cosmo",
  },
  {
    href: "/transfer",
    label: "Transfer",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="mb-4 flex w-full items-center gap-6 border-b bg-gray-100 px-6 py-3">
      <Image src="/logo.png" alt="Nova Logo" width={40} height={40} />
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "text-primary text-lg hover:underline",
            pathname === link.href && "font-bold",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
