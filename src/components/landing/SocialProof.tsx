import Image from "next/image";
import { Star } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const SocialProof = () => {
  const chioma = PlaceHolderImages.find(img => img.id === 'testimonial-chioma');
  const tunde = PlaceHolderImages.find(img => img.id === 'testimonial-tunde');

  const reviews = [
    {
      name: "Chioma, Lagos",
      text: "This changed my life 😭. As a busy mother working in Lekki, coming home to a swept house is a dream come true. Highly recommended!",
      avatar: chioma?.imageUrl,
      rating: 5,
    },
    {
      name: "Tunde",
      text: "Very useful for busy people. I leave it running when I go to work and return to a clean flat. Best purchase this year!",
      avatar: tunde?.imageUrl,
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-background px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-headline">Loved By Nigerians</h2>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 font-bold text-lg">4.9/5 Rating</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg leading-relaxed italic">"{review.text}"</p>
              </div>
              
              <div className="mt-8 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 bg-muted">
                  {review.avatar && (
                    <Image 
                      src={review.avatar} 
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <span className="font-bold text-lg">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-muted-foreground font-bold">+250 Happy Customers in Nigeria this Month!</p>
        </div>
      </div>
    </section>
  );
};
