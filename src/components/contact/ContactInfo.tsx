
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

interface ContactInfoProps {
  address: string;
  phone: string;
  email: string;
}

const ContactInfo = ({ address, phone, email }: ContactInfoProps) => {
  return (
    <div className="lg:col-span-1">
      <h2 className="text-2xl font-bold mb-6 text-zempro-darkGray">Nos coordonnées</h2>
      
      <div className="space-y-6">
        <div className="flex items-start hover-scale">
          <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
            <MapPin className="h-6 w-6 text-zempro-red" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">Adresse</h3>
            <p className="text-gray-600">{address}</p>
          </div>
        </div>
        
        <div className="flex items-start hover-scale">
          <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
            <Phone className="h-6 w-6 text-zempro-red" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">Téléphone</h3>
            <p className="text-gray-600">{phone}</p>
          </div>
        </div>
        
        <div className="flex items-start hover-scale">
          <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
            <Mail className="h-6 w-6 text-zempro-red" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">Email</h3>
            <p className="text-gray-600">{email}</p>
          </div>
        </div>
        
        <div className="flex items-start hover-scale">
          <div className="h-12 w-12 rounded-full bg-zempro-gray flex items-center justify-center mr-4 flex-shrink-0">
            <Clock className="h-6 w-6 text-zempro-red" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">Heures d'ouverture</h3>
            <p className="text-gray-600">Lun-Ven: 8h00 - 18h00</p>
            <p className="text-gray-600">Sam: 9h00 - 14h00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
