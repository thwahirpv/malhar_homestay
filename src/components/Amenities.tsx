"use client";

import { motion } from "framer-motion";
import { Utensils, Flame, BookOpen, CloudFog } from "lucide-react";
import { cn } from "@/lib/utils";

const amenities = [
  {
    icon: Utensils,
    title: "Full Kitchen Access",
    description: "Cook your own meals with fresh local ingredients in our fully equipped kitchen.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Flame,
    title: "Campfire & Music",
    description: "Warm up your evenings under the stars with a cozy campfire and acoustic vibes.",
    color: "bg-red-100 text-red-600",
  },
  {
    icon: BookOpen,
    title: "Garden & Reading Space",
    description: "Relax in our lush green garden or curl up with a book in the quiet reading corner.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: CloudFog,
    title: "Misty Mornings",
    description: "Wake up to the famous Wayanad mist rolling right to your doorstep.",
    color: "bg-slate-100 text-slate-600",
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-background relative overflow-hidden">
        {/* Background Decorative Blob */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4"
          >
            Experience the Comfort
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            More than just a stay, Malhar Homestay offers a collection of experiences designed to make you feel at home in nature.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-border/50 group"
            >
              <div className={cn("w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-colors group-hover:scale-110 duration-300", item.color)}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
