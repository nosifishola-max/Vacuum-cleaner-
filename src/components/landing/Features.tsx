import { Layers, Navigation2, VolumeX, Battery } from "lucide-react";

export const Features = () => {
  const features = [
    {
      title: "3-in-1 Power",
      desc: "It sweeps, it mops, it vacuums. One device for a complete clean.",
      icon: Layers,
    },
    {
      title: "Smart Obstacle Detection",
      desc: "Intelligent sensors to avoid falling down stairs or bumping into walls.",
      icon: Navigation2,
    },
    {
      title: "Whisper Quiet",
      desc: "Cleans quietly so you can work or sleep without noise distraction.",
      icon: VolumeX,
    },
    {
      title: "Saves Energy",
      desc: "Efficient rechargeable battery keeps your home clean without high PHCN bills.",
      icon: Battery,
    },
  ];

  return (
    <section className="py-20 bg-background px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline mb-4">Why Everyone Loves the SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-black/5 hover:shadow-md transition-shadow">
              <f.icon className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
