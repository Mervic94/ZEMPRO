import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  Filter, 
  Plus, 
  Phone, 
  Mail, 
  Calendar,
  TrendingUp,
  Eye,
  Edit,
  UserCheck
} from 'lucide-react';

const LeadManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Mock data - would come from Supabase
  const leads = [
    {
      id: '1',
      company: 'TechCorp Solutions',
      contact: 'Alice Camara',
      email: 'a.camara@techcorp.ci',
      phone: '+225 01 23 45 67 89',
      source: 'Site Web',
      status: 'Qualification',
      stage: 'Intérêt confirmé',
      score: 85,
      estimatedValue: 500000,
      probability: 75,
      nextAction: 'Appel de suivi',
      nextActionDate: '2024-01-20',
      assignedTo: 'Jean Kouame',
      createdAt: '2024-01-10'
    },
    {
      id: '2',
      company: 'Export International',
      contact: 'Robert Yao',
      email: 'r.yao@export-intl.ci',
      phone: '+225 05 67 89 01 23',
      source: 'Référence',
      status: 'Proposition',
      stage: 'Devis envoyé',
      score: 92,
      estimatedValue: 1200000,
      probability: 60,
      nextAction: 'Négociation',
      nextActionDate: '2024-01-18',
      assignedTo: 'Marie Diabate',
      createdAt: '2024-01-05'
    },
    {
      id: '3',
      company: 'Startup Innovation',
      contact: 'Sarah Kone',
      email: 's.kone@startup-innov.ci',
      phone: '+225 07 89 01 23 45',
      source: 'LinkedIn',
      status: 'Nouveau',
      stage: 'Contact initial',
      score: 45,
      estimatedValue: 200000,
      probability: 25,
      nextAction: 'Premier contact',
      nextActionDate: '2024-01-17',
      assignedTo: 'Paul Traore',
      createdAt: '2024-01-15'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Nouveau':
        return <Badge className="bg-blue-100 text-blue-800">Nouveau</Badge>;
      case 'Qualification':
        return <Badge className="bg-yellow-100 text-yellow-800">Qualification</Badge>;
      case 'Proposition':
        return <Badge className="bg-orange-100 text-orange-800">Proposition</Badge>;
      case 'Négociation':
        return <Badge className="bg-purple-100 text-purple-800">Négociation</Badge>;
      case 'Gagné':
        return <Badge className="bg-green-100 text-green-800">Gagné</Badge>;
      case 'Perdu':
        return <Badge className="bg-red-100 text-red-800">Perdu</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredLeads = leads.filter(lead =>
    lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Prospects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.length}</div>
            <p className="text-xs text-muted-foreground">Ce mois</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Valeur Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {leads.reduce((sum, lead) => sum + lead.estimatedValue, 0).toLocaleString('fr-FR')} FCFA
            </div>
            <p className="text-xs text-muted-foreground">Valeur estimée</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taux de Conversion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34.5%</div>
            <p className="text-xs text-muted-foreground">Ce trimestre</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Prochaines Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">Cette semaine</p>
          </CardContent>
        </Card>
      </div>

      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un prospect..."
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
              Nouveau Prospect
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau prospect</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="lead-company">Entreprise</Label>
                <Input id="lead-company" placeholder="Nom de l'entreprise" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-contact">Contact</Label>
                <Input id="lead-contact" placeholder="Nom du contact" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-email">Email</Label>
                <Input id="lead-email" type="email" placeholder="email@entreprise.ci" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-phone">Téléphone</Label>
                <Input id="lead-phone" placeholder="+225 XX XX XX XX XX" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-source">Source</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Source du prospect" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="website">Site Web</SelectItem>
                    <SelectItem value="referral">Référence</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="phone">Appel entrant</SelectItem>
                    <SelectItem value="event">Événement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-value">Valeur estimée (FCFA)</Label>
                <Input id="lead-value" type="number" placeholder="500000" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="lead-notes">Notes</Label>
                <Textarea id="lead-notes" placeholder="Besoins et observations..." />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Annuler
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>
                Ajouter le prospect
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pipeline Commercial ({filteredLeads.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prospect</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Valeur</TableHead>
                <TableHead>Probabilité</TableHead>
                <TableHead>Prochaine Action</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{lead.company}</div>
                      <div className="text-sm text-muted-foreground">
                        Source: {lead.source}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{lead.contact}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {lead.email}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {lead.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      {getStatusBadge(lead.status)}
                      <div className="text-xs text-muted-foreground mt-1">
                        {lead.stage}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`text-lg font-bold ${getScoreColor(lead.score)}`}>
                        {lead.score}
                      </div>
                      <div className="w-16">
                        <Progress value={lead.score} className="h-2" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">
                      {lead.estimatedValue.toLocaleString('fr-FR')} FCFA
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{lead.probability}%</span>
                      <div className="w-16">
                        <Progress value={lead.probability} className="h-2" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-sm">{lead.nextAction}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(lead.nextActionDate).toLocaleDateString('fr-FR')}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Assigné à: {lead.assignedTo}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <UserCheck className="h-4 w-4" />
                      </Button>
                    </div>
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

export default LeadManagement;