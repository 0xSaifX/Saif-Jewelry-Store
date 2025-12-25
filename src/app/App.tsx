import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FeaturedCollections } from "./components/FeaturedCollections";
import { ProductCard, Product } from "./components/ProductCard";
import { Footer } from "./components/Footer";

// Mock product data
const allProducts: Product[] = [
  {
    id: 1,
    name: "Celestial Diamond Ring",
    price: 1299.99,
    category: "Rings",
    image: "https://images.unsplash.com/photo-1638382875827-9be89d76946e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwcmluZ3N8ZW58MXx8fHwxNzY2NTk3NTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Exquisite 18k gold ring featuring a brilliant-cut diamond center stone",
  },
  {
    id: 2,
    name: "Golden Chain Necklace",
    price: 899.99,
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1755151606128-7ca2f97e46ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc2NjYyMTg3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Elegant 14k gold chain necklace with delicate craftsmanship",
  },
  {
    id: 3,
    name: "Diamond Stud Earrings",
    price: 799.99,
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwZWFycmluZ3N8ZW58MXx8fHwxNzY2NjYzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Classic diamond studs perfect for any occasion",
  },
  {
    id: 4,
    name: "Artisan Woven Bracelet",
    price: 349.99,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1721103418981-0ee59b80592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYnJhY2VsZXR8ZW58MXx8fHwxNzY2NTk4Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Handwoven bracelet with intricate metalwork details",
  },
  {
    id: 5,
    name: "Gemstone Pendant",
    price: 549.99,
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1762337383928-ed5e352977d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW1zdG9uZSUyMHBlbmRhbnR8ZW58MXx8fHwxNzY2NjU3OTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Beautiful pendant featuring a rare gemstone in silver setting",
  },
  {
    id: 6,
    name: "Sapphire Halo Ring",
    price: 1599.99,
    category: "Rings",
    image: "https://images.unsplash.com/photo-1638382875827-9be89d76946e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwcmluZ3N8ZW58MXx8fHwxNzY2NTk3NTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Stunning sapphire surrounded by a halo of diamonds",
  },
  {
    id: 7,
    name: "Pearl Drop Earrings",
    price: 429.99,
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwZWFycmluZ3N8ZW58MXx8fHwxNzY2NjYzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Elegant freshwater pearl earrings with gold accents",
  },
  {
    id: 8,
    name: "Charm Bracelet",
    price: 299.99,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1721103418981-0ee59b80592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYnJhY2VsZXR8ZW58MXx8fHwxNzY2NTk4Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Silver charm bracelet with customizable pendants",
  },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === "") {
      setFilteredProducts(allProducts);
    } else {
      const filtered = allProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={handleSearch} />
      
      {searchQuery === "" ? (
        <>
          <Hero />
          <FeaturedCollections />
        </>
      ) : (
        <section className="py-16 flex-1">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <h2 className="text-3xl mb-2">
                Search Results for "{searchQuery}"
              </h2>
              <p className="text-gray-600">
                Found {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
              </p>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-gray-600 mb-4">
                  No products found matching your search.
                </p>
                <p className="text-gray-500">
                  Try searching with different keywords or browse our collections.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {searchQuery === "" && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4">Latest Arrivals</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover our newest handcrafted pieces
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
