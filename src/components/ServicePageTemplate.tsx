
import React, { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import AppPreviewCarousel from './AppPreviewCarousel';
import { CheckCircle, ShoppingCart } from 'lucide-react';

interface ServicePageTemplateProps {
  title: string;
  description: string;
  children: ReactNode;
  imageSrc?: string;
}

const ServicePageTemplate = ({ title, description, children, imageSrc }: ServicePageTemplateProps) => {
  const appSlides = [
    {
      title: "Commandez facilement",
      description: "Service " + title + " à portée de main",
      imageSrc: "https://images.unsplash.com/photo-1516131206008-dd041a9764fd?q=80&w=360&auto=format&fit=crop"
    },
    {
      title: "Suivez votre commande",
      description: "Notifications en temps réel",
      imageSrc: "https://images.unsplash.com/photo-1526400473556-aac12354f3db?q=80&w=360&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{title}</h1>
            <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
              {description}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" variant="secondary" className="text-base font-semibold">
                <Link to="/boutique">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Commander ce service
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base">
                <Link to="/tarifs">Voir les tarifs</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                {imageSrc ? (
                  <img 
                    src={imageSrc} 
                    alt={title} 
                    className="rounded-lg shadow-lg object-cover w-full h-[400px]"
                  />
                ) : (
                  <div className="bg-muted rounded-lg h-[400px] flex items-center justify-center">
                    <span className="text-muted-foreground">Image du service</span>
                  </div>
                )}
              </div>
              <div>
                {children}
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button asChild size="lg">
                    <Link to="/boutique">
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Commander maintenant
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/contact">Nous contacter</Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-20">
              <h2 className="text-2xl font-bold text-center mb-10">Découvrez notre application mobile</h2>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-64 h-[500px] bg-black rounded-[40px] border-[8px] border-gray-800 shadow-xl relative z-10 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-teal-500 to-zempro-darkGray opacity-30"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-start pt-8">
                      <div className="w-16 h-1 rounded-full bg-gray-700 mb-4"></div>
                      <AppPreviewCarousel slides={appSlides} />
                    </div>
                  </div>
                  <div className="absolute top-10 -right-6 transform rotate-12 w-64 h-[500px] bg-zempro-gold/20 rounded-[40px] border-[8px] border-zempro-gold/10"></div>
                  <div className="absolute top-20 -left-6 transform -rotate-12 w-64 h-[500px] bg-zempro-green/20 rounded-[40px] border-[8px] border-zempro-green/10"></div>
                </div>
              </div>
              <div className="text-center mt-10">
                <p className="text-lg mb-6">Téléchargez notre application pour accéder à ce service à tout moment</p>
                <div className="flex justify-center space-x-4">
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/1200px-Download_on_the_App_Store_Badge.svg.png" alt="App Store" className="h-8" />
                  </Button>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/1200px-Google_Play_Store_badge_EN.svg.png" alt="Google Play" className="h-8" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicePageTemplate;
