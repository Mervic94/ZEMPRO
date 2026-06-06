import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { LucideIcon, ArrowRight, Wrench, ListChecks, HelpCircle, Sparkles } from 'lucide-react';

export interface ToolItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface ServiceExtrasProps {
  serviceName: string;
  tools: ToolItem[];
  steps: StepItem[];
  faqs: FaqItem[];
  highlights?: string[];
  ctaLabel?: string;
  ctaTo?: string;
}

const ServiceExtras: React.FC<ServiceExtrasProps> = ({
  serviceName,
  tools,
  steps,
  faqs,
  highlights,
  ctaLabel = 'Commander maintenant',
  ctaTo = '/boutique',
}) => {
  return (
    <div className="mt-16 space-y-16">
      {highlights && highlights.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">Points forts</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((h, i) => (
              <Card key={i} className="border-primary/20">
                <CardContent className="pt-6">
                  <p className="font-medium">{h}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center gap-2 mb-6">
          <Wrench className="h-6 w-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold">Outils & fonctionnalités</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((t, i) => {
            const Icon = t.icon;
            return (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{t.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{t.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <ListChecks className="h-6 w-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold">Comment ça marche</h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <li key={i} className="relative p-6 bg-card border rounded-lg">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-sm">
                {i + 1}
              </div>
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="h-6 w-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold">Questions fréquentes</h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Prêt à utiliser {serviceName} ?
        </h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Profitez de notre plateforme sécurisée, de paiements Mobile Money et d'un suivi en temps réel.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to={ctaTo}>
              {ctaLabel}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/tarifs">Voir les tarifs</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ServiceExtras;
