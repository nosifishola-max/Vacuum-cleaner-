import { Button } from "@/components/ui/button";
import { MessageCircle, ShieldCheck, Truck } from "lucide-react";

export const Pricing = () => {
  return (
    <section className="py-20 bg-white px-4" id="pricing">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-primary/5 rounded-[3rem] p-8 md:p-12 border-2 border-primary/20 text-center space-y-8 relative overflow-hidden">
          {/* Discount Badge */}
          <div className="absolute top-6 right-6 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold rotate-12 shadow-lg">
            22% OFF TODAY
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-headline">Get Yours Now!</h2>
            <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">Exclusive Launch Promotion</p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <span className="text-muted-foreground line-through text-2xl md:text-3xl font-medium">₦45,000</span>
            <div className="flex flex-col items-center">
              <span className="text-5xl md:text-7xl font-bold text-primary">₦35,000</span>
              <span className="text-accent font-bold text-sm mt-2">✨ You save ₦10,000 + FREE SHIPPING ✨</span>
            </div>
          </div>

          <div className="space-y-4 max-w-md mx-auto">
            <Button 
              size="lg" 
              className="w-full h-20 text-xl font-bold gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl shadow-green-500/30 rounded-2xl animate-bounce"
              asChild
            >
              <a href="https://wa.me/2349041357966?text=I%20want%20the%20robot%20vacuum">
                <MessageCircle className="w-8 h-8" />
                Order Now on WhatsApp
              </a>
            </Button>
            <p className="text-destructive font-bold text-lg animate-pulse">FLASH SALE: Promo ends in few hours!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-t border-primary/10">
            <div className="flex items-center justify-center gap-3">
              <div className="p-2 bg-white rounded-full shadow-sm">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <span className="font-bold text-sm block">Free Delivery Nationwide</span>
                <span className="text-[10px] text-muted-foreground uppercase">Zero delivery fee anywhere in Nigeria</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="p-2 bg-white rounded-full shadow-sm">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <span className="font-bold text-sm block">Pay on Delivery</span>
                <span className="text-[10px] text-muted-foreground uppercase">Check product before payment</span>
              </div>
            </div>
          </div>
          
          <div className="pt-4">
            <p className="text-xs text-muted-foreground">Limited Stock: Only <span className="text-primary font-bold">7 pieces</span> left in our Lagos warehouse!</p>
          </div>
        </div>
      </div>
    </section>
  );
};
