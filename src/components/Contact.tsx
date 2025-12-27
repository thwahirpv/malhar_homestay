"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Start Your Journey</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to experience the clouds? Contact us directly for the best rates and personalized arrangements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Cards */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-muted/30 p-8 rounded-2xl flex items-start gap-4"
            >
              <div className="bg-white p-3 rounded-full shadow-sm text-accent">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                <p className="text-muted-foreground mb-2">For bookings and inquiries:</p>
                <div className="flex flex-col gap-1 text-lg font-medium">
                  <a href="tel:+916238533742" className="hover:text-primary transition-colors">+91 62385 33742</a>
                  <a href="tel:+919995747741" className="hover:text-primary transition-colors">+91 99957 47741</a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-muted/30 p-8 rounded-2xl flex items-start gap-4"
            >
              <div className="bg-white p-3 rounded-full shadow-sm text-accent">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                <p className="text-muted-foreground mb-2">Send us your requirements:</p>
                <a href="mailto:malharhomestays@gmail.com" className="text-lg font-medium hover:text-primary transition-colors">
                  malharhomestays@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-muted/30 p-8 rounded-2xl flex items-start gap-4"
            >
              <div className="bg-white p-3 rounded-full shadow-sm text-accent">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
                <p className="text-muted-foreground">
                  Kalloor, Muthanga,<br />
                  Sulthan Bathery, Wayanad - 673592
                </p>
              </div>
            </motion.div>
          </div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-border"
          >
           <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15645.923485648876!2d76.3534!3d11.6667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDQwJzAwLjAiTiA3NsKwMjEnMTIuMiJF!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: "400px" }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Malhar Homestay Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
