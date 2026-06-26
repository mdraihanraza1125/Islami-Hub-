"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Menu, X, User, LogIn } from "lucide-react";

const navLinks = [
  { href: "/quran", label: "Quran" },
  { href: "/hadeeth", label: "Hadeeth" },
  { href: "/fiqah", label: "Fiqah" },
  { href: "/aqeedah", label: "Aqeedah" },
  { href: "/fazail", label: "Fazail" },
  { href: "/about", label: "About Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="bg-emerald-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-white hover:text-emerald-200 transition-colors"
              title="Home"
            >
              <Home size={22} />
              <span className="font-bold text-lg tracking-wide hidden sm:inline">
                Islami Hub
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-emerald-600 text-white"
                      : "text-emerald-100 hover:bg-emerald-700 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLoggedIn((prev) => !prev)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                isLoggedIn
                  ? "bg-white text-emerald-800 hover:bg-emerald-100"
                  : "bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-500"
              }`}
            >
              {isLoggedIn ? (
                <>
                  <User size={16} />
                  <span className="hidden sm:inline">Profile</span>
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  <span className="hidden sm:inline">Login</span>
                </>
              )}
            </button>

            <button
              className="md:hidden text-white hover:text-emerald-200 transition-colors"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-700 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-emerald-600 text-white"
                  : "text-emerald-100 hover:bg-emerald-700 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
