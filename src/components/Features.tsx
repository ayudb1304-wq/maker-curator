import { Card } from "@/components/ui/card";
import { Link, Palette, Smartphone, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll, { staggerContainer, staggerItem } from "@/components/AnimateOnScroll";

const features = [
  {
    icon: Link,
    title: "Your Unique URL",
    description: "Get thecurately.com/yourname — a clean, professional link for all your social profiles. One URL, all your recommendations.",
    highlight: "Professional branding",
    large: true,
  },
  {
    icon: Palette,
    title: "Beautiful Design",
    description: "Stunning, mobile-first pages that make your recommendations shine and convert better.",
    highlight: "Mobile optimized",
    large: false,
  },
  {
    icon: Smartphone,
    title: "One-Click Sharing",
    description: "Replace cluttered link-in-bio pages with focused product recommendations your audience will love.",
    highlight: "Higher engagement",
    large: false,
  },
  {
    icon: TrendingUp,
    title: "Affiliate Ready",
    description: "Add your affiliate links to any recommendation. Track what your audience loves most and grow your revenue effortlessly.",
    highlight: "Revenue focused",
    large: true,
  },
];

const Features = () => {
  return (
    <section id="features" aria-labelledby="features-heading" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <AnimateOnScroll variant="fadeUp" className="text-center space-y-4 mb-16">
          <h2 id="features-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Everything you need to curate
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Simple, powerful tools to create beautiful recommendation pages that your audience will actually want to visit.
          </p>
        </AnimateOnScroll>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ rotateX: -2, rotateY: 3, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ transformPerspective: 1000 }}
              className={feature.large ? "lg:col-span-2" : ""}
            >
              <Card className="p-6 sm:p-8 h-full bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 group">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-semibold">{feature.title}</h3>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full w-fit">
                        {feature.highlight}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
