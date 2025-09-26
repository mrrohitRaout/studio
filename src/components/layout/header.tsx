import { Tag } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Tag className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-foreground">
            PriceWise
          </span>
        </Link>
      </div>
    </header>
  );
}
