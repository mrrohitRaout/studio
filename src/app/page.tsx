import { Header } from "@/components/layout/header";
import ProductSearchPage from "@/components/product-search-page";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <ProductSearchPage />
      </main>
    </div>
  );
}
