import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  MessageSquare,
  Calendar,
  Send,
  User,
  Clock,
  Filter
} from 'lucide-react';

const CommunicationCenter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('communications');
  const [isNewCommunicationOpen, setIsNewCommunicationOpen] = useState(false);

  // Mock data - would come from Supabase
  const communications = [
    {
      id: '1',
      type: 'email',
      subject: 'Devis transport marchandises',
      customer: 'Transport ABC SARL',
      contact: 'Jean Kouassi',
      direction: 'outbound',
      status: 'sent',
      createdAt: '2024-01-15 14:30',
      assignedTo: 'Marie Diabate'
    },
    {
      id: '2',
      type: 'phone',
      subject: 'Suivi commande #1234',
      customer: 'LogiCorp CI',
      contact: 'Marie Diallo',
      direction: 'inbound',
      status: 'completed',
      createdAt: '2024-01-15 10:15',
      assignedTo: 'Jean Kouame'
    },
    {
      id: '3',
      type: 'sms',
      subject: 'Confirmation livraison',
      customer: 'StartupXYZ',
      contact: 'David Kone',
      direction: 'outbound',
      status: 'delivered',
      createdAt: '2024-01-14 16:45',
      assignedTo: 'Paul Traore'
    }
  ];

  const templates = [
    {
      id: '1',
      name: 'Devis Standard',
      type: 'email',
      subject: 'Votre devis transport - ZEMPRO',
      content: 'Bonjour,\n\nVeuillez trouver ci-joint votre devis pour...'
    },
    {
      id: '2',
      name: 'Confirmation Livraison',
      type: 'sms',
      subject: 'Livraison confirmée',
      content: 'Votre livraison est confirmée pour le {date} à {heure}. Suivi: {tracking}'
    },
    {
      id: '3',
      name: 'Relance Client',
      type: 'email',
      subject: 'Suivi de votre demande',
      content: 'Bonjour,\n\nNous revenons vers vous concernant...'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return <Mail className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      case 'sms':
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sent':
        return <Badge className="bg-blue-100 text-blue-800">Envoyé</Badge>;
      case 'delivered':
        return <Badge className="bg-green-100 text-green-800">Livré</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Terminé</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Échoué</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getDirectionBadge = (direction: string) => {
    return direction === 'inbound' ? 
      <Badge variant="outline">Entrant</Badge> : 
      <Badge variant="secondary">Sortant</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Communications Aujourd'hui</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+15% vs hier</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Emails Envoyés</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">Cette semaine</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Appels Effectués</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">Cette semaine</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taux de Réponse</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">67%</div>
            <p className="text-xs text-muted-foreground">Emails</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList>
          <TabsTrigger value="communications">Communications</TabsTrigger>
          <TabsTrigger value="templates">Modèles</TabsTrigger>
          <TabsTrigger value="campaigns">Campagnes</TabsTrigger>
        </TabsList>

        <TabsContent value="communications" className="space-y-4">
          {/* Header with actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="flex-1 flex gap-2">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher une communication..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            
            <Dialog open={isNewCommunicationOpen} onOpenChange={setIsNewCommunicationOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nouvelle Communication
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Nouvelle Communication</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="comm-type">Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Type de communication" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Appel</SelectItem>
                          <SelectItem value="sms">SMS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="comm-customer">Client</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un client" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="transport-abc">Transport ABC SARL</SelectItem>
                          <SelectItem value="logicorp">LogiCorp CI</SelectItem>
                          <SelectItem value="startup-xyz">StartupXYZ</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="comm-subject">Sujet</Label>
                    <Input id="comm-subject" placeholder="Sujet de la communication" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="comm-content">Message</Label>
                    <Textarea 
                      id="comm-content" 
                      placeholder="Contenu du message..."
                      rows={6}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="comm-template">Modèle</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Utiliser un modèle" />
                        </SelectTrigger>
                        <SelectContent>
                          {templates.map((template) => (
                            <SelectItem key={template.id} value={template.id}>
                              {template.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="comm-scheduled">Programmer</Label>
                      <Input id="comm-scheduled" type="datetime-local" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsNewCommunicationOpen(false)}>
                    Annuler
                  </Button>
                  <Button onClick={() => setIsNewCommunicationOpen(false)}>
                    <Send className="h-4 w-4 mr-2" />
                    Envoyer
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Communications Table */}
          <Card>
            <CardHeader>
              <CardTitle>Historique des Communications</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Sujet</TableHead>
                    <TableHead>Client/Contact</TableHead>
                    <TableHead>Direction</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Assigné à</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {communications.map((comm) => (
                    <TableRow key={comm.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(comm.type)}
                          <span className="capitalize">{comm.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{comm.subject}</div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{comm.customer}</div>
                          <div className="text-sm text-muted-foreground">{comm.contact}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getDirectionBadge(comm.direction)}</TableCell>
                      <TableCell>{getStatusBadge(comm.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {comm.createdAt}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {comm.assignedTo}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Modèles de Communication</h3>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouveau Modèle
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => (
              <Card key={template.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {getTypeIcon(template.type)}
                    {template.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm font-medium">Sujet:</span>
                      <p className="text-sm text-muted-foreground">{template.subject}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium">Aperçu:</span>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {template.content}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm">Modifier</Button>
                    <Button size="sm">Utiliser</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="campaigns">
          <Card>
            <CardHeader>
              <CardTitle>Campagnes de Communication</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Les campagnes de communication seront bientôt disponibles
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunicationCenter;