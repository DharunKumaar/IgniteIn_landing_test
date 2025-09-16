import { Card } from "@/components/ui/card";
import { useEffect, useState, useRef } from "react";

export default function About() {
  const [visibleCards, setVisibleCards] = useState([false, false, false]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger card animations with stagger
            setTimeout(() => setVisibleCards(prev => [true, prev[1], prev[2]]), 0);
            setTimeout(() => setVisibleCards(prev => [prev[0], true, prev[2]]), 150);
            setTimeout(() => setVisibleCards(prev => [prev[0], prev[1], true]), 300);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const cardData = [
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Innovation",
      description: "Pioneering breakthrough technologies that redefine what's possible"
    },
    {
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      title: "Excellence",
      description: "Delivering exceptional quality in every project and solution we create"
    },
    {
      icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
      title: "Growth",
      description: "Continuously evolving and expanding the boundaries of technology"
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-primary">Us</span>
          </h2>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            At IgniteIn Innovations, we are passionate about creating cutting-edge technologies 
            that transform industries and shape the future. Our vision is to be at the forefront 
            of innovation, developing solutions that solve complex problems and drive progress.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {cardData.map((card, index) => (
              <Card 
                key={index}
                className={`p-6 text-center hover-elevate transition-all duration-700 transform ${
                  visibleCards[index] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className={`w-16 h-16 ${
                  index === 1 
                    ? 'bg-gradient-to-r from-chart-1 to-primary' 
                    : 'bg-gradient-to-r from-primary to-chart-1'
                } rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-muted-foreground">
                  {card.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}