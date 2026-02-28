"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UserDropdown from "./userdropdown";

export default function Navbar() {
  const router = useRouter(); // ✅
  const [user, setUser] = useState<any>(null); // ✅
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setProductDropdownOpen(false);
  };

  const toggleProductDropdown = () => {
    setProductDropdownOpen(!productDropdownOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setProductDropdownOpen(false);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <nav className="bg-thai-diamond shadow-sm">
      {/* Top Bar */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link href="/" onClick={closeMobileMenu}>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              ThaiCraft Market
            </h1>
          </Link>
          {/* Auth Links - Desktop */}
          <div className="hidden md:flex gap-2">
            {!user ? (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-white hover:text-amber-100 transition"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-medium rounded-full bg-amber-800 text-white hover:bg-amber-900 transition"
                >
                  สมัครสมาชิก
                </Link>
              </>
            ) : (
              <UserDropdown user={user} variant="desktop" />
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 hover:bg-amber-500 rounded-lg transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation Links - Desktop */}
      <div className="hidden md:block bg-amber-50">
        <div className="container mx-auto px-4 py-2">
          <div className="flex space-x-6">
            <Link
              href="/#about"
              className="text-gray-700 hover:text-amber-700 transition font-medium text-sm"
            >
              เกี่ยวกับเรา
            </Link>
            <Link
              href="/#hot"
              className="text-gray-700 hover:text-amber-700 transition font-medium text-sm"
            >
              สินค้าแนะนํา
            </Link>

            {/* Desktop Dropdown */}
            <div className="relative group">
              <div className="flex items-center gap-1 text-gray-700 hover:text-amber-700 cursor-pointer font-medium text-sm transition">
                ผลิตภัณฑ์
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 duration-300" />
              </div>

              <div className="absolute left-0 mt-3 w-48 bg-amber-50 border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden z-50">
                <div className="py-2">
                  <Link
                    href="/category/bags"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
                  >
                    กระเป๋า
                  </Link>
                  <Link
                    href="/category/accessories"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
                  >
                    เครื่องประดับ
                  </Link>
                  <Link
                    href="/category/ceramics"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
                  >
                    เซรามิก
                  </Link>
                  <Link
                    href="/category/fabrics"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
                  >
                    ผ้า
                  </Link>
                  <Link
                    href="/category/souvenirs"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition"
                  >
                    ของที่ระลึก
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-amber-50 border-t border-gray-200 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {/* Auth Links - Mobile */}
            <div className="flex flex-col gap-2 pb-3 border-b border-gray-200">
              {!user ? (
                <>
                  <Link
                    href="/login"
                    onClick={closeMobileMenu}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-amber-700 text-white hover:bg-amber-800 transition text-center"
                  >
                    เข้าสู่ระบบ
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeMobileMenu}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-amber-700 text-white hover:bg-amber-800 transition text-center"
                  >
                    สมัครสมาชิก
                  </Link>
                </>
              ) : (
                <UserDropdown user={user} variant="mobile" />
              )}
            </div>

            {/* Mobile Navigation Links */}
            <Link
              href="/#about"
              onClick={closeMobileMenu}
              className="block text-gray-700 hover:text-amber-700 transition font-medium text-sm py-2"
            >
              เกี่ยวกับเรา
            </Link>
            <Link
              href="/#hot"
              onClick={closeMobileMenu}
              className="block text-gray-700 hover:text-amber-700 transition font-medium text-sm py-2"
            >
              สินค้าแนะนํา
            </Link>

            {/* Mobile Dropdown */}
            <div className="border-t border-gray-200 pt-3">
              <button
                onClick={toggleProductDropdown}
                className="flex items-center justify-between w-full text-gray-700 hover:text-amber-700 cursor-pointer font-medium text-sm transition py-2"
              >
                ผลิตภัณฑ์
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    productDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productDropdownOpen && (
                <div className="mt-2 space-y-1 pl-4 border-l-2 border-gray-200">
                  <Link
                    href="/category/bags"
                    onClick={closeMobileMenu}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition rounded"
                  >
                    กระเป๋า
                  </Link>
                  <Link
                    href="/category/accessories"
                    onClick={closeMobileMenu}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition rounded"
                  >
                    เครื่องประดับ
                  </Link>
                  <Link
                    href="/category/ceramics"
                    onClick={closeMobileMenu}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition rounded"
                  >
                    เซรามิก
                  </Link>
                  <Link
                    href="/category/fabrics"
                    onClick={closeMobileMenu}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition rounded"
                  >
                    ผ้า
                  </Link>
                  <Link
                    href="/category/souvenirs"
                    onClick={closeMobileMenu}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 transition rounded"
                  >
                    ของที่ระลึก
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
