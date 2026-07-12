// import { ArrowRight, Star, ShieldCheck, Zap } from "lucide-react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/Button";

// const categories = [
//     { name: 'Electronics', image : 'https://th.bing.com/th/id/OIP.ns9-zREZ0l_M133dDT6CkAHaE6?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' , link: '/shop?category=electronics' },
//     { name: 'Automotive', image:'https://th.bing.com/th/id/OIP.VcdBlPYONZAx_BZZ2lhVxgHaD4?w=313&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', link: '/shop?category=automotive' },
//     { name: 'Home Appliances', image: 'https://th.bing.com/th/id/OIP.AeTJkYUGGGZW3R_ipFPa9wHaDZ?w=338&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', link: '/shop?category=appliances' },
//     { name: 'Clothing', image: 'https://th.bing.com/th/id/OIP.V5xi_aWq1sflGIWn-mCRAQHaEJ?w=328&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', link: '/shop?category=clothing' },
// ];

// export default function Home() {
//     return (
//         <div className="flex flex-col min-h-screen">
//             <section className="relative px-4 sm:px-6 lg:px-8 py-24 overflow-hidden bg-slate-50 dark:bg-slate-900 border-b border-border">
//                 <div className="absolute inset-0 z-0">
//                     <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob" />
//                     <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000" />
//                 </div>
//                 <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
//                     <span className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium text-primary-600 bg-primary-50 dark:bg-primary-500/10 rounded-full mb-8 border border-primary-100 dark:border-primary-500/20 shadow-sm">
//                         <Zap className="w-4 h-4" /> AI-Powered Commerce
//                     </span>
//                     <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-foreground mb-6">
//                         Everything you need,<br />
//                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">delivered direct.</span>
//                     </h1>
//                     <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed">
//                         Shop from verified local vendors or top global brands. Guaranteed availability, instant quality fixes, and a secure 7-day return policy.
//                     </p>
//                     <div className="flex flex-col sm:flex-row gap-4">
//                         <Button size="lg" asChild className="rounded-full shadow-lg shadow-primary-500/20">
//                             <Link to="/shop">
//                                 Shop Now <ArrowRight className="ml-2 w-5 h-5" />
//                             </Link>
//                         </Button>
//                         <Button size="lg" variant="outline" asChild className="rounded-full bg-white dark:bg-slate-800">
//                             <Link to="/merchant">Sell with Diract</Link>
//                         </Button>
//                     </div>
//                 </div>
//             </section>
//             <section className="py-16 bg-background">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <h2 className="text-2xl font-bold font-display mb-8">Shop by Category</h2>
//                     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
//                         {categories.map((cat) => (
//                             <Link
//                                 key={cat.name}
//                                 to={cat.link}
//                                 className="group p-6 rounded-2xl bg-card border border-border hover:border-primary-500 hover:shadow-md transition-all flex flex-col items-center text-center"
//                             >
//                                 <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.image}</div>
//                                 <h3 className="font-semibold text-foreground group-hover:text-primary-600">{cat.name}</h3>
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//             <section className="py-16 bg-slate-50 dark:bg-slate-900 border-y border-border">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-border">
//                     <div className="flex flex-col items-center pt-8 md:pt-0">
//                         <ShieldCheck className="w-10 h-10 text-emerald-500 mb-4" />
//                         <h4 className="font-bold mb-2">7-Day Returns</h4>
//                         <p className="text-sm text-slate-500">No questions asked return or replacement policy on all items.</p>
//                     </div>
//                     <div className="flex flex-col items-center pt-8 md:pt-0">
//                         <Star className="w-10 h-10 text-yellow-500 mb-4" />
//                         <h4 className="font-bold mb-2">Verified Local Vendors</h4>
//                         <p className="text-sm text-slate-500">Support your community by shopping from trusted local merchants.</p>
//                     </div>
//                     <div className="flex flex-col items-center pt-8 md:pt-0">
//                         <Zap className="w-10 h-10 text-primary-500 mb-4" />
//                         <h4 className="font-bold mb-2">Insta Qfix Support</h4>
//                         <p className="text-sm text-slate-500">Need a mechanic or electrician? Find trusted pros nearby instantly.</p>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// }

