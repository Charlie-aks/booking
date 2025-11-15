"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isHostDropdownOpen, setIsHostDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-dropdown='host']")) {
        setIsHostDropdownOpen(false);
      }
      if (!target.closest("[data-dropdown='menu']")) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <svg className="w-8 h-8 text-red-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5m-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11m3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
            </svg>
          </Link>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
              <span>🏠</span>
              <span>Nơi lưu trú</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
              <span>🎯</span>
              <span>Trải nghiệm</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 text-sm font-medium">
              <span>🚪</span>
              <span>Đi vào</span>
            </a>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-6">
            {/* Host Dropdown */}
            <div className="relative hidden md:block" data-dropdown="host">
              <button
                onClick={() => setIsHostDropdownOpen(!isHostDropdownOpen)}
                className="text-gray-700 hover:text-gray-900 text-sm font-medium flex items-center gap-1"
              >
                Trở thành host
              </button>

              {/* Dropdown Menu */}
              <div suppressHydrationWarning={true} className={`absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-4 z-50 ${isHostDropdownOpen ? "block" : "hidden"}`}>
                {/* Help Center */}
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
                >
                  <span className="text-xl">❓</span>
                  <span className="text-sm font-medium text-gray-900">Trung tâm trợ giúp</span>
                </a>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-2"></div>

                {/* Become Host */}
                <a
                  href="#"
                  className="block px-4 py-4 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 mb-1">Trở thành host</div>
                  <p className="text-sm text-gray-600">Bắt đầu dón tiếp khách và kiếm thêm thu nhập thật để đặng.</p>
                </a>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-2"></div>

                {/* Host Introduction */}
                <a
                  href="#"
                  className="block px-4 py-3 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 text-sm">Giới thiệu host</div>
                </a>

                {/* Find Host Support */}
                <a
                  href="#"
                  className="block px-4 py-3 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 text-sm">Tìm host hỗ trợ</div>
                </a>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-2"></div>

                {/* Login or Signup */}
                <a
                  href="#"
                  className="block px-4 py-3 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 text-sm">Đăng nhập hoặc đăng ký</div>
                </a>
              </div>
            </div>

            <button className="text-gray-700 hover:text-gray-900">
              🌐
            </button>

            {/* Mobile Menu Button */}
            <div className="relative" data-dropdown="menu">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-gray-900 text-lg"
              >
                ☰
              </button>

              {/* Mobile Menu Dropdown */}
              <div suppressHydrationWarning={true} className={`absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-4 z-50 ${isMenuOpen ? "block" : "hidden"}`}>
                {/* Help Center */}
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
                >
                  <span className="text-xl">❓</span>
                  <span className="text-sm font-medium text-gray-900">Trung tâm trợ giúp</span>
                </a>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-2"></div>

                {/* Become Host */}
                <a
                  href="#"
                  className="block px-4 py-4 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 mb-1">Trở thành host</div>
                  <p className="text-sm text-gray-600">Bắt đầu dón tiếp khách và kiếm thêm thu nhập thật để đặng.</p>
                </a>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-2"></div>

                {/* Host Introduction */}
                <a
                  href="#"
                  className="block px-4 py-3 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 text-sm">Giới thiệu host</div>
                </a>

                {/* Find Host Support */}
                <a
                  href="#"
                  className="block px-4 py-3 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 text-sm">Tìm host hỗ trợ</div>
                </a>

                {/* Divider */}
                <div className="h-px bg-gray-200 my-2"></div>

                {/* Login or Signup */}
                <a
                  href="#"
                  className="block px-4 py-3 hover:bg-gray-50 transition"
                >
                  <div className="font-medium text-gray-900 text-sm">Đăng nhập hoặc đăng ký</div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar Row */}
        <div className="flex items-center bg-white rounded-full border border-gray-200 px-4 py-2 gap-0 shadow-sm hover:shadow-md transition">
          <input
            type="text"
            placeholder="Dự định...Tìm kiếm điểm đến"
            className="flex-1 bg-transparent outline-none text-sm text-gray-900 placeholder-gray-500 px-3"
          />
          <div className="h-6 w-px bg-gray-200"></div>
          <input
            type="date"
            className="bg-transparent outline-none text-sm text-gray-900 px-3 w-32"
          />
          <div className="h-6 w-px bg-gray-200"></div>
          <input
            type="date"
            className="bg-transparent outline-none text-sm text-gray-900 px-3 w-32"
          />
          <div className="h-6 w-px bg-gray-200"></div>
          <input
            type="number"
            placeholder="Khách"
            className="bg-transparent outline-none text-sm text-gray-900 px-3 w-16 placeholder-gray-500"
          />
          <button className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition ml-2">
            🔍
          </button>
        </div>
      </div>
    </nav>
  );
}
