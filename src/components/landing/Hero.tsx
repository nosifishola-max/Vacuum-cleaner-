"use client"

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MessageCircle, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CountdownTimer } from "./CountdownTimer";

export const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-vacuum');
  
  return (
    <section className="relative bg-white pt-20 pb-12 lg:pt-32 lg:pb-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm">
              <Zap className="w-4 h-4 fill-primary" />
              <span>Smart Rechargeable 3-In-1</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
              Clean Your House <span className="text-primary underline decoration-accent/50 decoration-4">Without Stress</span> 😱
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Smart 3-in-1 Robot that Sweeps, Mops & Vacuums Automatically while you rest or work.
            </p>

            <div className="flex flex-col gap-4 pt-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto h-16 text-lg font-bold gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl shadow-green-500/20"
                asChild
              >
                <a href="https://wa.me/2349041357966?text=I%20want%20the%20robot%20vacuum">
                  <MessageCircle className="w-6 h-6" />
                  Order Now on WhatsApp
                </a>
              </Button>
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <span className="text-destructive font-bold flex items-center gap-1 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-destructive" />
                  Limited Stock Available
                </span>
                <span className="text-accent font-bold text-sm">
                  FREE DELIVERY NATIONWIDE
                </span>
              </div>
            </div>

            <div className="pt-6">
              <CountdownTimer />
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-muted aspect-[4/3]">
              {heroImage?.imageUrl && (
                <Image 
                  src={heroImage.imageUrl} 
                  alt={heroImage.description || "Robot Vacuum"}
                  width={800}
                  height={600}
                  className="object-cover w-full h-auto"
                  priority
                  data-ai-hint="robot vacuum"
                />
              )}
              <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-4 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-muted-foreground">SHIPPING STATUS</p>
                  <p className="font-bold text-sm">Free Delivery Across Nigeria 🇳🇬</p>
                </div>
                <div className="bg-accent/20 text-accent font-bold px-3 py-1 rounded-full text-xs">
                  Pay on Delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
