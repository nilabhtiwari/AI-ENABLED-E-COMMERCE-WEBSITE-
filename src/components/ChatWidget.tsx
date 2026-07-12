import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

// ─── Intent Engine ────────────────────────────────────────────────────────────

interface Intent {
  keywords: string[];
  responses: string[];
}

const intents: Intent[] = [
  // ── Greetings
  {
    keywords: ['hello','hi','hey','sup','hiya','howdy','good morning','good evening','good afternoon','greetings','yo','helo','hii','heey'],
    responses: [
      "Hi there! 👋 Welcome to DIRACT! I can help you find products, understand checkout, manage your cart, or answer anything about our platform. What do you need?",
      "Hey! Great to have you. Looking for something specific, or just browsing? I'm here to help!",
      "Hello! I'm your DIRACT assistant. Ask me about products, merchants, shipping, or anything else! 🛍️"
    ]
  },
  // ── What is DIRACT
  {
    keywords: ['what is diract','about diract','tell me about','what does diract do','what is this site','what is this app','what is this website','what is this platform','how does diract work','about this app'],
    responses: [
      "DIRACT is a local e-commerce platform connecting buyers with verified merchants. 🛒 You can browse products, buy online with secure Stripe checkout, sell as a merchant, find battery dealers, and book repair services via InstaQfix — all in one place!",
      "DIRACT is your one-stop local marketplace! Shop from trusted sellers, get repairs done via InstaQfix, find battery dealers, and more. Merchants can list and sell their products directly through the platform."
    ]
  },
  // ── Products / Shop
  {
    keywords: ['products','items','shop','store','catalog','catalogue','what do you sell','what can i buy','browse','find product','show me','look for','search for','available','stock','inventory','listing','listings'],
    responses: [
      "Head to the **Shop** page to browse all available products from our verified merchants! 🛍️ You can search by name or filter by category to find exactly what you need.",
      "We have a wide range of products from local merchants! Visit the **Shop** tab — use the search bar or category filters to quickly find what you're looking for.",
      "Our shop is packed with products across multiple categories. Click **Shop** in the navigation to start browsing. 🔍"
    ]
  },
  // ── Categories / specific items
  {
    keywords: ['electronics','phone','mobile','laptop','computer','tablet','gadget','camera','tv','television','audio','headphones','speaker','smartwatch','watch'],
    responses: [
      "Looking for electronics? Check out the **Shop** page and filter by Electronics category. 📱💻 Our merchants carry a great range of gadgets and devices.",
      "We have electronics from trusted local merchants! Head to the Shop and use the category filter to narrow down to Electronics and gadgets."
    ]
  },
  {
    keywords: ['clothes','clothing','fashion','shirt','shoes','pants','dress','jacket','outfit','accessories','bag','bags','purse'],
    responses: [
      "Fashion and clothing items are available in our Shop! 👗👟 Browse the Shop page and filter by the Fashion/Clothing category to explore what merchants have listed.",
      "Check out the Shop for clothing & accessories from local sellers. Filter by category to find exactly your style!"
    ]
  },
  {
    keywords: ['food','grocery','groceries','vegetables','fruit','snack','drink','beverage','organic','fresh'],
    responses: [
      "For food and groceries, visit the **Shop** and filter by the Food & Grocery category. Some merchants offer fresh and organic produce! 🥦🛒",
      "We have merchants listing food and grocery items. Head to the Shop and look for the Food category to see what's available near you."
    ]
  },
  // ── Cart
  {
    keywords: ['cart','basket','bag','add to cart','remove from cart','cart items','my cart','shopping cart','clear cart','empty cart','update cart','cart total','items in cart'],
    responses: [
      "To manage your cart, click the cart icon 🛒 in the top navigation. From there you can update quantities, remove items, or proceed to checkout.",
      "Your cart is in the top nav bar. You can add items from any product page by clicking **Add to Cart**, and adjust quantities directly in the cart page.",
      "Cart tip: orders over **$100 get free shipping** automatically! 🎉 Click the cart icon to review your items anytime."
    ]
  },
  // ── Checkout / Payment
  {
    keywords: ['checkout','pay','payment','buy now','purchase','place order','order','credit card','debit card','card','stripe','how to pay','payment method','pay online','billing','complete purchase'],
    responses: [
      "Checkout is powered by **Stripe** — one of the world's most trusted payment processors. 💳 Add items to your cart, click **Proceed to Checkout**, and you'll be taken to a secure Stripe payment page.",
      "We accept all major credit/debit cards through Stripe. Your payment info is encrypted and never stored on our servers. Just go to your cart and hit **Proceed to Checkout**.",
      "To complete a purchase: add items to cart → open cart → click **Proceed to Checkout** → enter card details on Stripe's secure page. That's it! ✅"
    ]
  },
  // ── Shipping / Delivery
  {
    keywords: ['shipping','delivery','deliver','how long','when will','arrive','arrival','tracking','track order','days','fast delivery','express','free shipping','shipping cost','shipping fee','shipping time'],
    responses: [
      "🚚 Orders over **$100 get free shipping** automatically. For orders below that, a $9.99 shipping fee applies. Delivery times depend on the merchant and your location.",
      "Shipping is calculated at checkout. Free shipping kicks in automatically for orders over $100! Track your order from your **Dashboard** after purchase.",
      "Delivery times vary by merchant. Standard shipping is $9.99, but orders over $100 ship free. Check your Dashboard for order tracking info."
    ]
  },
  // ── Account / Login / Register
  {
    keywords: ['login','log in','sign in','signin','register','sign up','signup','create account','account','profile','my account','forgot password','reset password','password','email','credentials','authentication'],
    responses: [
      "To sign in or create an account, click **Sign In** in the top-right navigation. 🔐 New users can register as a shopper or merchant — just pick your role during signup.",
      "Account access is via the **Sign In** button at the top of the page. Forgot your password? Use the **Forgot Password** link on the login page to reset via email.",
      "Creating an account is quick and free! Click **Sign Up**, enter your name, email & password, and choose whether you want to shop or sell on DIRACT."
    ]
  },
  // ── Merchant / Selling
  {
    keywords: ['merchant','seller','vendor','sell','selling','list product','add product','my products','manage products','merchant dashboard','shop owner','my store','my shop','business','start selling'],
    responses: [
      "Want to sell on DIRACT? Register as a **Merchant** during sign-up! You'll get access to the Merchant Dashboard where you can add products, set prices, manage inventory, and track your sales. 🏪",
      "Merchants get a full dashboard to manage their storefront. Sign up, choose **Merchant**, and you can start listing products immediately. It's completely free to join!",
      "The Merchant Dashboard lets you: add/edit/remove products, view your listings, and manage everything about your shop. Access it after logging in as a merchant."
    ]
  },
  // ── Wishlist
  {
    keywords: ['wishlist','wish list','favorite','favourites','save product','saved items','heart','like','saved for later','want list'],
    responses: [
      "Love something? Save it to your **Wishlist** ❤️ by clicking the heart icon on any product card. Access all your saved items from the Wishlist page in the navigation.",
      "The Wishlist feature lets you bookmark products to buy later. Just click the ❤️ heart on any product. Find your wishlist in the top navigation menu."
    ]
  },
  // ── Battery Dealers
  {
    keywords: ['battery','battery dealer','battery shop','battery store','find battery','car battery','ups battery','power'],
    responses: [
      "DIRACT has a dedicated **Battery Dealers** section! 🔋 Find verified local battery dealers for car batteries, UPS, and more. Look for **Battery Dealers** in the navigation menu.",
      "We have a curated list of local battery dealers on the platform. Head to the **Battery Dealers** page from the main navigation to find a dealer near you."
    ]
  },
  // ── InstaQfix / Repair
  {
    keywords: ['instaqfix','repair','fix','technician','mechanic','service','broken','damaged','maintenance','installation','handyman','plumber','electrician','ac repair','mobile repair'],
    responses: [
      "**InstaQfix** is DIRACT's on-demand repair service! 🔧 Book verified technicians for mobile repair, AC service, electrical work, plumbing, and more. Find InstaQfix in the navigation menu.",
      "Need something fixed? InstaQfix connects you with skilled local technicians. Go to **InstaQfix** in the menu and book a service — fast, verified, and reliable!"
    ]
  },
  // ── Refund / Returns
  {
    keywords: ['refund','return','cancel order','cancellation','money back','exchange','wrong item','damaged item','refund policy','return policy'],
    responses: [
      "For refunds or returns, contact the merchant through your order details in the **Dashboard**. Stripe facilitates secure payment reversals once the merchant approves. 💰",
      "Return & refund policies are set by individual merchants. Go to your **Dashboard**, find the order, and reach out to the seller. Stripe handles the payment reversal securely."
    ]
  },
  // ── Pricing / Discount
  {
    keywords: ['price','cost','how much','expensive','cheap','affordable','deal','discount','offer','promo','coupon','voucher','sale','best price','pricing'],
    responses: [
      "Product prices are set by individual merchants and shown clearly on every listing — no hidden fees! 💡 Check the Shop for current prices and deals.",
      "Prices vary by merchant and product. You'll see exact pricing on product pages, and your cart shows a live total including shipping. Keep an eye on the Shop for special offers!"
    ]
  },
  // ── Order history / Dashboard
  {
    keywords: ['my orders','order history','past orders','previous orders','my purchases','dashboard','order status','where is my order','order details'],
    responses: [
      "View all your orders and their status from your **Dashboard**! 📋 Log in, then navigate to Dashboard in the top-right menu. You'll see order history, status, and tracking info.",
      "Your order history lives in the **Dashboard**. After logging in, access it from the navigation. Each order shows status, items, total, and tracking."
    ]
  },
  // ── Help / Support
  {
    keywords: ['help','support','problem','issue','trouble','not working','error','bug','something wrong','assist','assistance','contact','question','confused','stuck'],
    responses: [
      "I'm here to help! 🤝 Tell me more specifically what's going wrong — is it login, checkout, a product issue, or something else? The more detail, the better I can assist.",
      "Sorry you're having trouble! Describe what's happening and I'll guide you through it. Common issues: login errors, cart problems, checkout failures, or merchant dashboard access.",
      "Let me help you sort that out! What feature or page is giving you trouble? I can walk you through most issues step by step."
    ]
  },
  // ── How to use / Getting started
  {
    keywords: ['how to','how do i','how can i','how does','guide','tutorial','steps','instructions','get started','start','begin','first time','new user','new here'],
    responses: [
      "Welcome! Here's how to get started on DIRACT: 1️⃣ **Browse** the Shop 2️⃣ **Add items** to your cart 3️⃣ **Sign in** to your account 4️⃣ **Checkout** securely via Stripe. Easy! 🎉",
      "New to DIRACT? Start by browsing the **Shop** page. When you find something you like, click **Add to Cart**. Create an account (it's free!) then proceed to checkout. Simple as that!",
      "Getting started is easy: Browse → Add to Cart → Sign In → Checkout. Merchants can register and start selling the same day. Need help with a specific step?"
    ]
  },
  // ── Thanks
  {
    keywords: ['thanks','thank you','thank','thx','ty','thankyou','appreciate','helpful','great','awesome','perfect','nice','excellent','good job','well done'],
    responses: [
      "Happy to help! 😊 Is there anything else you'd like to know?",
      "You're welcome! Let me know if you have any other questions. Happy shopping on DIRACT! 🛍️",
      "Glad that helped! Feel free to ask me anything else anytime."
    ]
  },
  // ── Bye
  {
    keywords: ['bye','goodbye','good bye','see you','see ya','later','take care','cya','talk later','have a good','good night','good day'],
    responses: [
      "Goodbye! Happy shopping on DIRACT! 👋",
      "See you later! Come back anytime you need help. Have a great day! ✨",
      "Bye! If you ever need help again, I'm always here. 😊"
    ]
  },
  // ── Negative feedback / frustration
  {
    keywords: ["doesn't work","not working","useless","stupid","bad","worst","terrible","hate","awful","trash","rubbish","broken","slow","waste"],
    responses: [
      "I'm sorry to hear that! 😔 Can you tell me specifically what's not working? I'll do my best to help you fix it or point you in the right direction.",
      "I apologize for the frustration! Please describe what's happening and I'll try my best to help. What feature or page is giving you trouble?"
    ]
  },
  // ── Contact / reach out
  {
    keywords: ['contact','reach','email','phone number','call','customer service','customer care','support team','human','agent','live chat','speak to'],
    responses: [
      "For direct support, you can reach out via the contact options available in the platform. In the meantime, I can help with most common questions — just ask! 📩",
      "I'm your first point of contact for quick help! For complex issues, please use the Contact/Support link in the platform footer. What can I help you with now?"
    ]
  },
];

