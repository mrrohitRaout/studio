import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  isBest: boolean;
}

const platformStyles: Record<string, string> = {
  amazon: 'bg-[#ff9900]',
  flipkart: 'bg-[#047bd6]',
  myntra: 'bg-[#ff3e6c]',
  meesho: 'bg-[#9c1ab0]',
  ajio: 'bg-[#000000]',
  zepto: 'bg-[#7c3aed]',
  tatacliq: 'bg-[#e21e2f]',
};

export function ProductCard({ product, isBest }: ProductCardProps) {

  const platformClass = platformStyles[product.store.toLowerCase()] ?? 'bg-gray-500';

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-card-foreground transition-all duration-300 hover:translate-y-[-5px] hover:shadow-2xl hover:border-primary">
      {isBest && (
        <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-green-400 to-green-600 px-3 py-1 text-xs font-bold text-white">
          Best Price!
        </div>
      )}
      <div className="mb-4 flex items-center gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold text-white", platformClass)}>
          {product.store.substring(0, 3).toUpperCase()}
        </div>
        <div className="font-semibold">{product.storeName}</div>
      </div>
      <p className="mb-2 h-14 text-lg font-semibold leading-tight">{product.name}</p>
      <p className="mb-2 text-2xl font-bold text-primary">
        ₹{product.price.toLocaleString()}
      </p>
      <div className="mb-4 space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
            <i className="fas fa-check-circle text-green-500 w-4 text-center"></i> 
            <span>{product.availability}</span>
        </div>
        <div className="flex items-center gap-2">
            <i className="fas fa-truck w-4 text-center"></i> 
            <span>{product.deliveryTime}</span>
        </div>
        <div className="flex items-center gap-2">
            <i className="fas fa-star text-yellow-500 w-4 text-center"></i>
            <span>{product.rating}</span>
        </div>
      </div>

      <Button
        onClick={() => window.open(product.url, '_blank')}
        className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold text-base hover:scale-105 transition-transform"
      >
        <i className="fas fa-shopping-cart mr-2"></i>
        Buy on {product.storeName}
      </Button>
    </div>
  );
}
