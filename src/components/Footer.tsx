import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Tagline */}
          <div className="space-y-4">
            <div className="relative h-20 w-48 -ml-2">
                 <Image 
                    src="/logo.png" 
                    alt="Malhar Homestay" 
                    fill 
                    className="object-contain"
                />
            </div>
            <p className="text-primary-foreground/80 max-w-xs">
              Your home beneath the clouds. Experience the serene beauty of Wayanad with authentic hospitality.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 shrink-0 text-accent" />
                <p className="text-sm opacity-90">
                  Kalloor, Muthanga, Sulthan Bathery,<br />
                  Wayanad - 673592
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0 text-accent" />
                <div className="flex flex-col text-sm opacity-90">
                  <a href="tel:+916238533742" className="hover:underline">+91 62385 33742</a>
                  <a href="tel:+919995747741" className="hover:underline">+91 99957 47741</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0 text-accent" />
                <a href="mailto:malharhomestays@gmail.com" className="text-sm opacity-90 hover:underline">
                  malharhomestays@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="#amenities" className="hover:text-accent transition-colors">Amenities</Link></li>
              <li><Link href="#gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link href="#contact" className="hover:text-accent transition-colors">Book Now</Link></li>
            </ul>
             {/* Socials Placeholder */}
             <div className="flex gap-4 mt-6">
                <a href="#" className="hover:text-accent transition-colors"><Instagram className="w-6 h-6"/></a>
                <a href="#" className="hover:text-accent transition-colors"><Facebook className="w-6 h-6"/></a>
             </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Malhar Homestay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
