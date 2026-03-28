import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const Solution = () => {
  const actionMedia = PlaceHolderImages.find(img => img.id === 'cleaning-action');
  
  const benefits = [
    "Automatic Smart Cleaning",
    "Long-lasting Rechargeable Battery",
    "Works on Tiles, Marble & Wood",
    "Fits Under Beds & Furniture",
    "FREE Delivery Across Nigeria",
    "Easy to Clean Dust Box",
  ];

  const isVideo = actionMedia?.imageUrl.endsWith('.mp4');

  return (
    <section className="py-20 bg-white px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline leading-tight">Meet Your New <span className="text-primary">Cleaning Assistant</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER is designed for the modern Nigerian home. It effortlessly navigates your space, ensuring every corner is dust-free while you focus on what matters.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 bg-accent/20 rounded-full p-1">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-semibold text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-muted aspect-[4/3]">
              {actionMedia?.imageUrl && (
                isVideo ? (
                  <video 
                    src={actionMedia.imageUrl} 
                    className="w-full h-full object-cover"
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                  />
                ) : (
                  <img 
                    src={actionMedia.imageUrl} 
                    alt={actionMedia.description || "Robot cleaning"}
                    className="w-full h-full object-cover"
                  />
                )
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8 pointer-events-none">
                <p className="text-white font-bold text-xl italic leading-tight">
                  "It goes where my broom can't reach!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
