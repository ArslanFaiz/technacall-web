"use client"

import { useState, useEffect, useRef } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X, ChevronDown, User, LogOut } from "lucide-react"
import { Button } from "../ui/button"
import { navItems } from "../../constants"
import api from "../../api/api"

interface UserType {
  name: string
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false) // Dropdown state
  const [profileOpen, setProfileOpen] = useState(false) // Profile dropdown
  const [user, setUser] = useState<UserType | null>(null)
  const location = useLocation()

  const profileRef = useRef<HTMLDivElement>(null)

  // 🔹 Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await api.get("https://technacallcanadabackend-production.up.railway.app/api/auth/profile")
        if (response.data.success) {
          const userData = response.data.data.user
          setUser(userData)
          localStorage.setItem("user", JSON.stringify(userData))
        }
      } catch (err) {
        console.error("Profile fetch error:", err)
        setUser(null)
        localStorage.removeItem("user")
      }
    }

    fetchUserProfile()
  }, [])


  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  // Logout handler
// Logout handler with API call
const handleLogout = async () => {
  const refreshToken = localStorage.getItem("https://technacallcanadabackend-production.up.railway.app/api/auth/refresh-token");

  try {
    if (refreshToken) {
      await api.post("https://technacallcanadabackend-production.up.railway.app/api/auth/logout", { refreshToken });
    }
  } catch (err) {
    console.error("Logout API error:", err);
  } finally {
    // Always clear local storage
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    setProfileOpen(false);
    window.location.href = "/login"; // redirect to login
  }
};

  const filteredNavItems = navItems.filter(
    (item) => item.name.toLowerCase() !== "portfolio"
  )

  const servicesOptions = ["Booking Services", "Recruiting Services", "Outsourcing"]

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border-b border-gray-200/50 dark:border-gray-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
            <span className="text-white font-extrabold text-base sm:text-lg tracking-tight">TC</span>
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span className="font-extrabold text-lg sm:text-xl md:text-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent tracking-tight group-hover:from-blue-700 group-hover:to-cyan-600 transition-all duration-300">
            Technacall Canada
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 font-medium tracking-wide relative">
          {filteredNavItems.map((item, i) => {
            const isItemActive = location.pathname === item.path
            return item.name.toLowerCase() === "services" ? (
              <div
                key={i}
                className="relative group"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink
                  to={item.path ?? "#"}
                  className="relative font-semibold text-sm xl:text-base transition-all duration-300 text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 flex items-center gap-1.5 py-2 group/nav"
                >
                  <span className="relative z-10">{item.name}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                  <span className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 group-hover/nav:w-full"></span>
                </NavLink>

                <div
                  className={`absolute top-full left-0 mt-3 w-56 bg-white/98 dark:bg-gray-800/98 backdrop-blur-xl border border-gray-200/80 dark:border-gray-700/80 rounded-xl shadow-2xl shadow-gray-900/10 dark:shadow-gray-900/50 py-2 transition-all duration-300 z-50 overflow-hidden
                  ${servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-900/10 dark:to-cyan-900/5 pointer-events-none"></div>
                  {servicesOptions.map((option, idx) => (
                    <NavLink
                      key={idx}
                      to={`/services/${option.toLowerCase().replace(/\s+/g, "-")}`}
                      className="relative block px-5 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50/50 dark:hover:from-blue-900/20 dark:hover:to-cyan-900/10 transition-all duration-200 group/item"
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200"></span>
                        {option}
                      </span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={i}
                to={item.path ?? "#"}
                className={({ isActive }) => {
                  const active = isActive || isItemActive
                  return `relative font-semibold text-sm xl:text-base transition-all duration-300 py-2 group/nav ${
                    active 
                      ? "text-blue-600 dark:text-blue-400" 
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`
                }}
              >
                <span className="relative z-10">{item.name}</span>
                <span 
                  className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 ${
                    isItemActive ? 'w-full' : 'w-0'
                  } group-hover/nav:w-full`}
                ></span>
              </NavLink>
            )
          })}
        </nav>

        {/* Right side: Contact + Desktop User/Login */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 relative w-auto">
          <NavLink to="/contact">
            <Button className="hidden sm:inline-flex cursor-pointer bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-700 hover:via-blue-600 hover:to-cyan-600 text-white font-semibold text-sm px-5 xl:px-6 py-2 xl:py-2.5 rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-all duration-300 border border-blue-400/20">
              CONTACT
            </Button>
          </NavLink>

          {/* ✅ Show Login if not logged in */}
          {!user ? (
            <NavLink to="/login">
              <Button className="bg-gradient-to-r cursor-pointer from-purple-600 via-pink-500 to-rose-500 hover:from-purple-700 hover:via-pink-600 hover:to-rose-600 text-white font-semibold text-sm px-5 xl:px-6 py-2 xl:py-2.5 rounded-full shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 border border-pink-400/20">
                LOGIN
              </Button>
            </NavLink>
          ) : (
            <div ref={profileRef} className="relative flex items-center gap-3">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="relative w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-110 active:scale-95 transition-all duration-300 group/profile"
              >
                <User className="w-5 h-5 text-white transition-transform duration-300 group-hover/profile:scale-110" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/profile:opacity-100 transition-opacity duration-300"></div>
              </button>
              <span className="text-gray-800 dark:text-gray-200 font-semibold text-sm xl:text-base max-w-[120px] xl:max-w-[150px] truncate">{user.name}</span>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-44 bg-white/98 dark:bg-gray-800/98 backdrop-blur-xl border border-gray-200/80 dark:border-gray-700/80 rounded-xl shadow-2xl shadow-gray-900/10 dark:shadow-gray-900/50 py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-blue-50/30 dark:from-gray-900/50 dark:to-blue-900/10 pointer-events-none"></div>
                  <Link to={"/login"}>
                    <button
                      onClick={handleLogout}
                      className="relative w-full text-left px-5 cursor-pointer py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-gradient-to-r hover:from-red-50 hover:to-rose-50/50 dark:hover:from-red-900/20 dark:hover:to-rose-900/10 transition-all duration-200 group/logout"
                    >
                      <div className="flex items-center gap-2.5">
                        <LogOut className="w-4 h-4 transition-transform duration-200 group-hover/logout:-translate-x-1" /> 
                        <span>Logout</span>
                      </div>
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden relative w-10 h-10 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-300 active:scale-95"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="relative w-6 h-6">
            <Menu className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${mobileOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`} />
            <X className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${mobileOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`} />
          </div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        mobileOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50 px-6 py-6 flex flex-col gap-4 shadow-lg">
          {filteredNavItems.map((item, i) =>
            item.name.toLowerCase() === "services" ? (
              <div key={i} className="flex flex-col border-b border-gray-200/50 dark:border-gray-800/50 pb-4 last:border-b-0">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center justify-between font-semibold text-base text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 py-2 group"
                >
                  <span>{item.name}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${servicesOpen ? "max-h-48 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                  <div className="flex flex-col ml-4 gap-2 pl-4 border-l-2 border-blue-200 dark:border-blue-800">
                    {servicesOptions.map((option, idx) => (
                      <NavLink
                        key={idx}
                        to={`/services/${option.toLowerCase().replace(/\s+/g, "-")}`}
                        onClick={() => {
                          setMobileOpen(false)
                          setServicesOpen(false)
                        }}
                        className="text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:translate-x-1 transition-all duration-200 py-1.5"
                      >
                        {option}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={i}
                to={item.path ?? "#"}
                className={({ isActive }) => {
                  const active = isActive || location.pathname === item.path
                  return `font-semibold text-base transition-all duration-200 py-2 border-b border-gray-200/50 dark:border-gray-800/50 last:border-b-0 ${
                    active 
                      ? "text-blue-600 dark:text-blue-400" 
                      : "text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
                  }`
                }}
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </NavLink>
            )
          )}

          {/* ✅ Contact & Login/Logout in mobile view */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-gray-200/50 dark:border-gray-800/50">
            <NavLink to="/contact" onClick={() => setMobileOpen(false)} className="flex-1 sm:flex-none">
              <Button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-700 hover:via-blue-600 hover:to-cyan-600 text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-all duration-300">
                CONTACT
              </Button>
            </NavLink>

            {!user ? (
              <NavLink to="/login" onClick={() => setMobileOpen(false)} className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 hover:from-purple-700 hover:via-pink-600 hover:to-rose-600 text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300">
                  LOGIN
                </Button>
              </NavLink>
            ) : (
              <Link to={"/login"} className="flex-1 sm:flex-none">
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileOpen(false)
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg px-4 py-2.5 transition-all duration-200 font-semibold text-sm border border-red-200 dark:border-red-800/50 hover:border-red-300 dark:hover:border-red-700"
                >
                  <LogOut className="w-5 h-5" /> 
                  <span>Logout</span>
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
