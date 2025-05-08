
import React from 'react';
import { Download, Smartphone } from 'lucide-react';
import { Button } from "@/components/ui/button";
import AppPreviewCarousel from './AppPreviewCarousel';

const AppPromotion = () => {
  const appSlides = [
    {
      title: "Commandez rapidement",
      description: "Réservez un transport en quelques secondes",
      imageSrc: "https://images.unsplash.com/photo-1516131206008-dd041a9764fd?q=80&w=360&auto=format&fit=crop"
    },
    {
      title: "Suivez en temps réel",
      description: "Localisez votre chauffeur à tout moment",
      imageSrc: "https://images.unsplash.com/photo-1526400473556-aac12354f3db?q=80&w=360&auto=format&fit=crop"
    },
    {
      title: "Paiement simplifié",
      description: "Payez directement depuis l'application",
      imageSrc: "https://images.unsplash.com/photo-1621768216002-5ac171876625?q=80&w=360&auto=format&fit=crop"
    }
  ];

  return (
    <section className="bg-gradient-to-r from-zempro-green to-emerald-600 text-white py-20" id="download">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Téléchargez l'application ZEMPRO</h2>
            <p className="text-lg mb-8 opacity-90">
              Accédez à tous nos services depuis votre smartphone. Commandez, suivez et gérez vos livraisons et transports en quelques clics.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center mr-4">
                  <Smartphone className="h-5 w-5" />
                </div>
                <p>Disponible sur iOS et Android</p>
              </div>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center mr-4">
                  <Download className="h-5 w-5" />
                </div>
                <p>Installation rapide et gratuite</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-zempro-green hover:bg-gray-100" size="lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/1200px-Google_Play_Store_badge_EN.svg.png" alt="Google Play" className="h-8" />
              </Button>
              <Button className="bg-white text-zempro-green hover:bg-gray-100" size="lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/1200px-Download_on_the_App_Store_Badge.svg.png" alt="App Store" className="h-8" />
              </Button>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-[500px] bg-black rounded-[40px] border-[8px] border-gray-800 shadow-xl relative z-10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-zempro-green to-zempro-darkGray opacity-30"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-start pt-8">
                  <div className="w-16 h-1 rounded-full bg-gray-700 mb-4"></div>
                  <AppPreviewCarousel slides={appSlides} />
                </div>
              </div>
              <div className="absolute top-10 -right-6 transform rotate-12 w-64 h-[500px] bg-zempro-gold/20 rounded-[40px] border-[8px] border-zempro-gold/10"></div>
              <div className="absolute top-20 -left-6 transform -rotate-12 w-64 h-[500px] bg-zempro-green/20 rounded-[40px] border-[8px] border-zempro-green/10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPromotion;
