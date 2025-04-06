
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data submitted:', formData);
    
    toast({
      title: "Message envoyé!",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-zempro-blue text-white py-20">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Contactez-nous</h1>
              <p className="text-xl opacity-90">
                Nous sommes là pour répondre à toutes vos questions et vous aider à optimiser votre logistique.
              </p>
            </div>
          </div>
        </section>
        
        {/* Contact Info & Form */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-bold mb-6 text-zempro-darkGray">Nos coordonnées</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="h-6 w-6 text-zempro-blue" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Adresse</h3>
                      <p className="text-gray-600">123 Avenue Principale, Ville, Pays</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="h-6 w-6 text-zempro-blue" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Téléphone</h3>
                      <p className="text-gray-600">+123 456 7890</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="h-6 w-6 text-zempro-blue" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Email</h3>
                      <p className="text-gray-600">contact@zempro.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
                      <Clock className="h-6 w-6 text-zempro-blue" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Heures d'ouverture</h3>
                      <p className="text-gray-600">Lun-Ven: 8h00 - 18h00</p>
                      <p className="text-gray-600">Sam: 9h00 - 14h00</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6 text-zempro-darkGray">Envoyez-nous un message</h2>
                
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nom complet</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-zempro-blue"
                        placeholder="Votre nom"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-zempro-blue"
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">Sujet</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-zempro-blue"
                      required
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="general">Renseignements généraux</option>
                      <option value="services">Services de transport</option>
                      <option value="quote">Demande de devis</option>
                      <option value="support">Support technique</option>
                      <option value="partnership">Partenariat</option>
                    </select>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-zempro-blue"
                      placeholder="Votre message ici..."
                      required
                    ></textarea>
                  </div>
                  
                  <Button type="submit" className="btn-primary w-full md:w-auto" size="lg">
                    Envoyer le message <Send className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
        
        {/* Map Section */}
        <section className="h-96 bg-zempro-gray">
          <div className="h-full w-full flex items-center justify-center">
            <div className="text-center px-4">
              <h3 className="text-2xl font-bold mb-4 text-zempro-blue">Carte interactive</h3>
              <p className="text-gray-600 mb-4">
                Une carte Google Maps serait intégrée ici dans une implémentation réelle
              </p>
              <Button className="btn-primary">
                Voir sur Google Maps
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
