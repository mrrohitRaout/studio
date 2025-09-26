import Image from 'next/image';
import type { Product } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, ExternalLink, Star, Truck, XCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  pincode: string;
}

export function ProductCard({ product, pincode }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="relative p-0">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={400}
          data-ai-hint={product.imageHint}
          className="aspect-square w-full object-cover"
        />
        {discount > 0 && (
          <Badge
            variant="destructive"
            className="absolute right-2 top-2 bg-primary text-primary-foreground"
          >
            {discount}% OFF
          </Badge>
        )}
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="mb-2 flex items-start justify-between">
          <CardTitle className="font-headline text-lg leading-tight">
            {product.name}
          </CardTitle>
          <div className="ml-2 flex flex-shrink-0 items-center gap-1">
            <Star className="h-4 w-4 text-primary" fill="hsl(var(--primary))" />
            <span className="font-semibold">{product.rating}</span>
          </div>
        </div>
        <CardDescription className="text-sm">{product.brand}</CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 p-4 pt-0">
        <div className="w-full">
          <div className="flex items-baseline gap-2">
            <p className="font-headline text-2xl font-bold">
              ₹{product.price.toLocaleString()}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </p>
            )}
          </div>
          <p className="text-xs font-semibold text-muted-foreground">
            on {product.store}
          </p>
        </div>
        <div className="w-full space-y-2 text-xs text-muted-foreground">
          {product.availability === 'in-stock' ? (
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Available in {pincode}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-destructive" />
              <span>Unavailable in {pincode}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4" />
            <span>{product.deliveryTime} delivery</span>
          </div>
        </div>
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          Buy Now <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
