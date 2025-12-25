import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { Input } from "./ui/input";

interface HeaderProps {
  onSearch: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h1 className="text-2xl tracking-wider">ARTISAN</h1>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#collections" className="hover:text-gray-600 transition-colors">
              Collections
            </a>
            <a href="#rings" className="hover:text-gray-600 transition-colors">
              Rings
            </a>
            <a href="#necklaces" className="hover:text-gray-600 transition-colors">
              Necklaces
            </a>
            <a href="#earrings" className="hover:text-gray-600 transition-colors">
              Earrings
            </a>
            <a href="#bracelets" className="hover:text-gray-600 transition-colors">
              Bracelets
            </a>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search jewelry..."
                value={searchQuery}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 w-full"
              />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="hover:text-gray-600 transition-colors">
              <Heart className="w-6 h-6" />
            </button>
            <button className="hover:text-gray-600 transition-colors">
              <User className="w-6 h-6" />
            </button>
            <button className="hover:text-gray-600 transition-colors relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden mt-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search jewelry..."
              value={searchQuery}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 w-full"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-gray-200 pt-4">
            <a href="#collections" className="hover:text-gray-600 transition-colors">
              Collections
            </a>
            <a href="#rings" className="hover:text-gray-600 transition-colors">
              Rings
            </a>
            <a href="#necklaces" className="hover:text-gray-600 transition-colors">
              Necklaces
            </a>
            <a href="#earrings" className="hover:text-gray-600 transition-colors">
              Earrings
            </a>
            <a href="#bracelets" className="hover:text-gray-600 transition-colors">
              Bracelets
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
