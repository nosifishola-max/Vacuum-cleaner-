
import Image from "next/image";
import { Play } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const Demo = () => {
  const beforeAfter = PlaceHolderImages.find(img => img.id === 'before-after');
  const demoImage = PlaceHolderImages.find(img => img.id === 'product-demo');

  const isBeforeAfterVideo = beforeAfter?.imageUrl.endsWith('.mp4');

  return (
    <section className="py-20 bg-white px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl font-headline">See It In Action</h2>
          <p className="text-muted-foreground">Watch how easily it handles dirt on different floors</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* TikTok Style Video Placeholder */}
          <div className="relative aspect-[9/16] max-w-[320px] mx-auto rounded-[2rem] overflow-hidden border-8 border-black shadow-2xl bg-muted">
            {demoImage?.imageUrl && (
              <Image 
                src={demoImage.imageUrl} 
                alt="Demo video"
                fill
                className="object-cover"
                data-ai-hint="tech product"
              />
            )}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/90 backdrop-blur-sm p-3 rounded-lg flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">PRO</div>
                <div className="flex-1">
                  <p className="text-xs font-bold">@SmartSweepPro</p>
                  <p className="text-[10px]">Real cleaning demo...</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-background p-6 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <div className="w-2 h-6 bg-accent rounded-full" />
                Before & After
              </h3>
              <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video bg-muted">
                {beforeAfter?.imageUrl && (
                  isBeforeAfterVideo ? (
                    <video 
                      src={beforeAfter.imageUrl} 
                      className="w-full h-full object-cover"
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                    />
                  ) : (
                    <Image 
                      src={beforeAfter.imageUrl} 
                      alt="Before and after"
                      fill
                      className="object-cover"
                      data-ai-hint="clean floor"
                    />
                  )
                )}
                <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded font-bold">BEFORE</div>
                <div className="absolute bottom-2 right-2 bg-accent text-white text-[10px] px-2 py-1 rounded font-bold">AFTER</div>
              </div>
              <p className="text-sm text-muted-foreground italic">"I didn't believe it could clean my tiles this well until I tried it!"</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0">1</div>
                <p className="font-medium">Turn it on with one simple touch.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0">2</div>
                <p className="font-medium">Let it roam freely around your rooms.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0">3</div>
                <p className="font-medium">Simply empty the tray once a week.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
