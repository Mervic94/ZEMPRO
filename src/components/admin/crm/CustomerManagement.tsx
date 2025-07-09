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
  Filter, 
  MoreVertical, 
  Phone, 
  Mail, 
  MapPin, 
  Building, 
  Calendar,
  Edit,
  Eye,
  Trash2,
  Plus
} from 'lucide-react';

const CustomerManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data - would come from Supabase
  const customers = [
    {
      id: '1',
      name: 'Transport ABC SARL',
      contact: 'Jean Kouassi',
      email: 'j.kouassi@transportabc.ci',
      phone: '+225 01 02 03 04 05',
      address: 'Abidjan, Cocody',
      segment: 'Enterprise',
      status: 'Active',
      lastOrder: '2024-01-15',
      totalRevenue: 2450000,
      rideCount: 156
    },
    {
      id: '2',
      name: 'LogiCorp CI',
      contact: 'Marie Diallo',
      email: 'm.diallo@logicorp.ci',
      phone: '+225 05 06 07 08 09',
      address: 'Abidjan, Plateau',
      segment: 'Premium',
      status: 'Active',
      lastOrder: '2024-01-12',
      totalRevenue: 1850000,
      rideCount: 89
    },
    {
      id: '3',
      name: 'StartupXYZ',
      contact: 'David Kone',
      email: 'd.kone@startupxyz.ci',
      phone: '+225 07 08 09 10 11',
      address: 'Abidjan, Marcory',
      segment: 'SME',
      status: 'Inactive',
      lastOrder: '2023-12-20',
      totalRevenue: 450000,
      rideCount: 23
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Actif</Badge>;
      case 'Inactive':
        return <Badge variant="secondary">Inactif</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getSegmentBadge = (segment: string) => {
    switch (segment) {
      case 'Enterprise':
        return <Badge className="bg-purple-100 text-purple-800">Enterprise</Badge>;
      case 'Premium':
        return <Badge className="bg-blue-100 text-blue-800">Premium</Badge>;
      case 'SME':
        return <Badge className="bg-orange-100 text-orange-800">PME</Badge>;
      default:
        return <Badge variant="outline">{segment}</Badge>;
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouveau Client
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau client</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="company">Nom de l'entreprise</Label>
                <Input id="company" placeholder="Ex: Transport ABC SARL" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Personne de contact</Label>
                <Input id="contact" placeholder="Ex: Jean Kouassi" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="contact@entreprise.ci" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" placeholder="+225 XX XX XX XX XX" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="segment">Segment</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un segment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                    <SelectItem value="sme">PME</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Statut</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="inactive">Inactif</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input id="address" placeholder="Ville, Commune" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Notes sur le client..." />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Annuler
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>
                Ajouter le client
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Customer Table */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Clients ({filteredCustomers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Entreprise</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Segment</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Dernière commande</TableHead>
                <TableHead>CA Total</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {customer.address}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{customer.contact}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {customer.email}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {customer.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getSegmentBadge(customer.segment)}</TableCell>
                  <TableCell>{getStatusBadge(customer.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(customer.lastOrder).toLocaleDateString('fr-FR')}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {customer.totalRevenue.toLocaleString('fr-FR')} FCFA
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {customer.rideCount} courses
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>{customer.name}</DialogTitle>
                        </DialogHeader>
                        <Tabs defaultValue="info" className="w-full">
                          <TabsList>
                            <TabsTrigger value="info">Informations</TabsTrigger>
                            <TabsTrigger value="history">Historique</TabsTrigger>
                            <TabsTrigger value="communications">Communications</TabsTrigger>
                          </TabsList>
                          <TabsContent value="info" className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-lg">Détails du Client</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Building className="h-4 w-4" />
                                    <span>{customer.name}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    <span>{customer.phone}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    <span>{customer.email}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4" />
                                    <span>{customer.address}</span>
                                  </div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-lg">Statistiques</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                  <div className="flex justify-between">
                                    <span>Total des revenus:</span>
                                    <span className="font-medium">
                                      {customer.totalRevenue.toLocaleString('fr-FR')} FCFA
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Nombre de courses:</span>
                                    <span className="font-medium">{customer.rideCount}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Dernière commande:</span>
                                    <span className="font-medium">
                                      {new Date(customer.lastOrder).toLocaleDateString('fr-FR')}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Segment:</span>
                                    {getSegmentBadge(customer.segment)}
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </TabsContent>
                          <TabsContent value="history">
                            <p>Historique des commandes et transactions...</p>
                          </TabsContent>
                          <TabsContent value="communications">
                            <p>Historique des communications...</p>
                          </TabsContent>
                        </Tabs>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerManagement;