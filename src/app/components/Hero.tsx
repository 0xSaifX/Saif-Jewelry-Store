import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1756792339487-d044709b27f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGpld2VscnklMjBkaXNwbGF5fGVufDF8fHx8MTc2NjY5MzU5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Artisan Jewelry Display"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h2 className="text-5xl md:text-6xl mb-4">
            Handcrafted Elegance
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Discover unique, artisan-made jewelry pieces that tell your story
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100">
              Shop Collection
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
