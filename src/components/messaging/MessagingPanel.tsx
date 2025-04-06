
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Phone, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'other';
  timestamp: Date;
}

interface Chat {
  id: number;
  name: string;
  lastMessage: string;
  unread: number;
  avatar?: string;
  phone: string;
  messages: Message[];
}

interface MessagingPanelProps {
  currentChat: Chat | null;
  onSelectChat: (chat: Chat | null) => void;
  messageText: string;
  onMessageChange: (text: string) => void;
  onSendMessage: () => void;
}

export const MessagingPanel: React.FC<MessagingPanelProps> = ({
  currentChat,
  onSelectChat,
  messageText,
  onMessageChange,
  onSendMessage
}) => {
  // Chats fictifs pour la démo
  const [chats] = useState<Chat[]>([
    {
      id: 1,
      name: 'Paul Kouamé',
      lastMessage: 'Je serai là dans 5 minutes',
      unread: 2,
      phone: '+225 07 01 23 45 67',
      messages: [
        { id: 1, text: 'Bonjour, je suis prêt pour la course', sender: 'other', timestamp: new Date(Date.now() - 3600000) },
        { id: 2, text: 'Parfait, je vous attends', sender: 'user', timestamp: new Date(Date.now() - 3500000) },
        { id: 3, text: 'Je serai là dans 5 minutes', sender: 'other', timestamp: new Date(Date.now() - 3000000) },
      ]
    },
    {
      id: 2,
      name: 'Marie Touré',
      lastMessage: 'Merci pour la course',
      unread: 0,
      phone: '+225 05 95 78 32 10',
      messages: [
        { id: 1, text: 'Bonjour, je suis en route', sender: 'other', timestamp: new Date(Date.now() - 86400000) },
        { id: 2, text: 'D\'accord, je vous attends', sender: 'user', timestamp: new Date(Date.now() - 86000000) },
        { id: 3, text: 'Je suis arrivé', sender: 'other', timestamp: new Date(Date.now() - 85000000) },
        { id: 4, text: 'J\'arrive tout de suite', sender: 'user', timestamp: new Date(Date.now() - 84000000) },
        { id: 5, text: 'Merci pour la course', sender: 'other', timestamp: new Date(Date.now() - 80000000) },
      ]
    }
  ]);

  // Format timestamp
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  // Si aucun chat n'est sélectionné, afficher la liste des chats
  if (!currentChat) {
    return (
      <div className="h-full flex flex-col">
        <div className="mb-4">
          <Input placeholder="Rechercher une conversation..." className="mb-3" />
        </div>
        
        {chats.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MessageCircle className="mx-auto h-8 w-8 mb-2 opacity-50" />
              <p>Aucune conversation</p>
            </div>
          </div>
        ) : (
          <ScrollArea className="flex-1 pr-4 -mr-4">
            <div className="space-y-2">
              {chats.map((chat) => (
                <div 
                  key={chat.id}
                  className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-100 cursor-pointer"
                  onClick={() => onSelectChat(chat)}
                >
                  <div className="relative w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                    {chat.avatar ? (
                      <img src={chat.avatar} alt={chat.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <span>{chat.name.charAt(0)}</span>
                    )}
                    {chat.unread > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <p className="font-medium truncate">{chat.name}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(Date.now() - Math.random() * 86400000).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}
                      </p>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    );
  }

  // Afficher la conversation sélectionnée
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between pb-3 border-b mb-3">
        <div className="flex items-center gap-2">
          <button 
            className="text-gray-500 hover:text-gray-700"
            onClick={() => onSelectChat(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
              {currentChat.avatar ? (
                <img src={currentChat.avatar} alt={currentChat.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                <span>{currentChat.name.charAt(0)}</span>
              )}
            </div>
            <div>
              <p className="font-medium">{currentChat.name}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-700">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-700">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="bg-gray-100 p-2 mb-3 rounded">
        <div className="text-sm flex gap-2">
          <span className="font-medium">Tél:</span>
          <span>{currentChat.phone}</span>
        </div>
      </div>

      <ScrollArea className="flex-1 pr-4 -mr-4 mb-3">
        <div className="space-y-3">
          {currentChat.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-right text-xs mt-1 opacity-70">
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <div className="flex gap-2">
        <Textarea
          placeholder="Votre message..."
          value={messageText}
          onChange={(e) => onMessageChange(e.target.value)}
          className="resize-none min-h-[6rem]"
        />
        <Button 
          className="self-end"
          disabled={!messageText.trim()}
          onClick={onSendMessage}
        >
          Envoyer
        </Button>
      </div>
    </div>
  );
};
