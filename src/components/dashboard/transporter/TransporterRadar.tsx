
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { TransporteurRadarMap } from '@/components/maps/TransporteurRadarMap';
import { MessagingPanel } from '@/components/messaging/MessagingPanel';

const TransporterRadar = () => {
  const [isRadarActive, setIsRadarActive] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [currentClientChat, setCurrentClientChat] = useState(null);

  // Toggle radar status
  const toggleRadar = () => {
    setIsRadarActive(!isRadarActive);
    toast({
      title: isRadarActive ? "Radar désactivé" : "Radar activé",
      description: isRadarActive ? "Vous ne recevrez plus de demandes de clients." : "Vous recevrez des demandes de clients à proximité.",
    });
  };

  // Envoyer un message
  const sendMessage = () => {
    if (!messageText.trim() || !currentClientChat) return;

    toast({
      title: "Message envoyé",
      description: "Votre message a été envoyé au client.",
    });

    setMessageText('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Radar de clients</CardTitle>
            <CardDescription>Recevez des demandes de clients à proximité</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px] relative">
            <TransporteurRadarMap isActive={isRadarActive} />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <Button 
                variant={isRadarActive ? "destructive" : "default"} 
                onClick={toggleRadar}
              >
                {isRadarActive ? "Désactiver le radar" : "Activer le radar"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Messagerie</CardTitle>
            <CardDescription>Communiquez avec vos clients</CardDescription>
          </CardHeader>
          <CardContent>
            <MessagingPanel 
              currentChat={currentClientChat}
              onSelectChat={setCurrentClientChat}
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

export default TransporterRadar;
