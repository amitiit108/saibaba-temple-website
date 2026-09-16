"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuChevronDown, LuMenu, LuPhone, LuUserRound, LuVideo, LuX } from "react-icons/lu";

const navItems = [
  { href: "/hospital", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/departments", label: "Departments" },
  {
    label: "Patient Info",
    items: [
      { href: "/about#patient-information", label: "Admission Process" },
      { href: "/about#patient-information", label: "Patient Welfare Services" },
      { href: "/hospital", label: "OPD & IPD Information" },
      { href: "/facilities-infrastructure", label: "Facilities & Infrastructure" },
      { href: "/medical-financial-assistance", label: "Medical Financial Assistance" }
    ]
  },
  {
    label: "Others",
    items: [
      { href: "/blood-centre", label: "Blood Centre" },
      { href: "/news-events", label: "News & Events" },
      { href: "/departments", label: "Facilities" },
      { href: "/hospital#donation", label: "Schemes" }
    ]
  },
  { href: "/contact", label: "Contact" }
];

export default function Header({ brandName = "Shree Sainath Hospital" }: { brandName?: string }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);

  // Close drawer on path change
  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileSubmenu(null);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleMobileSubmenu = (label: string) => {
    setOpenMobileSubmenu((prev) => (prev === label ? null : label));
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Shree Sainath Hospital home" onClick={() => setMobileOpen(false)}>
          <Image
            className="brand-logo"
            src="/images/shree-saibaba-trust-logo.png"
            alt=""
            width={492}
            height={492}
            priority
          />
          <span>{brandName}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            if (item.items) {
              const menuOpen = openMenu === item.label;
              return (
                <div
                  className={`nav-dropdown ${menuOpen ? "open" : ""}`}
                  key={item.label}
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
                  }}
                >
                  <button
                    className="nav-link nav-dropdown-trigger"
                    type="button"
                    aria-expanded={menuOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenMenu(menuOpen ? null : item.label)}
                  >
                    <span>{item.label}</span>
                    <LuChevronDown className="chevron" aria-hidden="true" />
                  </button>
                  <div className="nav-dropdown-menu" role="menu">
                    {item.items.map((subItem) => (
                      <Link key={subItem.label} href={subItem.href} role="menuitem" onClick={() => setOpenMenu(null)}>
                        <span className="dropdown-label">{subItem.label}</span>
                        <span className="dropdown-arrow" aria-hidden="true">→</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            const href = item.href ?? "/";
            const active = href === "/hospital" ? pathname === "/hospital" : pathname.startsWith(href);
            return (
              <Link key={item.label} href={href} className={`nav-link ${active ? "active" : ""}`}>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Quick Tools */}
        <div className="header-tools" aria-label="Quick contact links">
          <a className="tool-link whatsapp-tool" href="/contact#contact-options" aria-label="Contact us on WhatsApp">
            <FaWhatsapp aria-hidden="true" />
          </a>
          <a className="tool-link profile-tool" href="/contact" aria-label="Patient account">
            <LuUserRound aria-hidden="true" />
          </a>
          <a className="tool-link video-tool" href="/contact" aria-label="Video consultation">
            <LuVideo aria-hidden="true" />
          </a>
        </div>

        <Link className="donation-button header-donate-desktop" href="/hospital#donation">Donate Now</Link>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="mobile-drawer-overlay"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Navigation Drawer */}
      <aside
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileOpen ? "open" : ""}`}
        aria-label="Mobile navigation drawer"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-header">
          <div className="mobile-brand-title">
            <Image
              src="/images/shree-saibaba-trust-logo.png"
              alt=""
              width={36}
              height={36}
              className="drawer-logo"
            />
            <span>{brandName}</span>
          </div>
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <LuX aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-nav-links">
          {navItems.map((item) => {
            if (item.items) {
              const isExpanded = openMobileSubmenu === item.label;
              return (
                <div key={item.label} className="mobile-nav-group">
                  <button
                    type="button"
                    className={`mobile-nav-item mobile-group-toggle ${isExpanded ? "expanded" : ""}`}
                    onClick={() => toggleMobileSubmenu(item.label)}
                    aria-expanded={isExpanded}
                  >
                    <span>{item.label}</span>
                    <LuChevronDown className="mobile-chevron" aria-hidden="true" />
                  </button>
                  {isExpanded && (
                    <div className="mobile-submenu">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="mobile-sub-link"
                          onClick={() => setMobileOpen(false)}
                        >
                          <span>{sub.label}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            const href = item.href ?? "/";
            const active = href === "/hospital" ? pathname === "/hospital" : pathname.startsWith(href);
            return (
              <Link
                key={item.label}
                href={href}
                className={`mobile-nav-item ${active ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mobile-drawer-actions">
          <Link
            className="mobile-donate-btn"
            href="/hospital#donation"
            onClick={() => setMobileOpen(false)}
          >
            Donate Now
          </Link>

          <div className="mobile-quick-contacts">
            <a
              className="mobile-quick-btn whatsapp"
              href="https://wa.me/912423258555"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              <FaWhatsapp aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              className="mobile-quick-btn emergency"
              href="tel:+912423258555"
              onClick={() => setMobileOpen(false)}
            >
              <LuPhone aria-hidden="true" />
              <span>Call Hospital</span>
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}