// ─── Matching Logic ───────────────────────────────────────────────────────────

function normalise(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

const fallbacks = [
  "I'm not 100% sure about that specific question, but I can help with: **products, cart, checkout, shipping, accounts, merchants, wishlist, battery dealers, InstaQfix, refunds, and more**. What are you looking for?",
  "That's a bit outside my knowledge! Try asking me about **browsing products, placing an order, checkout, shipping, or your account** — I'm great at those. 😊",
  "Hmm, I didn't catch that! Could you rephrase? I can answer questions about **shopping, payments, delivery, selling on DIRACT, or platform features**.",
  "I want to help but I'm not sure about that one. Try asking: *'How do I checkout?'* or *'Where is my order?'* or *'How do I sell on DIRACT?'* — I'll have a solid answer! 👍",
];

let lastResponse = '';
let lastFallback = -1;

function getBotReply(input: string): string {
  const text = normalise(input);
  const words = text.split(' ');

  // Score each intent by how many keywords match
  let bestScore = 0;
  let bestIntent: Intent | null = null;

  for (const intent of intents) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (text.includes(kw)) score += kw.split(' ').length; // multi-word phrases score higher
    }
    // also check individual word overlap
    if (score === 0) {
      for (const kw of intent.keywords) {
        if (words.some(w => w === kw)) score += 1;
      }
    }
    if (score > bestScore) { bestScore = score; bestIntent = intent; }
  }

  if (bestIntent && bestScore > 0) {
    const pool = bestIntent.responses;
    let reply: string;
    let attempts = 0;
    do {
      reply = pool[Math.floor(Math.random() * pool.length)];
      attempts++;
    } while (reply === lastResponse && pool.length > 1 && attempts < 5);
    lastResponse = reply;
    return reply;
  }

  // Fallback — rotate
  let idx: number;
  do { idx = Math.floor(Math.random() * fallbacks.length); }
  while (idx === lastFallback && fallbacks.length > 1);
  lastFallback = idx;
  lastResponse = fallbacks[idx];
  return fallbacks[idx];
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'start', role: 'assistant', content: "Hi! 👋 I'm your DIRACT AI assistant. Ask me anything — products, checkout, shipping, merchants, repairs, or how the platform works. I'm here to help!" }
  ]);
  const [input, setInput] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim() || isBusy) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input.trim();
    setInput('');
    setIsBusy(true);

    setTimeout(() => {
      const reply = getBotReply(currentInput);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: reply }]);
      setIsBusy(false);
    }, 400 + Math.random() * 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white border text-left border-slate-200 rounded-3xl shadow-xl w-80 sm:w-96 flex flex-col h-[500px] overflow-hidden">
          <div className="bg-primary-600 text-white p-4 flex items-center justify-between shadow-sm z-10">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <div>
                <h3 className="font-bold text-sm">AI Assistant</h3>
                <p className="text-xs text-primary-200">Always online ✓</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-primary-700 p-1.5 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-4 bg-slate-50 overflow-y-auto space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                  ? 'bg-primary-600 text-white rounded-br-sm'
                  : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm shadow-sm'}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isBusy && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm shadow-sm p-3 flex gap-1 items-center">
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-slate-100">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder={isBusy ? 'Typing…' : 'Ask me anything…'}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !isBusy && handleSend()}
                disabled={isBusy}
                className="w-full bg-slate-50 border border-slate-200 rounded-full pl-4 pr-12 py-3 text-sm outline-none focus:ring-2 focus:ring-primary-500 transition-shadow disabled:opacity-60"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isBusy}
                className="absolute right-2 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 shadow-primary-500/30 flex items-center justify-center group"
        >
          <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
        </button>
      )}
    </div>
  );
}