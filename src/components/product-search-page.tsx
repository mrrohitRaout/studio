"use client";

import { useState, useMemo, useEffect } from 'react';
import {
  MapPin,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
} from 'lucide-react';
import { mockProducts, filterOptions } from '@/lib/mock-data';
import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ProductCard } from '@/components/product-card';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function ProductSearchPage() {
  const [searchQuery, setSearchQuery] = useState('Nike running shoes');
  const [pincode, setPincode] = useState('411014');
  const [brand, setBrand] = useState('All');
  const [productType, setProductType] = useState('Shoes');
  const [size, setSize] = useState('All');
  const [results, setResults] = useState<Product[]>([]);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const availableSizes = useMemo(() => {
    if (productType === 'Shoes') return filterOptions.sizes.Shoes;
    if (productType === 'T-shirt') return filterOptions.sizes['T-shirt'];
    return [];
  }, [productType]);

  useEffect(() => {
    // Reset size filter when product type changes
    setSize('All');
  }, [productType]);

  const handleSearch = () => {
    let filteredProducts = mockProducts;

    // Filter by search query
    if (searchQuery) {
      const lowercasedQuery = searchQuery.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(lowercasedQuery) ||
          product.brand.toLowerCase().includes(lowercasedQuery) ||
          product.type.toLowerCase().includes(lowercasedQuery)
      );
    }

    // Filter by brand
    if (brand !== 'All') {
      filteredProducts = filteredProducts.filter((p) => p.brand === brand);
    }

    // Filter by product type
    if (productType !== 'All') {
      filteredProducts = filteredProducts.filter((p) => p.type === productType);
    }

    // Filter by size
    if (size !== 'All') {
      filteredProducts = filteredProducts.filter((p) => p.size === size);
    }

    // Sort by price (lowest first), and put out-of-stock items last
    const sortedProducts = filteredProducts.sort((a, b) => {
      if (a.availability === 'in-stock' && b.availability === 'out-of-stock')
        return -1;
      if (a.availability === 'out-of-stock' && b.availability === 'in-stock')
        return 1;
      return a.price - b.price;
    });

    setResults(sortedProducts);
  };
  
  // Initial search on component mount
  useEffect(() => {
    handleSearch();
  }, []);

  const handleApplyFilters = () => {
    handleSearch();
    setIsSheetOpen(false);
  }

  const Filters = ({ inSheet = false }) => (
    <div className="space-y-6">
      <div>
        <Label htmlFor="brand-select">Brand</Label>
        <Select value={brand} onValueChange={setBrand}>
          <SelectTrigger id="brand-select">
            <SelectValue placeholder="Select Brand" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Brands</SelectItem>
            {filterOptions.brands.map((b) => (
              <SelectItem key={b} value={b}>
                {b}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="type-select">Product Type</Label>
        <Select value={productType} onValueChange={setProductType}>
          <SelectTrigger id="type-select">
            <SelectValue placeholder="Select Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Types</SelectItem>
            {filterOptions.productTypes.map((pt) => (
              <SelectItem key={pt} value={pt}>
                {pt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="size-select">Size</Label>
        <Select value={size} onValueChange={setSize} disabled={!availableSizes.length}>
          <SelectTrigger id="size-select">
            <SelectValue placeholder="Select Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Sizes</SelectItem>
            {availableSizes.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {!inSheet && <Button onClick={handleSearch} className="w-full">Apply Filters</Button>}
    </div>
  );

  return (
    <>
      <section className="bg-card py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Find the best deals, instantly.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Search for any product and let our AI find you the lowest price
              across all major stores.
            </p>
            <form
              className="mt-8 flex w-full flex-col items-center gap-2 sm:flex-row"
              onSubmit={(e) => { e.preventDefault(); handleSearch(); }}
            >
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="e.g., Nike running shoes size 9"
                  className="w-full pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="relative w-full sm:w-auto">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Pincode"
                  className="w-full pl-10 sm:w-32"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full sm:w-auto">
                <Search className="mr-2 h-4 w-4 sm:hidden" />
                Search
              </Button>
            </form>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <aside className="hidden lg:block">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <SlidersHorizontal className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Filters />
              </CardContent>
            </Card>
          </aside>

          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {results.length} results for &ldquo;{searchQuery}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="lg:hidden">
                  <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm">
                        <SlidersHorizontal className="mr-2 h-4 w-4" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="flex flex-col">
                      <SheetHeader className="flex-row items-center justify-between">
                        <SheetTitle className="flex items-center gap-2 font-headline">
                          <SlidersHorizontal className="h-5 w-5" />
                          Filters
                        </SheetTitle>
                        <SheetClose>
                          <X className="h-5 w-5" />
                          <span className="sr-only">Close</span>
                        </SheetClose>
                      </SheetHeader>
                      <Separator className="my-4" />
                      <div className="flex-1">
                        <Filters inSheet={true} />
                      </div>
                      <SheetFooter>
                        <Button onClick={handleApplyFilters} className="w-full">Apply Filters</Button>
                      </SheetFooter>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((product) => (
                  <ProductCard key={`${product.id}-${product.store}`} product={product} pincode={pincode} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-24 text-center">
                  <Search className="h-16 w-16 text-muted-foreground" />
                  <h3 className="mt-4 font-headline text-xl font-semibold">No products found</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try adjusting your search or filters.
                  </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
