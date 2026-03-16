import { useState, useEffect } from 'react';
import { Star, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';

interface Review {
    id: string;
    rating: number;
    comment: string;
    created_at: string;
    profiles?: { full_name: string; avatar_url?: string };
}

export function ProductReviews({ productId }: { productId: string }) {
    const { user } = useAuthStore();
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [hover, setHover] = useState(0);

    const fetchReviews = async () => {
        const { data } = await supabase
            .from('reviews')
            .select('*, profiles(full_name, avatar_url)')
            .eq('product_id', productId)
            .order('created_at', { ascending: false });
        if (data) setReviews(data as Review[]);
        setLoading(false);
    };

    useEffect(() => { fetchReviews(); }, [productId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setSubmitting(true);
        await supabase.from('reviews').upsert({
            user_id: user.id, product_id: productId, rating, comment
        }, { onConflict: 'user_id,product_id' });
        setComment('');
        setRating(5);
        await fetchReviews();
        setSubmitting(false);
    };

    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold font-display mb-6">Customer Reviews</h2>

            {/* Submit Review */}
            {user ? (
                <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-2xl p-6 mb-8 shadow-sm">
                    <p className="font-medium text-sm text-slate-700 mb-3">Rate this product</p>
                    <div className="flex gap-1 mb-4">
                        {[1,2,3,4,5].map(s => (
                            <button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}>
                                <Star className={`w-6 h-6 transition-colors ${s <= (hover || rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-3">
                        <input type="text" value={comment} onChange={e => setComment(e.target.value)} placeholder="Write your review..."
                            className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                        <Button type="submit" disabled={submitting} className="flex gap-2">
                            <Send className="w-4 h-4" /> {submitting ? '...' : 'Submit'}
                        </Button>
                    </div>
                </form>
            ) : (
                <p className="text-sm text-slate-400 mb-6">
                    <a href="/auth" className="text-primary-600 hover:underline">Sign in</a> to leave a review.
                </p>
            )}

            {/* Reviews List */}
            {loading ? (
                <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-20 bg-slate-100 rounded-2xl animate-pulse" />)}</div>
            ) : reviews.length === 0 ? (
                <p className="text-slate-400 text-center py-8">No reviews yet. Be the first!</p>
            ) : (
                <div className="space-y-4">
                    {reviews.map(review => (
                        <div key={review.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 text-sm font-bold">
                                        {(review.profiles?.full_name?.[0] || 'U').toUpperCase()}
                                    </div>
                                    <span className="font-medium text-sm text-slate-700">{review.profiles?.full_name || 'User'}</span>
                                </div>
                                <span className="text-xs text-slate-400">{new Date(review.created_at).toLocaleDateString()}</span>
                            </div>
                            <div className="flex gap-0.5 mb-2">
                                {[1,2,3,4,5].map(s => (
                                    <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                                ))}
                            </div>
                            {review.comment && <p className="text-sm text-slate-600">{review.comment}</p>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
