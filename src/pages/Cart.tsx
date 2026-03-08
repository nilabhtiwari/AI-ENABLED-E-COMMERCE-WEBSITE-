import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Cart() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
            <Button asChild size="lg">
                <Link to="/shop">Start Shopping</Link>
            </Button>
        </div>
    );
}