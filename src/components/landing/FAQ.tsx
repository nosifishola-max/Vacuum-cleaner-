import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const faqs = [
    {
      q: "Does it work on tiles and marble floors?",
      a: "Yes! It is specifically designed to work perfectly on smooth surfaces like tiles, marble, wood, and laminates. It also works on very thin carpets.",
    },
    {
      q: "How long does the battery last?",
      a: "A full charge provides up to 90-120 minutes of continuous cleaning, enough to clean a standard 3-bedroom apartment.",
    },
    {
      q: "Is delivery really free across Nigeria?",
      a: "Absolutely! We offer FREE delivery to all 36 states in Nigeria, including Lagos, Abuja, Port Harcourt, Kano, and beyond. You don't pay any extra for shipping.",
    },
    {
      q: "Can I pay when I receive it?",
      a: "Yes! We offer Pay on Delivery in Lagos and major cities. You only pay the product price of ₦35,000 when the courier arrives at your door.",
    },
    {
      q: "How do I clean the dust container?",
      a: "It's super easy! Just pull out the small dust box at the top, empty it in your trash, and slide it back in. No bags needed!",
    },
    {
      q: "Is it noisy?",
      a: "Not at all. It operates at a low decibel level so you can watch TV or even sleep while it's cleaning.",
    }
  ];

  return (
    <section className="py-20 bg-background px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about the SMART RECHARGEABLE 3-IN-1 SWEEPING ROBOT VACUUM CLEANER</p>
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white px-6 rounded-2xl border-none shadow-sm">
              <AccordionTrigger className="text-left font-bold text-lg hover:no-underline">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
