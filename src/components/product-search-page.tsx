
"use client";

import { useState, useMemo, useEffect, useCallback } from 'react';
import { Loader2, Search } from 'lucide-react';
import { productDatabase, platforms } from '@/lib/mock-data';
import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ProductCard } from '@/components/product-card';

// Helper function from the provided HTML
function parseNaturalLanguage(query: string): Partial<{[key: string]: string}> {
  if (!query || typeof query !== 'string') return {};
  
  const brands = ['nike', 'adidas', 'samsung', 'apple', 'levis', 'zara', 'h&m'];
  const products = ['shoes', 'tshirt', 'jeans', 'mobile', 'laptop', 'headphones', 'watch'];
  const sizes = ['xs', 's', 'm', 'l', 'xl', '6', '7', '8', '9', '10'];
  
  const lowerQuery = query.toLowerCase();
  
  const brand = brands.find(b => lowerQuery.includes(b)) || '';
  const product = products.find(p => lowerQuery.includes(p)) || '';
  const size = sizes.find(s => lowerQuery.includes(`size ${s}`) || lowerQuery.includes(` ${s} `)) || '';
  const pincodeMatch = lowerQuery.match(/\b\d{6}\b/);
  const pincode = pincodeMatch ? pincodeMatch[0] : '';
  
  return { brand, product, size, pincode };
}

