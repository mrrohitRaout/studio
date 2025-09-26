import ProductSearchPage from "@/components/product-search-page";

export default function Home() {
  return (
    <div className="container mx-auto p-5">
      <header className="text-center text-white mb-10">
        <h1 className="text-5xl font-bold mb-2 shadow-lg">
          <i className="fas fa-tags"></i> PriceWise
        </h1>
        <p className="text-lg opacity-90">AI-Powered Price Comparison Across Top E-commerce Platforms</p>
      </header>
      <main>
        <div className="bg-white/10 text-white text-center p-3 rounded-lg mb-5 backdrop-blur-sm">
            <i className="fas fa-info-circle"></i> Demo Version - Showing simulated results from multiple platforms.
        </div>
        <ProductSearchPage />
      </main>
    </div>
  );
}
