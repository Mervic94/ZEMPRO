
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-emerald-600 text-primary-foreground py-16 md:py-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Révolutionnez votre logistique avec ZEMPRO
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Une plateforme intégrée pour tous vos besoins de transport, de livraison et de logistique. Simple, rapide et fiable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-secondary text-secondary-foreground hover:bg-amber-300 transition-colors" size="lg">
                Commander maintenant
              </Button>
              <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
                Nos services <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="aspect-[4/3] rounded-2xl bg-white/10 p-8 backdrop-blur-sm shadow-xl border border-white/20 flex items-center justify-center">
                <img 
                  src="/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png" 
                  alt="ZEMPRO Logo" 
                  className="w-full max-w-[250px] h-auto object-contain"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-destructive flex items-center justify-center text-destructive-foreground font-bold text-lg shadow-lg">
                24/7
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
