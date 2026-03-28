
import { Brain, Clock, Ghost } from "lucide-react";

export const Problem = () => {
  const points = [
    {
      title: "Too tired to clean?",
      description: "After a long day in Lagos traffic, sweeping is the last thing you want to do.",
      icon: Ghost,
    },
    {
      title: "Always busy?",
      description: "Between work, school, and side hustles, who has time for manual cleaning?",
      icon: Clock,
    },
    {
      title: "Daily stress?",
      description: "Dust keeps coming back every 2 hours. Manual sweeping is an endless struggle.",
      icon: Brain,
    },
  ];

  return (
    <section className="py-20 bg-background px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-headline">Is Cleaning Stealing Your Time?</h2>
          <p className="text-muted-foreground text-lg">We know the struggle of keeping a home clean in Nigeria.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((point, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-black/5 hover:border-primary/20 transition-all text-center space-y-4 group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                <point.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
