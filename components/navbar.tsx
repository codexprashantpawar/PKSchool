
'use client'
import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, ChevronRight, User, Search } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Define the type for menu items
type MenuItem = {
  name: string
  href: string
  dropdown?: { name: string; href: string }[]  
}

// Define the menu structure
const menuItems: MenuItem[] = [
 
  {
    name: "Home",
    href: "/",
  },
  {
    name: "MPD",
    href: "/mpd",
 
  },
  {
    name: "About",
    href: "/about",
    dropdown: [
      { name: "Vision & Mission", href: "/about/vision-mission" },
      // { name: "Our History", href: "/about/history" },
      { name: "Chairman's Desk", href: "/about/chairman-desk" },
      { name: "Principal Desk", href: "/about/principal-desk" },
      { name: "Infrastructure", href: "/about/infrastructure" },
      { name:"School MGMT Committee", href: "/about/school-mgmt-committe" },
      { name:"TC Format", href: "/TC.pdf" },
     
     
     
    ],
  },
  {
    name: "Faculty",
    href: "#",
    dropdown: [
      { name: "Staff", href: "/faculty/staff" },
      { name: "Teacher Training", href: "#" },
    
    ],
  },
  {
    name: "Admission",
    href: "/admission",
    // dropdown: [
    //   { name: "Admission Process", href: "/admission/process" },
    //   { name: "Fee Structure", href: "/admission/fee-structure" },
    // ],
  },
 
  {
    name: "Gallery",
    href: "#",
    dropdown:[
      {name:"Photo Gallery ", href:"/gallery/photos"},
      {name:"Video ", href:"/gallery/video"}
    ]
  },
  {
    name: "Contact",
    href: "/contact",
  },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openMobileDropdowns, setOpenMobileDropdowns] = useState<string[]>([])
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Toggle mobile dropdown
  const toggleMobileDropdown = (name: string) => {
    setOpenMobileDropdowns((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]))
  }

  // Check if mobile dropdown is open
  const isMobileDropdownOpen = (name: string) => {
    return openMobileDropdowns.includes(name)
  }

  return (
    <nav
      className={`bg-white sticky top-0  z-50 transition-all duration-300 ${scrolled ? "shadow-medium py-2" : "shadow-soft py-4"}`}
      style={{height:'100px'}}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo and Name */}
          <Link href="/" className="flex items-center group ">
            <img 
              src="/Pk-logo.png" 
              alt="P K International School" 
              className=" transition-transform duration-300 group-hover:scale-105 "
              style={{height:'80px',width:'100px'}} 
            />
            <div className="flex flex-col ml-3">
              
              <span className="text-xl font-bold font-heading text-primary">P K International School</span>
              
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center text-secondary hover:text-primary font-medium transition-colors focus:outline-none px-3 py-2 rounded-md hover:bg-smoke">
                      {item.name} <ChevronDown className="ml-1 h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="w-48 animate-scale shadow-medium">
                      {item.dropdown.map((dropdownItem) => (
                        <DropdownMenuItem key={dropdownItem.name} asChild>
                          <Link
                            href={dropdownItem.href}
                            className="w-full cursor-pointer hover:bg-smoke hover:text-primary"
                          >
                            {dropdownItem.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    href={item.href}
                    className="text-secondary hover:text-primary font-medium transition-colors px-3 py-2 rounded-md hover:bg-smoke block"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-secondary hover:text-primary p-2 rounded-full hover:bg-smoke transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Button className="bg-primary hover:bg-primary-600 text-white font-medium shadow-teal-glow">
              <User className="mr-2 h-4 w-4" />
              Login
            </Button>
            <Button className="bg-secondary hover:bg-secondary-800 text-white font-medium">Apply Now</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-secondary hover:text-primary p-2 rounded-full hover:bg-smoke transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-secondary hover:text-primary p-2 rounded-md hover:bg-smoke transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="py-3 border-t mt-3 animate-slideDown">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full py-2 px-4 pr-10 rounded-md border border-smoke-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-body" />
            </div>
          </div>
        )}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4 animate-slideDown">
            <div className="flex flex-col space-y-1">
              {menuItems.map((item) => (
                <div key={item.name} className="border-b border-smoke pb-2">
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => toggleMobileDropdown(item.name)}
                        className="flex w-full justify-between items-center text-secondary hover:text-primary font-medium py-2 transition-colors"
                      >
                        {item.name}
                        <ChevronRight
                          className={`h-5 w-5 transition-transform duration-300 ${isMobileDropdownOpen(item.name) ? "rotate-90" : ""}`}
                        />
                      </button>
                      {isMobileDropdownOpen(item.name) && (
                        <div className="pl-4 mt-1 space-y-1 border-l-2 border-primary-100 animate-slideDown">
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.name}
                              href={dropdownItem.href}
                              className="block text-body hover:text-primary text-sm py-2 transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block text-secondary hover:text-primary font-medium py-2 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile Action Buttons */}
              <div className="pt-4 flex flex-col space-y-2">
                <Button className="bg-primary hover:bg-primary-600 text-white font-medium shadow-teal-glow">
                  <User className="mr-2 h-4 w-4" />
                  Login
                </Button>
                <Button className="bg-secondary hover:bg-secondary-800 text-white font-medium">Apply Now</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
