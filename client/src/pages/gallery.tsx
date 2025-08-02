import Navigation from "@/components/navigation";
import GallerySection from "@/components/gallery-section";
import Footer from "@/components/footer";

export default function Gallery() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <GallerySection />
      <Footer />
    </div>
  );
}