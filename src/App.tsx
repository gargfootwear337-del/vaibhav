/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  CheckCircle2, 
  CreditCard, 
  Truck, 
  ChevronRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PRODUCTS } from './constants';
import { Product, CartItem, Category, USD_TO_INR } from './types';
import { cn } from '@/lib/utils';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('INR');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'payment' | 'success'>('cart');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Format currency
  const formatPrice = (priceInUSD: number) => {
    if (currency === 'INR') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(priceInUSD * USD_TO_INR);
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(priceInUSD);
  };

  // Cart logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Navigation / Header */}
      <header className="h-16 bg-primary text-white flex items-center justify-between px-6 border-b-3 border-accent sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="text-xl font-extrabold tracking-tighter">
            HOOP<span className="text-accent">ELITE</span>
          </div>
        </div>
        
        <div className="hidden md:block text-sm opacity-80 font-medium">
          Premium Sports & Gear Marketplace
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div className="hidden sm:flex items-center bg-white/10 rounded-md px-3 py-1.5 border border-white/20">
            <Search className="w-4 h-4 text-white/60 mr-2" />
            <input 
              type="text" 
              placeholder="Search gear..." 
              className="bg-transparent border-none text-xs focus:outline-none w-32 lg:w-48 text-white placeholder:text-white/40"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <button 
            onClick={() => setCurrency(currency === 'USD' ? 'INR' : 'USD')}
            className="font-bold text-xs hover:text-accent transition-colors"
          >
            {currency}
          </button>

          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <button className="font-bold flex items-center gap-2 hover:text-accent transition-colors">
                Cart <span className="bg-accent text-white text-[10px] px-2 py-0.5 rounded-full">({cartCount})</span>
              </button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-border">
              <SheetHeader className="p-6 border-b border-border">
                <SheetTitle className="font-bold">Your Selection</SheetTitle>
              </SheetHeader>
              {/* Cart content same as before but styled */}
              <div className="flex-1 overflow-hidden">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center text-text-muted">
                    <ShoppingBag className="w-12 h-12 mb-4 opacity-20" />
                    <p className="font-bold">Your bag is empty</p>
                  </div>
                ) : (
                  <ScrollArea className="h-full p-6">
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded bg-bg overflow-hidden flex-shrink-0">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div>
                              <p className="font-semibold">{item.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <button onClick={() => updateQuantity(item.id, -1)} className="p-0.5 hover:bg-bg rounded"><Minus className="w-3 h-3" /></button>
                                <span className="text-xs font-bold">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)} className="p-0.5 hover:bg-bg rounded"><Plus className="w-3 h-3" /></button>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                            <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 hover:underline mt-1">Remove</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-6 border-t border-border bg-bg">
                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Subtotal</span>
                      <span className="font-bold">{formatPrice(cartTotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Shipping</span>
                      <span className="text-success font-bold">FREE</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between text-base font-bold">
                      <span>Total</span>
                      <span>{formatPrice(cartTotal)}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-accent hover:bg-accent/90 h-12 font-bold"
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutStep('shipping');
                    }}
                  >
                    Secure Checkout
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        <AnimatePresence mode="wait">
          {checkoutStep === 'cart' ? (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex"
            >
              {/* Sidebar Navigation */}
              <nav className="w-52 bg-surface border-r border-border py-6 hidden lg:block">
                <div className="space-y-1">
                  {['All', 'Balls', 'Shoes', 'Jerseys', 'Accessories'].map((cat) => (
                    <div
                      key={cat}
                      onClick={() => setActiveCategory(cat as any)}
                      className={cn(
                        "px-6 py-3 text-sm font-medium cursor-pointer transition-all flex items-center justify-between",
                        activeCategory === cat 
                          ? "text-primary bg-bg border-r-3 border-accent" 
                          : "text-text-muted hover:text-primary hover:bg-bg/50"
                      )}
                    >
                      {cat === 'All' ? 'All Collections' : cat}
                      {cat === 'Balls' && <Badge className="bg-accent text-[9px] h-4 px-1.5">New</Badge>}
                    </div>
                  ))}
                </div>
              </nav>

              {/* Products Area */}
              <div className="flex-1 overflow-y-auto bg-bg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-bold uppercase tracking-wide">Featured Gear</h2>
                  <span className="text-xs text-text-muted font-medium">Rate: 1 USD = {USD_TO_INR} INR</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="bg-surface border-border rounded-lg p-3 shadow-none flex flex-col gap-3 group">
                      <div className="h-40 bg-bg rounded overflow-hidden relative">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-primary/80 text-[10px] border-none">{product.category}</Badge>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-sm mb-1">{product.name}</h3>
                        <p className="text-xs text-text-muted line-clamp-1 mb-3">{product.description}</p>
                        <div className="flex justify-between items-center">
                          <div className="flex flex-col">
                            <span className="text-accent font-bold text-sm">{formatPrice(product.price)}</span>
                            {currency === 'INR' && (
                              <span className="text-[10px] text-text-muted">(${product.price})</span>
                            )}
                          </div>
                          <button 
                            onClick={() => addToCart(product)}
                            className="bg-primary text-white text-[11px] font-bold px-4 py-1.5 rounded hover:bg-accent transition-colors"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Checkout Panel (Right Side) */}
              <aside className="w-80 bg-surface border-l border-border p-6 hidden xl:flex flex-col">
                <div className="font-bold text-sm mb-4 pb-2 border-b border-border">YOUR SELECTION</div>
                <div className="text-[10px] bg-bg py-2 px-3 rounded-full text-text-muted text-center mb-6">
                  Currency automatically converted to {currency === 'INR' ? '₹ (INR)' : '$ (USD)'}
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto mb-6">
                  {cart.length === 0 ? (
                    <p className="text-xs text-text-muted text-center py-10">No items selected</p>
                  ) : (
                    cart.map(item => (
                      <div key={item.id} className="flex justify-between text-xs">
                        <span className="font-medium truncate mr-2">{item.name}</span>
                        <span className="font-bold whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-auto bg-bg p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Subtotal</span>
                    <span className="font-medium">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Tax (GST 12%)</span>
                    <span className="font-medium">{formatPrice(cartTotal * 0.12)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Shipping</span>
                    <span className="text-success font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-border mt-2">
                    <span>Order Total</span>
                    <span>{formatPrice(cartTotal * 1.12)}</span>
                  </div>
                </div>

                <button 
                  disabled={cart.length === 0}
                  onClick={() => setCheckoutStep('shipping')}
                  className="w-full bg-accent text-white py-3.5 rounded-md font-bold text-sm mt-4 hover:bg-accent/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Secure Checkout
                </button>

                <div className="mt-4 text-[10px] text-text-muted text-center leading-relaxed">
                  Payment methods: Credit Card, UPI, NetBanking<br/>
                  Standard delivery in 3-5 business days.
                </div>
              </aside>
            </motion.div>
          ) : (
            /* Focused Checkout Steps - Styled with Professional Polish */
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex-1 bg-bg p-6 overflow-y-auto"
            >
              <div className="max-w-4xl mx-auto">
                {checkoutStep === 'shipping' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-surface p-8 rounded-lg border border-border">
                        <h2 className="text-xl font-bold mb-6 uppercase tracking-tight">Shipping Details</h2>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-bold uppercase text-text-muted">First Name</Label>
                            <Input className="bg-bg border-border" placeholder="Michael" />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-bold uppercase text-text-muted">Last Name</Label>
                            <Input className="bg-bg border-border" placeholder="Jordan" />
                          </div>
                        </div>
                        <div className="space-y-1.5 mb-4">
                          <Label className="text-xs font-bold uppercase text-text-muted">Email Address</Label>
                          <Input className="bg-bg border-border" type="email" placeholder="mj23@hoopelite.com" />
                        </div>
                        <div className="space-y-1.5 mb-4">
                          <Label className="text-xs font-bold uppercase text-text-muted">Street Address</Label>
                          <Input className="bg-bg border-border" placeholder="123 Courtside Ave" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-bold uppercase text-text-muted">City</Label>
                            <Input className="bg-bg border-border" placeholder="Chicago" />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-bold uppercase text-text-muted">ZIP Code</Label>
                            <Input className="bg-bg border-border" placeholder="60601" />
                          </div>
                        </div>
                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 h-12 font-bold mt-8"
                          onClick={() => setCheckoutStep('payment')}
                        >
                          Continue to Payment
                        </Button>
                        <button onClick={() => setCheckoutStep('cart')} className="w-full text-xs text-text-muted font-bold mt-4 hover:text-primary">Back to Shop</button>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="bg-surface p-6 rounded-lg border border-border">
                        <h3 className="font-bold text-sm mb-4 uppercase">Order Summary</h3>
                        <div className="space-y-3 mb-4">
                          {cart.map(item => (
                            <div key={item.id} className="flex justify-between text-xs">
                              <span className="text-text-muted">{item.name} x {item.quantity}</span>
                              <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                            </div>
                          ))}
                        </div>
                        <Separator className="my-4" />
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-text-muted">Subtotal</span>
                            <span className="font-bold">{formatPrice(cartTotal)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-text-muted">Tax</span>
                            <span className="font-bold">{formatPrice(cartTotal * 0.12)}</span>
                          </div>
                          <div className="flex justify-between text-sm font-bold pt-2 border-t border-border mt-2">
                            <span>Total</span>
                            <span className="text-accent">{formatPrice(cartTotal * 1.12)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {checkoutStep === 'payment' && (
                  <div className="max-w-md mx-auto bg-surface p-8 rounded-lg border border-border">
                    <h2 className="text-xl font-bold mb-6 uppercase tracking-tight">Payment Method</h2>
                    <div className="space-y-4">
                      <div className="p-4 border-2 border-accent bg-accent/5 rounded-lg flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-accent" />
                        <span className="font-bold text-sm">Credit / Debit Card</span>
                      </div>
                      <div className="space-y-4 mt-6">
                        <div className="space-y-1.5">
                          <Label className="text-xs font-bold uppercase text-text-muted">Card Number</Label>
                          <Input className="bg-bg border-border" placeholder="0000 0000 0000 0000" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-bold uppercase text-text-muted">Expiry Date</Label>
                            <Input className="bg-bg border-border" placeholder="MM/YY" />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-bold uppercase text-text-muted">CVV</Label>
                            <Input className="bg-bg border-border" placeholder="123" />
                          </div>
                        </div>
                      </div>
                      <Button 
                        className="w-full bg-accent hover:bg-accent/90 h-14 font-bold mt-8 text-lg"
                        onClick={() => setCheckoutStep('success')}
                      >
                        Pay {formatPrice(cartTotal * 1.12)}
                      </Button>
                      <button onClick={() => setCheckoutStep('shipping')} className="w-full text-xs text-text-muted font-bold mt-4 hover:text-primary">Back to Shipping</button>
                    </div>
                  </div>
                )}

                {checkoutStep === 'success' && (
                  <div className="max-w-md mx-auto bg-surface p-12 rounded-lg border border-border text-center">
                    <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-success" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2 uppercase">Order Confirmed</h2>
                    <p className="text-sm text-text-muted mb-8">Your premium gear is being prepped for dispatch. Order #HE-992384</p>
                    <div className="bg-bg p-6 rounded-lg text-left mb-8">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-text-muted">Total Paid</span>
                        <span className="font-bold">{formatPrice(cartTotal * 1.12)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-muted">Delivery</span>
                        <span className="font-bold">3-5 Business Days</span>
                      </div>
                    </div>
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 h-12 font-bold"
                      onClick={() => {
                        setCart([]);
                        setCheckoutStep('cart');
                      }}
                    >
                      Return to Shop
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer - Simplified for Professional Polish */}
      <footer className="bg-primary text-white/60 py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-medium uppercase tracking-widest">
          <div className="flex items-center gap-2 text-white">
            <span className="font-extrabold">HOOP<span className="text-accent">ELITE</span></span>
            <span className="opacity-40">|</span>
            <span>PRO SHOP</span>
          </div>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Shipping</span>
            <span className="hover:text-white cursor-pointer transition-colors">Returns</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
          <div>© 2026 HOOPELITE GLOBAL</div>
        </div>
      </footer>
    </div>
  );
}
