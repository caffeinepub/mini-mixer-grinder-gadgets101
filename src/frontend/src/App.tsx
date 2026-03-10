import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Coffee,
  CreditCard,
  Droplets,
  Globe,
  Home,
  MousePointerClick,
  Package,
  Shield,
  ShoppingCart,
  Star,
  Truck,
  Wind,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const STORE_URL = "https://www.gadgets101.in";

const GALLERY_IMAGES = [
  {
    id: "main",
    src: "/assets/uploads/All_Product_3-3.jpg",
    alt: "Mini Grinder with Spices",
  },
  {
    id: "lifestyle",
    src: "/assets/uploads/All_Product_2-2.jpg",
    alt: "Hands Using Mini Grinder",
  },
  {
    id: "variants",
    src: "/assets/uploads/All_Product_5-4.jpg",
    alt: "Grinder Color Variants",
  },
  {
    id: "black",
    src: "/assets/uploads/All_Product_1-9.jpg",
    alt: "Black Grinder with Coffee Beans",
  },
  {
    id: "white",
    src: "/assets/uploads/All_Product_6-6.jpg",
    alt: "White Grinder with Coffee Beans",
  },
];

const FEATURES = [
  { id: "motor", icon: <Zap size={22} />, label: "Powerful Motor" },
  { id: "portable", icon: <Package size={22} />, label: "Portable & Compact" },
  { id: "clean", icon: <Droplets size={22} />, label: "Easy to Clean" },
  { id: "home", icon: <Home size={22} />, label: "Home & Office Use" },
  {
    id: "onetouch",
    icon: <MousePointerClick size={22} />,
    label: "One-Touch Operation",
  },
];

const SPECS = [
  { label: "Motor Power", value: "150W" },
  { label: "Capacity", value: "50g" },
  { label: "Material", value: "Stainless Steel + ABS Plastic" },
  { label: "Voltage", value: "220V / 50Hz" },
  { label: "Speed", value: "20,000 RPM" },
  { label: "Weight", value: "350g" },
  { label: "Color", value: "Black / Silver" },
];

const HOW_IT_WORKS = [
  {
    id: "fill",
    step: "01",
    icon: <Coffee size={32} />,
    title: "Fill the Cup",
    desc: "Add your coffee beans, spices, or dry herbs into the stainless steel grinding cup.",
  },
  {
    id: "press",
    step: "02",
    icon: <MousePointerClick size={32} />,
    title: "Press & Hold",
    desc: "Press and hold the one-touch button. The powerful 150W motor does all the work.",
  },
  {
    id: "grind",
    step: "03",
    icon: <Wind size={32} />,
    title: "Perfectly Ground!",
    desc: "Release to get fine, consistent powder ready for brewing or cooking in seconds.",
  },
];

const REVIEWS = [
  {
    id: "priya",
    name: "Priya S.",
    location: "Mumbai",
    rating: 5,
    text: "Amazing product! Makes perfect coffee powder in seconds. Very compact and fits easily in my kitchen shelf. Delivery was super fast too!",
    date: "Feb 2026",
    verified: true,
  },
  {
    id: "rahul",
    name: "Rahul M.",
    location: "Bangalore",
    rating: 5,
    text: "Great value for money. Works well for spices too — ground whole cumin and cardamom in under 30 seconds. Highly recommended for everyday use!",
    date: "Jan 2026",
    verified: true,
  },
  {
    id: "anjali",
    name: "Anjali K.",
    location: "Delhi",
    rating: 5,
    text: "Love how portable this is. Use it daily in my office to make fresh coffee. The grinding is smooth and cleanup takes just 10 seconds. 5 stars!",
    date: "Jan 2026",
    verified: true,
  },
];

