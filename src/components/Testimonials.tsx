import { Star } from "lucide-react";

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
];

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 bg-primary/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Loved by Early Creators
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from creators who switched to Curately and never looked back.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ quote, name, role, stars }) => (
            <div
              key={name}
              className="bg-white rounded-2xl p-6 shadow-card space-y-4"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed">"{quote}"</p>
              <div>
                <p className="font-semibold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
