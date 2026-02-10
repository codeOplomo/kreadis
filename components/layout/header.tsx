'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, Globe, LogIn, ShoppingCart } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'

const LANGUAGES = [
  { code: 'EN', label: 'English' },
  { code: 'FR', label: 'Français' },
  { code: 'IT', label: 'Italiano' },
  { code: 'RU', label: 'Русский' },
  { code: 'ZH', label: '中文' },
]

const PRODUCTS_MENU = [
  {
    title: 'Categories',
    items: [
      { label: 'Seating', href: '/products/seating' },
      { label: 'Tables', href: '/products/tables' },
      { label: 'Storage', href: '/products/storage' },
      { label: 'Lighting', href: '/products/lighting' },
    ],
  },
  {
    title: 'Collections',
    items: [
      { label: 'Modern Minimalist', href: '/collections/modern-minimalist' },
      { label: 'Classic Contemporary', href: '/collections/classic' },
      { label: 'Artisan Heritage', href: '/collections/artisan' },
    ],
  },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [language, setLanguage] = useState('EN')
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-white shadow-md border-b border-accent'
          : 'bg-background border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-light tracking-wider">
              KREADIS
            </div>
          </Link>

          {/* Navigation - Desktop */}
          <NavigationMenu className="hidden md:flex mx-auto">
            <NavigationMenuList>
              {/* Products */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent text-foreground">
                  Products
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-full md:w-max p-8 grid grid-cols-2 gap-8 bg-background">
                    {PRODUCTS_MENU.map((section) => (
                      <div key={section.title}>
                        <h4 className="text-sm font-semibold text-foreground mb-4">
                          {section.title}
                        </h4>
                        <ul className="space-y-3">
                          {section.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Collections */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent text-foreground">
                  Collections
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-max p-8 bg-background">
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/collections"
                          className="text-sm font-semibold text-foreground hover:text-muted-foreground transition-colors"
                        >
                          All Collections
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/collections/new-arrivals"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          New Arrivals
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/collections/bestsellers"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Bestsellers
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/collections/limited-edition"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Limited Edition
                        </Link>
                      </li>
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Other Links */}
              {[
                { label: 'Projects', href: '/projects' },
                { label: 'Atmospheres', href: '/atmospheres' },
                { label: 'Materials', href: '/materials' },
              ].map((item) => (
                <NavigationMenuItem key={item.href}>
                  <Link href={item.href} className="px-2 py-1 text-sm text-foreground hover:text-muted-foreground transition-colors">
                    {item.label}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right Side Icons */}
          <div className="flex items-center gap-6">
            {/* Search */}
            {/* <button
              className="text-foreground hover:text-muted-foreground transition-colors p-1"
              aria-label="Search"
            >
              <Search size={20} />
            </button> */}

            {/* Language Selector */}
            {/* <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-muted-foreground transition-colors">
                <Globe size={20} />
                <span className="text-xs font-medium hidden sm:inline">
                  {language}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background border-accent">
                {LANGUAGES.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={cn(
                      'text-sm cursor-pointer',
                      language === lang.code && 'font-semibold'
                    )}
                  >
                    {lang.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu> */}

            {/* Cart */}
            {/* <Link
              href="/cart"
              className="relative text-foreground hover:text-muted-foreground transition-colors p-1"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-foreground text-background text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link> */}

            {/* Login */}
            {/* <Link
              href="/login"
              className="text-foreground hover:text-muted-foreground transition-colors text-sm font-medium hidden sm:inline"
            >
              Login
            </Link> */}
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden px-4 pb-4">
        <button className="w-full text-left text-foreground hover:text-muted-foreground transition-colors text-sm font-medium">
          Menu
        </button>
      </div>
    </header>
  )
}
