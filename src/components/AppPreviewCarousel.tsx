
import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

interface AppPreviewSlide {
  title: string;
  description: string;
  imageSrc: string;
}

interface AppPreviewCarouselProps {
  slides: AppPreviewSlide[];
}

const AppPreviewCarousel = ({ slides }: AppPreviewCarouselProps) => {
  return (
    <Carousel className="w-full max-w-xs mx-auto">
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardContent className="flex flex-col items-center justify-center p-6 aspect-[9/16]">
                  <img
                    src={slide.imageSrc}
                    alt={slide.title}
                    className="w-full h-[60%] object-cover rounded-md mb-4"
                  />
                  <h3 className="font-semibold text-lg">{slide.title}</h3>
                  <p className="text-sm text-gray-600 text-center">{slide.description}</p>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-0" />
      <CarouselNext className="right-0" />
    </Carousel>
  );
};

export default AppPreviewCarousel;
