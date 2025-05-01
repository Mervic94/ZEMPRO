
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { ClientRadarMap } from '@/components/maps/ClientRadarMap';
import { MessagingPanel } from '@/components/messaging/MessagingPanel';

const ClientSearch = () => {
  const [isSearchingDrivers, setIsSearchingDrivers] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [currentDriverChat, setCurrentDriverChat] = useState(null);

  // Démarrer la recherche de transporteurs
  const startDriverSearch = () => {
    setIsSearchingDrivers(true);
    toast({
      title: "Recherche de transporteurs",
      description: "Nous recherchons les transporteurs disponibles dans votre zone...",
    });
  };

  // Arrêter la recherche de transporteurs
  const stopDriverSearch = () => {
    setIsSearchingDrivers(false);
    toast({
      title: "Recherche arrêtée",
      description: "La recherche de transporteurs a été arrêtée.",
    });
  };

  // Envoyer un message
  const sendMessage = () => {
    if (!messageText.trim() || !currentDriverChat) return;

    toast({
      title: "Message envoyé",
      description: "Votre message a été envoyé au transporteur.",
    });

    setMessageText('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Radar de recherche de transporteurs</CardTitle>
            <CardDescription>Recherchez les transporteurs disponibles dans votre zone</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px] relative">
            <ClientRadarMap isActive={isSearchingDrivers} />
            <div className="absolute bottom-4 right-4 flex gap-2">
              {!isSearchingDrivers ? (
                <Button onClick={startDriverSearch}>Démarrer la recherche</Button>
              ) : (
                <Button variant="destructive" onClick={stopDriverSearch}>Arrêter la recherche</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Messagerie</CardTitle>
            <CardDescription>Communiquez avec vos transporteurs</CardDescription>
          </CardHeader>
          <CardContent>
            <MessagingPanel 
              currentChat={currentDriverChat}
              onSelectChat={setCurrentDriverChat}
              messageText={messageText}
              onMessageChange={setMessageText}
              onSendMessage={sendMessage}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientSearch;
