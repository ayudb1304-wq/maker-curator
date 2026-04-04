import { Star } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const testimonials = [
  {
    quote:
      "I used to drop product links in my Instagram stories and they'd vanish in 24 hours. Now my Curately page is always there — my audience bookmarks it.",
    name: "Priya S.",
    role: "Lifestyle Creator",
    stars: 5,
  },
  {
    quote:
      "Setting up took me less than five minutes. I had a shareable page with affiliate links before my morning coffee was done.",
    name: "Marco T.",
    role: "Tech Reviewer",
    stars: 5,
  },
  {
    quote:
      "My click-through rate doubled after switching from a generic link-in-bio to Curately. It just looks more trustworthy.",
    name: "Aisha K.",
    role: "Beauty & Skincare Blogger",
    stars: 5,
  },
  {
    quote:
      "Finally, a recommendation page that actually matches my brand aesthetic. My followers always ask me where I got it.",
    name: "Jordan L.",
    role: "Fashion Influencer",
    stars: 5,
  },
  {
    quote:
      "I embed my Curately link in every YouTube description now. It's clean, fast, and my affiliate income jumped 40%.",
    name: "David R.",
    role: "YouTube Creator",
    stars: 5,
  },
  {
    quote:
      "As a food blogger, I needed a pretty way to share kitchen gadgets. Curately nailed it — my audience loves browsing my page.",
    name: "Sofia M.",
    role: "Food & Recipe Creator",
    stars: 5,
  },
];

function TestimonialCard({ quote, name, role, stars }: typeof testimonials[number]) {
  return (
    <div className="flex-shrink-0 w-[350px] bg-white rounded-2xl p-6 shadow-card space-y-4 mx-3">
      <div className="flex gap-0.5">
        {Array.from({ length: stars }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-foreground/90 leading-relaxed">"{quote}"</p>
      <div>
        <p className="font-semibold text-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </div>
  );
}

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 bg-primary/5 overflow-hidden" aria-label="Creator testimonials">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimateOnScroll variant="fadeUp" className="text-center space-y-4 mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Loved by Early Creators
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from creators who switched to Curately and never looked back.
          </p>
        </AnimateOnScroll>
      </div>

      {/* Marquee container — full width, no container constraint */}
      <div className="relative mt-10">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-primary/5 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-primary/5 to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee hover:[animation-play-state:paused] will-change-transform">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
