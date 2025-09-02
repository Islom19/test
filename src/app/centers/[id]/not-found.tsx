import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Markaz topilmadi</h2>
        <p className="text-gray-600 mb-8 max-w-md">Siz qidirayotgan markaz mavjud emas yoki o'chirilgan bo'lishi mumkin.</p>
        <Link href="/">
          <Button className="bg-amber-500 hover:bg-amber-600 text-white">Bosh sahifaga qaytish</Button>
        </Link>
      </div>
    </div>
  );
}