const FAQS = [
  {
    id: "spices",
    q: "Can it grind spices?",
    a: "Yes! The Mini Grinder is perfect for grinding a wide variety of spices including cumin, cardamom, black pepper, coriander, and more. The stainless steel blades handle hard and soft spices with ease.",
  },
  {
    id: "clean",
    q: "How do I clean it?",
    a: "Cleaning is very simple. Detach the grinding cup from the motor base. Add a few drops of dish soap and warm water, run for 5 seconds, then rinse and dry. Never submerge the motor unit in water.",
  },
  {
    id: "warranty",
    q: "What is the warranty?",
    a: "The product comes with a 6-month manufacturer warranty against manufacturing defects. For warranty claims or support, please contact us via www.gadgets101.in.",
  },
  {
    id: "cod",
    q: "Is COD (Cash on Delivery) available?",
    a: "Yes! Cash on Delivery (COD) is available across most PIN codes in India. You can also pay online via UPI, debit/credit card, or net banking on our website.",
  },
];

const FEATURE_BULLETS = [
  "Powerful stainless steel blades for ultra-fine grinding",
  "Compact & lightweight — fits anywhere, weighs just 350g",
  "Perfect for coffee beans, spices, dry herbs",
  "Simple one-button operation — no complicated settings",
  "Easy-to-remove grinding cup for effortless cleaning",
  "Safe overheat protection for worry-free use",
  "Works on standard 220V power supply across India",
];

function StarRating({ rating, count }: { rating: number; count?: number }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {stars.map((star) => (
          <Star
            key={star}
            size={16}
            className={
              star <= Math.floor(rating)
                ? "star-gold fill-current"
                : star - 0.5 <= rating
                  ? "star-gold fill-current opacity-60"
                  : "text-gray-300 fill-current"
            }
          />
        ))}
      </div>
      <span className="font-display font-bold text-sm text-brand-orange">
        {rating}
      </span>
      {count && (
        <span className="text-sm text-muted-foreground">
          ({count.toLocaleString("en-IN")} reviews)
        </span>
      )}
    </div>
  );
}

