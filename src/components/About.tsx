import { Globe, Heart, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll, { staggerContainer, staggerItem } from "@/components/AnimateOnScroll";

const pillars = [
  {
    icon: Heart,
    title: "Curate What You Love",
    description:
      "Organize your favorite products, tools, and resources into themed collections your audience can browse and trust.",
  },
  {
    icon: Globe,
    title: "Your Own Page, Your Brand",
    description:
      "Get a unique thecurately.com/you URL that looks polished, loads fast, and works beautifully on every device.",
  },
  {
    icon: TrendingUp,
    title: "Earn From Every Click",
    description:
      "Attach your affiliate links to any recommendation. When your audience buys, you earn — simple as that.",
  },
];

const About = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimateOnScroll variant="fadeUp" className="text-center space-y-4 mb-14">
          <h2 id="about-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            What Is Curately?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Curately gives creators a single, beautiful page to share every product they recommend —
            replacing scattered links with an organized, on-brand destination that builds trust and drives revenue.
          </p>
        </AnimateOnScroll>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {pillars.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              className="text-center space-y-4 p-6 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