import { ArrowRight, Star, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

const categories = [
    {
        name: 'Electronics',
        image: 'https://th.bing.com/th/id/OIP.ns9-zREZ0l_M133dDT6CkAHaE6?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        link: '/shop?category=electronics'
    },
    {
        name: 'Automotive',
        image: 'https://th.bing.com/th/id/OIP.VcdBlPYONZAx_BZZ2lhVxgHaD4?w=313&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        link: '/shop?category=automotive'
    },
    {
        name: 'Home Appliances',
        image: 'https://th.bing.com/th/id/OIP.AeTJkYUGGGZW3R_ipFPa9wHaDZ?w=338&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        link: '/shop?category=appliances'
    },
    {
        name: 'Clothing',
        image: 'https://th.bing.com/th/id/OIP.V5xi_aWq1sflGIWn-mCRAQHaEJ?w=328&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        link: '/shop?category=clothing'
    },
];

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="relative px-4 sm:px-6 lg:px-8 py-24 overflow-hidden bg-cyan-80 dark:bg-cyan-200 border-b border-border">

                <div className="absolute inset-0 z-0">
                    <div className="absolute -top-40 -right-40 w-66 h-70 bg-primary-20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob" />

                    <div className="absolute -bottom-40 -left-40 w-66 h-70 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium text-primary-600 bg-green-200 dark:bg-primary-500/10 rounded-full mb-8 border border-primary-500 dark:border-primary-400 shadow-sm">
                        <Zap className="w-4 h-4" />
                        AI-Powered Commerce
                    </span>

                    <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-foreground mb-7">
                        Everything you need,
                        <br />

                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-500">
                            delivered direct.
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed">
                        Shop from verified local vendors or top global brands.
                        Guaranteed availability, instant quality fixes,
                        and a secure 7-day return policy.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">

                        <Button
                            size="lg"
                            asChild
                            className="rounded-full shadow-lg shadow-primary-500/20"
                        >
                            <Link to="/shop">
                                Shop Now
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"
                            asChild
                            className="rounded-full bg-white dark:bg-slate-300"
                        >
                            <Link to="/merchant">
                                Sell with Diract
                            </Link>
                        </Button>

                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 bg-background">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <h2 className="text-2xl font-bold font-display mb-8">
                        Shop by Category
                    </h2>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">

                        {categories.map((cat) => (

                            <Link
                                key={cat.name}
                                to={cat.link}
                                className="group p-1 rounded-2xl bg-card border border-border hover:border-primary-500 hover:shadow-md transition-all flex flex-col items-center text-center"
                            >

                                <div className="mb-4 overflow-hidden rounded-xl">
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-95 h-55 object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>

                                <h3 className="font-semibold text-foreground group-hover:text-primary-600">
                                    {cat.name}
                                </h3>

                            </Link>

                        ))}

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-purple-200 dark:bg-red-900 border-y border-border">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-border">

                    <div className="flex flex-col items-center pt-8 md:pt-0">
                        <ShieldCheck className="w-10 h-10 text-emerald-500 mb-4" />

                        <h4 className="font-bold mb-2">
                            7-Day Returns
                        </h4>

                        <p className="text-sm text-slate-500">
                            No questions asked return or replacement policy on all items.
                        </p>
                    </div>

                    <div className="flex flex-col items-center pt-8 md:pt-0">
                        <Star className="w-10 h-10 text-yellow-500 mb-4" />

                        <h4 className="font-bold mb-2">
                            Verified Local Vendors
                        </h4>

                        <p className="text-sm text-slate-500">
                            Support your community by shopping from trusted local merchants.
                        </p>
                    </div>

                    <div className="flex flex-col items-center pt-8 md:pt-0">
                        <Zap className="w-30 h-10 text-primary-500 mb-4" />

                        <h4 className="font-bold mb-2">
                            Insta Qfix Support
                        </h4>

                        <p className="text-sm text-slate-500">
                            Need a mechanic or electrician?
                            Find trusted pros nearby instantly.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
}