export default function App() {
  const [activeImage, setActiveImage] = useState(0);

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <div className="min-h-screen bg-background font-body">
      {/* ============================
          1. STICKY TOP BAR
      ============================ */}
      <div className="sticky-bar text-white py-2 px-4 text-center text-sm font-medium z-50 relative">
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5">
            <Truck size={14} className="text-brand-amber" />
            Free Shipping on Orders Above ₹499
          </span>
          <span className="hidden sm:inline text-white/40">|</span>
          <span className="flex items-center gap-1.5">
            <CreditCard size={14} className="text-brand-amber" />
            COD Available
          </span>
          <span className="hidden sm:inline text-white/40">|</span>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-brand-amber hover:text-amber-300 transition-colors"
          >
            <Globe size={14} />
            Visit gadgets101.in
            <ChevronRight size={12} />
          </a>
        </div>
      </div>

      {/* ============================
          HEADER / NAV
      ============================ */}
      <header className="border-b border-border bg-white/95 backdrop-blur-sm sticky top-8 z-40 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-orange to-brand-orange-dark flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-black text-xl tracking-tight text-foreground">
              Gadgets<span className="text-brand-orange">101</span>
            </span>
          </a>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-orange text-sm px-5 py-2 rounded-full hidden sm:flex items-center gap-2"
          >
            <ShoppingCart size={14} />
            Shop Now
          </a>
        </div>
      </header>

      {/* ============================
          2. HERO SECTION
      ============================ */}
      <section className="relative overflow-hidden pt-8 pb-12 md:pt-14 md:pb-20">
        <div className="hero-glow absolute inset-0 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Product Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-50 to-orange-50 border border-border shadow-card aspect-square">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={GALLERY_IMAGES[activeImage].id}
                    src={GALLERY_IMAGES[activeImage].src}
                    alt={GALLERY_IMAGES[activeImage].alt}
                    className="w-full h-full object-contain p-4"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 shimmer-badge text-white text-xs font-black px-3 py-1.5 rounded-full">
                  46% OFF
                </div>
              </div>

              {/* 3. THUMBNAILS — 4 images */}
              <div className="flex gap-3 mt-4">
                {GALLERY_IMAGES.slice(1).map((img, i) => (
                  <button
                    type="button"
                    key={img.id}
                    data-ocid={`gallery.item.${(i + 1) as 1 | 2 | 3 | 4}`}
                    onClick={() => setActiveImage(i + 1)}
                    className={`flex-1 aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 bg-slate-50 ${
                      activeImage === i + 1
                        ? "thumbnail-active"
                        : "border-border hover:border-brand-orange/50"
                    }`}
                    aria-label={img.alt}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              className="flex flex-col gap-5"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              <div>
                <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20 mb-3 text-xs font-semibold">
                  ✨ Best Seller — Coffee &amp; Spice Grinder
                </Badge>
                <h1 className="font-display font-black text-3xl md:text-4xl leading-tight text-foreground mb-2">
                  Mini Mixer Small Blender{" "}
                  <span className="text-brand-orange">
                    Powerful Mini Grinder
                  </span>
                </h1>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Electric Coffee Bean Grinder Machine — Portable for Home &amp;
                  Office
                </p>
              </div>

              <StarRating rating={4.7} count={1243} />

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="font-display font-black text-4xl md:text-5xl text-brand-orange">
                  ₹699
                </span>
                <div className="flex flex-col">
                  <span className="text-muted-foreground line-through text-xl font-medium">
                    ₹1,299
                  </span>
                  <span className="text-xs font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">
                    Save ₹600
                  </span>
                </div>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Shield size={14} className="text-green-500" />
                  Secure Checkout
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Truck size={14} className="text-brand-orange" />
                  Free Shipping above ₹499
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <CreditCard size={14} className="text-blue-500" />
                  COD Available
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.primary_button"
                  className="btn-orange pulse-btn flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-base font-black text-white"
                >
                  <ShoppingCart size={20} />
                  Buy Now on Gadgets101
                </a>
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.secondary_button"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-base font-bold border-2 border-brand-orange text-brand-orange hover:bg-brand-orange/5 transition-colors"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </a>
              </div>

              <p className="text-xs text-muted-foreground">
                🔒 100% Secure · 🚚 Fast Delivery · ↩️ Easy Returns
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================
          4. KEY FEATURES BAR
      ============================ */}
      <section
        data-ocid="features.section"
        className="py-6 border-y border-border bg-gradient-to-r from-orange-50/50 via-amber-50/30 to-orange-50/50"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.id}
                className="feature-card rounded-xl px-4 py-3 flex flex-col items-center gap-2 text-center"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="text-brand-orange">{feat.icon}</span>
                <span className="text-xs font-bold text-foreground leading-tight">
                  {feat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================
          5. PRODUCT DESCRIPTION
      ============================ */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-3xl md:text-4xl mb-4 text-foreground">
              Why You&apos;ll <span className="text-brand-orange">Love It</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              Tired of buying expensive pre-ground coffee that loses its aroma?
              The{" "}
              <strong className="text-foreground">
                Gadgets101 Mini Grinder
              </strong>{" "}
              lets you grind fresh coffee beans, whole spices, and dry herbs
              right at home or in your office — in seconds. Compact enough to
              slip into your bag, powerful enough to handle the toughest beans.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              With a precision-engineered 150W motor spinning at 20,000 RPM, it
              transforms whole beans and spices into a fine, consistent powder
              faster than you can say &ldquo;espresso.&rdquo; The detachable
              stainless steel cup makes cleaning a breeze.
            </p>

            <ul className="space-y-3">
              {FEATURE_BULLETS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0 mt-0.5 text-xs font-black">
                    ✓
                  </span>
                  <span className="text-foreground text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 6. Specs Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <h3 className="font-display font-black text-2xl mb-4 text-foreground">
              Specifications
            </h3>
            <div className="rounded-2xl overflow-hidden border border-border shadow-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-orange text-white">
                    <th className="text-left py-3 px-4 font-bold">Property</th>
                    <th className="text-left py-3 px-4 font-bold">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {SPECS.map((spec, i) => (
                    <tr
                      key={spec.label}
                      className={`specs-row ${i % 2 === 0 ? "bg-orange-50/30" : "bg-white"}`}
                    >
                      <td className="py-3 px-4 font-semibold text-foreground border-b border-border">
                        {spec.label}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground border-b border-border">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Inline CTA */}
            <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-brand-orange/20">
              <p className="font-display font-black text-xl text-foreground mb-1">
                Only <span className="text-brand-orange">₹699</span>{" "}
                <span className="line-through text-muted-foreground text-base font-normal">
                  ₹1,299
                </span>
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Limited time offer. Free shipping included.
              </p>
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-orange w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white"
              >
                <ShoppingCart size={18} />
                Order Now — Visit Gadgets101
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider mx-8 rounded-full" />

      {/* ============================
          7. HOW IT WORKS
      ============================ */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
            How It <span className="text-brand-orange">Works</span>
          </h2>
          <p className="text-muted-foreground mt-2">
            Three simple steps to perfect grind
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.id}
              className="relative flex flex-col items-center text-center p-8 rounded-3xl border border-border bg-white shadow-card hover:shadow-card-hover transition-shadow"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              {/* Step number bg */}
              <span className="step-number font-display font-black text-7xl leading-none absolute top-4 right-6 opacity-10 select-none">
                {step.step}
              </span>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-orange/10 to-brand-amber/20 flex items-center justify-center text-brand-orange mb-5">
                {step.icon}
              </div>

              <h3 className="font-display font-black text-lg text-foreground mb-2">
                Step {step.step}: {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider mx-8 rounded-full" />

      {/* ============================
          8. CUSTOMER REVIEWS
      ============================ */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-2">
            What Customers <span className="text-brand-orange">Say</span>
          </h2>
          <StarRating rating={4.7} count={1243} />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              data-ocid={`reviews.item.${(i + 1) as 1 | 2 | 3}`}
              className="review-card bg-white rounded-2xl p-6 border border-border shadow-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].slice(0, review.rating).map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className="star-gold fill-current"
                  />
                ))}
              </div>

              <p className="text-foreground text-sm leading-relaxed mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-foreground">
                    {review.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {review.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                  {review.verified && (
                    <span className="text-xs text-green-600 font-semibold flex items-center gap-0.5 justify-end mt-0.5">
                      <Shield size={10} />
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider mx-8 rounded-full" />

      {/* ============================
          9. FAQ SECTION
      ============================ */}
      <section className="py-16 max-w-3xl mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-2">
            Frequently Asked{" "}
            <span className="text-brand-orange">Questions</span>
          </h2>
          <p className="text-muted-foreground">Everything you need to know</p>
        </motion.div>

        <motion.div
          data-ocid="faq.panel"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border border-border rounded-2xl overflow-hidden px-0 bg-white shadow-xs"
              >
                <AccordionTrigger className="px-6 py-4 text-left font-bold text-foreground hover:text-brand-orange transition-colors hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </section>

      {/* ============================
          10. FINAL CTA BANNER
      ============================ */}
      <section className="cta-banner py-20 px-4 relative">
        <motion.div
          className="max-w-3xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-brand-orange/20 text-brand-amber text-xs font-black px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            🔥 Limited Time Offer
          </span>

          <h2 className="font-display font-black text-4xl md:text-5xl text-white leading-tight mb-3">
            Get Yours Today at{" "}
            <span className="text-brand-amber">₹699 Only!</span>
          </h2>

          <p className="text-white/70 text-base mb-4 leading-relaxed">
            Grab the best-selling Mini Grinder before the offer ends. Free
            shipping on orders above ₹499. COD available across India.
          </p>

          <div className="flex items-center justify-center gap-3 mb-8">
            <StarRating rating={4.7} count={1243} />
          </div>

          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="cta.primary_button"
            className="btn-orange pulse-btn inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-xl font-black text-white"
          >
            <ShoppingCart size={24} />
            Buy Now — Visit Gadgets101.in
            <ChevronRight size={20} />
          </a>

          <p className="text-white/50 text-xs mt-5">
            🔒 Secure payments · 🚚 Pan-India delivery · ↩️ Easy returns
          </p>
        </motion.div>
      </section>

      {/* ============================
          11. FOOTER
      ============================ */}
      <footer className="bg-brand-charcoal text-white/80 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-brand-orange flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <span className="font-bold text-white">Gadgets101</span>
          </div>

          <p className="text-white/60 text-center">
            © {year} Gadgets101 |{" "}
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-amber hover:text-amber-300 transition-colors"
            >
              www.gadgets101.in
            </a>{" "}
            | All Rights Reserved
          </p>

          <p className="text-white/40 text-xs text-center">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
