import { MessageCircle, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <h3 className="text-xl font-headline font-bold text-primary uppercase leading-tight">
              SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Making cleaning easy and affordable for every Nigerian home. Join the smart cleaning revolution today.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contact Us</h4>
            <div className="space-y-3">
              <a href="tel:+2349041357966" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors">
                <phone className="w-5 h-5" />
                <span>+234 904 135 7966</span>
              </a>
              <div className="flex items-center gap-3 text-zinc-400">
                <Mail className="w-5 h-5" />
                <span>immaculategadgets08@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-5 h-5" />
                <span>Ikeja, Lagos, Nigeria</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold text-lg">Quick Order</h4>
            <a 
              href="https://wa.me/2349041357966?text=I%20want%20the%20robot%20vacuum"
              className="inline-flex items-center gap-3 bg-[#25D366] px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
            >
              <MessageCircle className="w-6 h-6" />
              Order on WhatsApp
            </a>
            <div className="flex gap-4">
              <p className="text-xs text-zinc-500">Privacy Policy</p>
              <p className="text-xs text-zinc-500">Terms of Service</p>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-800 text-center text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER Nigeria. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
