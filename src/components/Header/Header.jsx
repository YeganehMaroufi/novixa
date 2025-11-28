import { useState } from "react";
import Logo from "../../assets/images/img/Logo.png";
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="top-0 left-0 z-50 w-full pb-5 bg-white shadow-md ">
      <div className="px-6 mx-auto lg:px-8">
        <div className="relative flex flex-col pt-3" dir="rtl">
          <div className="flex items-right">
            {/* Logo */}
            <a href="/" className="text-2xl font-bold text-blue-600 ">
              <img src={Logo} alt="" className="h-15 hover:pointer" />
            </a>
            <a href="tel:02143495000">۰۲۱-۴۳۴۹۵۰۰۰</a>
          </div>

          {/* Desktop Nav */}
          <nav
            className="absolute mt-8 space-x-8 -translate-x-1/2 md:flex left-01/2 
            [&>a]:relative 
            [&>a]:after:content-[''] 
            [&>a]:after:absolute 
            [&>a]:after:left-0 
            [&>a]:after:-bottom-1 
            [&>a]:after:w-0 
            [&>a]:after:h-[2px] 
            [&>a]:after:bg-blue-600 
            [&>a]:after:transition-all 
            [&>a]:after:duration-300 
            [&>a]:hover:after:w-full"
                    >
            <a
              href="/"
              className="text-gray-700 transition hover:text-blue-600"
            >
              صفحه اصلی
            </a>
            <a
              href="/services"
              className="text-gray-700 transition hover:text-blue-600"
            >
              سامانه لجستیکی
            </a>
            <a
              href="/projects"
              className="text-gray-700 transition hover:text-blue-600"
            >
              خدمات پیام کوتاه
            </a>
            <a
              href="/about"
              className="text-gray-700 transition hover:text-blue-600"
            >
              درباره ما
            </a>
            <a
              href="/contact"
              className="text-gray-700 transition hover:text-blue-600"
            >
              تماس با ما
            </a>
            <a
              href="/contact"
              className="text-gray-700 transition hover:text-blue-600"
            >
              وبلاگ
            </a>
            <a
              href="/contact"
              className="text-gray-700 transition hover:text-blue-600"
            >
              همکاری با ما
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-700 md:hidden hover:text-blue-600"
          >
            <div className="space-y-1">
              <span className="block w-6 h-[2px] bg-gray-700"></span>
              <span className="block w-6 h-[2px] bg-gray-700"></span>
              <span className="block w-6 h-[2px] bg-gray-700"></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav className="bg-white border-t border-gray-200 md:hidden" dir="rtl">
          <div className="px-2 py-4 space-y-1">
            <a href="/" className="block px-3 py-2 hover:bg-gray-100">
              خانه
            </a>
            <a href="/services" className="block px-3 py-2 hover:bg-gray-100">
              خدمات
            </a>
            <a href="/projects" className="block px-3 py-2 hover:bg-gray-100">
              پروژه‌ها
            </a>
            <a href="/about" className="block px-3 py-2 hover:bg-gray-100">
              درباره ما
            </a>
            <a href="/contact" className="block px-3 py-2 hover:bg-gray-100">
              تماس
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
