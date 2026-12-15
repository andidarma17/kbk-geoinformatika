import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { asset } from "../utils/asset.js";

const navStructure = [
  { type: "path", to: "/", label: "Home" },
  { type: "path", to: "/about", label: "About" },
  {
    type: "dropdown",
    label: "Research",
    items: [
      { to: "/research", label: "Field of Study (Ontology)" },
      { to: "/projects", label: "Projects" },
      { to: "/publications", label: "Publications" },
      { to: "/intellectual-property", label: "Intellectual Property/Patent" },
      { to: "/community-services", label: "Community Services" }
    ]
  },
  {
    type: "dropdown",
    label: "People & Resources",
    items: [
      { to: "/people", label: "People" },
      { to: "/facilities", label: "Facilities" }
    ]
  },
  { type: "path", to: "/news", label: "News" }
];

const isWithin = (pathname, to) => pathname === to || pathname.startsWith(`${to}/`);

function Dropdown({ item, openMenu, setOpenMenu, pathname }) {
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const isOpen = openMenu === item.label;
  const isActive = item.items.some((sub) => isWithin(pathname, sub.to));

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }

    // Changed 'mousedown' to 'click'
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [setOpenMenu]);

  return (
    <div className="relative" ref={ref} onKeyDown={(event) => {
      if (event.key === "Escape" && isOpen) {
        setOpenMenu(null);
        buttonRef.current?.focus();
      }
    }}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={(e) => {
          e.stopPropagation(); // Prevents immediate close on open
          setOpenMenu(isOpen ? null : item.label);
        }}
        className={`flex items-center gap-1 text-[14.5px] font-medium hover:text-navy transition-colors ${isActive ? "text-navy" : "text-gray-500"}`}
      >
        {item.label}
        <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
        </svg>
      </button>

      {isOpen && (
        <div role="menu" aria-label={item.label} className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-md shadow-sm py-1.5 min-w-[250px] z-50">
          {item.items.map((sub) => (
            <NavLink
              key={sub.to}
              to={sub.to}
              role="menuitem"
              onClick={() => setOpenMenu(null)}
              className={({ isActive: active }) => `block px-4 py-2 text-[14px] hover:bg-gray-50 hover:text-navy ${active ? "text-navy font-semibold" : "text-gray-600"}`}
            >
              {sub.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile panel
  const [openMenu, setOpenMenu] = useState(null); // desktop dropdown
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setOpen(false);
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-3 flex items-center justify-between">
        <Link to="/" className="shrink-0" aria-label="KBK Geoinformatika — Home">
          <img src={asset("/geoinfo.svg")} alt="KBK Geoinformatika" width="1360" height="300" className="h-12 w-auto max-w-full object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navStructure.map((item) =>
            item.type === "dropdown" ? (
              <Dropdown key={item.label} item={item} openMenu={openMenu} setOpenMenu={setOpenMenu} pathname={location.pathname} />
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `text-[14.5px] font-medium hover:text-navy transition-colors ${isActive ? "text-navy" : "text-gray-500"}`}
              >
                {item.label}
              </NavLink>
            )
          )}
          <NavLink
            to="/contact"
            className={({ isActive }) => `${isActive ? "bg-amber text-navy" : "bg-navy text-white hover:bg-navy-dark"} px-5 py-2 rounded-md text-sm font-semibold transition-colors`}
          >
            Contact
          </NavLink>
        </nav>

        <button
          className="lg:hidden flex flex-col gap-1.5 p-1.5"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="w-5 h-0.5 bg-gray-900" />
          <span className="w-5 h-0.5 bg-gray-900" />
          <span className="w-5 h-0.5 bg-gray-900" />
        </button>
      </div>

      {open && (
        <div className="lg:hidden px-6 pb-4 border-t border-gray-200 flex flex-col">
          {navStructure.map((item) =>
            item.type === "dropdown" ? (
              <div key={item.label} className="py-2.5 border-b border-gray-100">
                <div className="text-[13px] font-semibold text-gray-500 uppercase mb-1.5">
                  {item.label}
                </div>
                <div className="flex flex-col gap-2 pl-2">
                  {item.items.map((sub) => (
                    <NavLink key={sub.to} to={sub.to} className={({ isActive }) => `text-[15px] ${isActive ? "text-navy font-semibold" : "text-gray-700"}`}>
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `py-2.5 text-[15px] border-b border-gray-100 ${isActive ? "text-navy font-semibold" : "text-gray-700"}`}>
                {item.label}
              </NavLink>
            )
          )}
          <NavLink to="/contact" className="py-2.5 text-[15px] font-semibold text-navy">
            Contact
          </NavLink>
        </div>
      )}
    </header>
  );
}