export default function ProductSearchPage() {
  const [searchParams, setSearchParams] = useState({
    brand: 'all-brands',
    product: 'all-products',
    size: 'all-sizes',
    pincode: '',
    naturalSearch: ''
  });
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [resultsCountText, setResultsCountText] = useState("0 products found");

  const handleParamChange = (param: keyof typeof searchParams, value: string) => {
    setSearchParams(prev => ({ ...prev, [param]: value }));
  };

  const generateProductVariants = useCallback((productKey: string, currentSearchParams: typeof searchParams): Product[] => {
      const baseProduct = productDatabase[productKey as keyof typeof productDatabase];
      if (!baseProduct) return [];

      const products: Product[] = [];
      const numPlatforms = Math.floor(Math.random() * 3) + 5; // 5-7 platforms
      const shuffledPlatforms = [...platforms].sort(() => 0.5 - Math.random());
      
      const searchSize = currentSearchParams.size.startsWith('all-') ? '' : currentSearchParams.size;
      const searchPincode = currentSearchParams.pincode;

      for (let i = 0; i < numPlatforms; i++) {
          const platform = shuffledPlatforms[i];
          const priceVariation = 0.85 + Math.random() * 0.3; // ±15% price variation
          const finalPrice = Math.round(baseProduct.basePrice * platform.priceMultiplier * priceVariation);
          
          let productName = baseProduct.baseName;
          if (searchSize) {
              productName += ` Size ${searchSize.toUpperCase()}`;
          }

          let availability = 'In Stock';
          let delivery = platform.baseDelivery;
          if (searchPincode) {
              if (Math.random() < 0.15) {
                  availability = 'Not Available in ' + searchPincode;
                  delivery = 'N/A';
              } else if (Math.random() < 0.1) {
                  availability = 'Limited Stock';
              }
          }

          if (availability.startsWith('Not Available')) continue;

          products.push({
              id: `${productKey}-${platform.id}-${i}`,
              name: productName,
              price: finalPrice,
              store: platform.id,
              storeName: platform.name,
              availability: availability,
              deliveryTime: delivery,
              rating: (3.5 + Math.random() * 1.5).toFixed(1),
              url: `https://${platform.id}.com`,
              brand: productKey.split('-')[0] || 'Unknown',
              type: baseProduct.category,
              size: searchSize || 'N/A',
              imageHint: baseProduct.category,
              imageUrl: 'https://picsum.photos/seed/product/400'
          });
      }

      return products;
  }, []);

  const handleSearch = useCallback(() => {
    setLoading(true);
    setResults([]);

    setTimeout(() => {
        let tempParams = { ...searchParams };

        if (tempParams.naturalSearch.trim()) {
            const parsed = parseNaturalLanguage(tempParams.naturalSearch);
            tempParams = { 
                ...tempParams,
                brand: tempParams.brand === 'all-brands' ? (parsed.brand || 'all-brands') : tempParams.brand,
                product: tempParams.product === 'all-products' ? (parsed.product || 'all-products') : tempParams.product,
                size: tempParams.size === 'all-sizes' ? (parsed.size || 'all-sizes') : tempParams.size,
                pincode: tempParams.pincode || parsed.pincode || '',
            };
        }

        const currentSearchParams = {
            brand: tempParams.brand.startsWith('all-') ? '' : tempParams.brand,
            product: tempParams.product.startsWith('all-') ? '' : tempParams.product,
            size: tempParams.size.startsWith('all-') ? '' : tempParams.size,
            pincode: tempParams.pincode,
            naturalSearch: tempParams.naturalSearch,
        };

        let products: Product[] = [];
        const searchKeys = new Set<string>();

        if (currentSearchParams.brand && currentSearchParams.product) {
            const key = `${currentSearchParams.brand}-${currentSearchParams.product}`;
            if (productDatabase[key as keyof typeof productDatabase]) searchKeys.add(key);
        }

        if (currentSearchParams.brand) {
            Object.keys(productDatabase).forEach(key => {
                if (key.startsWith(currentSearchParams.brand + '-')) searchKeys.add(key);
            });
        }
        
        if (currentSearchParams.product) {
            if (productDatabase[currentSearchParams.product as keyof typeof productDatabase]) searchKeys.add(currentSearchParams.product);
            Object.keys(productDatabase).forEach(key => {
                if (key.endsWith('-' + currentSearchParams.product)) searchKeys.add(key);
            });
        }
        
        if (searchKeys.size === 0) {
            ['nike-shoes', 'adidas-tshirt', 'samsung-mobile'].forEach(k => searchKeys.add(k));
        }
        
        searchKeys.forEach(key => {
            const generated = generateProductVariants(key, tempParams);
            if (generated) products.push(...generated);
        });

        if (products.length === 0) {
            const generated = generateProductVariants('tshirt', tempParams);
            if(generated) products.push(...generated);
        }

        products.sort((a, b) => a.price - b.price);
        
        setResults(products);
        setResultsCountText(`${products.length} products found across ${new Set(products.map(p => p.store)).size} platforms`);
        setLoading(false);
    }, 1500);

  }, [searchParams, generateProductVariants]);

  useEffect(() => {
    handleSearch();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if(searchParams.naturalSearch.length > 10) {
      const parsed = parseNaturalLanguage(searchParams.naturalSearch);
      setSearchParams(prev => ({
        ...prev,
        brand: parsed.brand || prev.brand,
        product: parsed.product || prev.product,
        size: parsed.size || prev.size,
        pincode: parsed.pincode || prev.pincode,
      }));
    }
  }, [searchParams.naturalSearch]);


  return (
    <>
      <section className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 shadow-lg mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {/* Filters */}
            <div className="space-y-2">
                <Label htmlFor="brand" className="text-white font-semibold">Brand</Label>
                <Select value={searchParams.brand} onValueChange={(v) => handleParamChange('brand', v)}>
                    <SelectTrigger id="brand" className="bg-white/20 border-white/30 text-white">
                        <SelectValue placeholder="Select Brand" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all-brands">All Brands</SelectItem>
                        <SelectItem value="nike">Nike</SelectItem>
                        <SelectItem value="adidas">Adidas</SelectItem>
                        <SelectItem value="samsung">Samsung</SelectItem>
                        <SelectItem value="apple">Apple</SelectItem>
                        <SelectItem value="levis">Levi's</SelectItem>
                        <SelectItem value="zara">Zara</SelectItem>
                        <SelectItem value="h&m">H&M</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="product" className="text-white font-semibold">Product Type</Label>
                 <Select value={searchParams.product} onValueChange={(v) => handleParamChange('product', v)}>
                    <SelectTrigger id="product" className="bg-white/20 border-white/30 text-white">
                        <SelectValue placeholder="Select Product" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all-products">All Products</SelectItem>
                        <SelectItem value="shoes">Shoes</SelectItem>
                        <SelectItem value="tshirt">T-Shirt</SelectItem>
                        <SelectItem value="jeans">Jeans</SelectItem>
                        <SelectItem value="mobile">Mobile Phone</SelectItem>
                        <SelectItem value="laptop">Laptop</SelectItem>
                        <SelectItem value="headphones">Headphones</SelectItem>
                        <SelectItem value="watch">Watch</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="size" className="text-white font-semibold">Size</Label>
                <Select value={searchParams.size} onValueChange={(v) => handleParamChange('size', v)}>
                    <SelectTrigger id="size" className="bg-white/20 border-white/30 text-white">
                        <SelectValue placeholder="Select Size" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all-sizes">All Sizes</SelectItem>
                        <SelectItem value="xs">XS</SelectItem>
                        <SelectItem value="s">S</SelectItem>
                        <SelectItem value="m">M</SelectItem>
                        <SelectItem value="l">L</SelectItem>
                        <SelectItem value="xl">XL</SelectItem>
                        <SelectItem value="6">Size 6</SelectItem>
                        <SelectItem value="7">Size 7</SelectItem>
                        <SelectItem value="8">Size 8</SelectItem>
                        <SelectItem value="9">Size 9</SelectItem>
                        <SelectItem value="10">Size 10</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="pincode" className="text-white font-semibold">Pincode</Label>
                <Input type="text" id="pincode" placeholder="Enter pincode (e.g., 411014)" value={searchParams.pincode} onChange={(e) => handleParamChange('pincode', e.target.value)} maxLength={6} className="bg-white/20 border-white/30 text-white placeholder:text-white/70" />
            </div>

            {/* Natural Language Search */}
            <div className="md:col-span-2 space-y-2">
                <Label htmlFor="naturalSearch" className="text-white font-semibold">Or use Natural Language Search</Label>
                <div className="relative">
                    <Input 
                        type="text" 
                        id="naturalSearch" 
                        placeholder="e.g., Nike running shoes size 9 in 411014" 
                        value={searchParams.naturalSearch} 
                        onChange={(e) => handleParamChange('naturalSearch', e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/70 h-14 text-lg pr-16"
                    />
                    <Button onClick={handleSearch} size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-gradient-to-r from-primary to-accent hover:scale-105 transition-transform">
                        <Search />
                    </Button>
                </div>
            </div>
        </div>
      </section>

      {loading && (
        <div className="text-center p-10 text-white flex flex-col items-center justify-center">
          <Loader2 className="animate-spin text-3xl h-10 w-10" />
          <p className="mt-2">Searching across multiple platforms...</p>
        </div>
      )}
      
      {!loading && (
        <section className="bg-white rounded-2xl p-7 shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 pb-4 border-b-2">
              <h2 className="text-2xl font-bold">Search Results</h2>
              <p className="font-semibold text-primary">{resultsCountText}</p>
            </div>
            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {results.map((product, index) => (
                  <ProductCard key={product.id} product={product} isBest={index === 0} />
                ))}
              </div>
            ) : (
                <div className="flex flex-col items-center justify-center rounded-lg py-24 text-center">
                    <Search className="h-16 w-16 text-muted-foreground" />
                    <h3 className="mt-4 font-headline text-xl font-semibold">No products found</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Try adjusting your search or filters.
                    </p>
                </div>
            )}
        </section>
      )}
    </>
  );

    