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
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, 
  Plus, 
  Calendar, 
  User,
  Clock,
  AlertCircle,
  CheckCircle2,
  Filter,
  Edit,
  Trash2
} from 'lucide-react';

const TaskManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);

  // Mock data - would come from Supabase
  const tasks = [
    {
      id: '1',
      title: 'Appel de suivi - Transport ABC',
      description: 'Contacter le client pour le suivi du devis transport marchandises',
      priority: 'High',
      status: 'In Progress',
      assignedTo: 'Marie Diabate',
      customer: 'Transport ABC SARL',
      dueDate: '2024-01-18',
      createdAt: '2024-01-15',
      type: 'call'
    },
    {
      id: '2',
      title: 'Envoyer devis - LogiCorp CI',
      description: 'Préparer et envoyer le devis personnalisé pour le transport express',
      priority: 'Medium',
      status: 'To Do',
      assignedTo: 'Jean Kouame',
      customer: 'LogiCorp CI',
      dueDate: '2024-01-19',
      createdAt: '2024-01-15',
      type: 'email'
    },
    {
      id: '3',
      title: 'Visite client - StartupXYZ',
      description: 'Rendez-vous commercial pour présenter nos services logistiques',
      priority: 'High',
      status: 'Scheduled',
      assignedTo: 'Paul Traore',
      customer: 'StartupXYZ',
      dueDate: '2024-01-20',
      createdAt: '2024-01-14',
      type: 'meeting'
    },
    {
      id: '4',
      title: 'Relance paiement facture #123',
      description: 'Relancer le client pour le paiement de la facture en retard',
      priority: 'Low',
      status: 'Completed',
      assignedTo: 'Marie Diabate',
      customer: 'Export International',
      dueDate: '2024-01-16',
      createdAt: '2024-01-10',
      type: 'administrative'
    }
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800">Urgent</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Moyen</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800">Faible</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'To Do':
        return <Badge variant="outline">À faire</Badge>;
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800">En cours</Badge>;
      case 'Scheduled':
        return <Badge className="bg-purple-100 text-purple-800">Planifié</Badge>;
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800">Terminé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'High':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'Medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'Low':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && tasks.find(t => t.dueDate === dueDate)?.status !== 'Completed';
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPriority = selectedPriority === 'all' || task.priority === selectedPriority;
    const matchesStatus = selectedStatus === 'all' || task.status === selectedStatus;
    
    return matchesSearch && matchesPriority && matchesStatus;
  });

  // Statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const overdueTasks = tasks.filter(t => isOverdue(t.dueDate)).length;
  const todayTasks = tasks.filter(t => t.dueDate === new Date().toISOString().split('T')[0]).length;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Tâches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasks}</div>
            <p className="text-xs text-muted-foreground">Toutes les tâches</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Terminées</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
            <p className="text-xs text-muted-foreground">
              {totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}% du total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">En Retard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueTasks}</div>
            <p className="text-xs text-muted-foreground">Nécessitent attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Aujourd'hui</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{todayTasks}</div>
            <p className="text-xs text-muted-foreground">À faire aujourd'hui</p>
          </CardContent>
        </Card>
      </div>

      {/* Header with filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher une tâche..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedPriority} onValueChange={setSelectedPriority}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Priorité" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes</SelectItem>
              <SelectItem value="High">Urgent</SelectItem>
              <SelectItem value="Medium">Moyen</SelectItem>
              <SelectItem value="Low">Faible</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="To Do">À faire</SelectItem>
              <SelectItem value="In Progress">En cours</SelectItem>
              <SelectItem value="Scheduled">Planifié</SelectItem>
              <SelectItem value="Completed">Terminé</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Dialog open={isNewTaskOpen} onOpenChange={setIsNewTaskOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle Tâche
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle tâche</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="task-title">Titre de la tâche</Label>
                <Input id="task-title" placeholder="Ex: Appel de suivi client" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="task-description">Description</Label>
                <Textarea 
                  id="task-description" 
                  placeholder="Détails de la tâche..."
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="task-priority">Priorité</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner la priorité" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="High">Urgent</SelectItem>
                      <SelectItem value="Medium">Moyen</SelectItem>
                      <SelectItem value="Low">Faible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="task-type">Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Type de tâche" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="call">Appel</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="meeting">Rendez-vous</SelectItem>
                      <SelectItem value="administrative">Administratif</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="task-assigned">Assigné à</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une personne" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="marie">Marie Diabate</SelectItem>
                      <SelectItem value="jean">Jean Kouame</SelectItem>
                      <SelectItem value="paul">Paul Traore</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="task-due">Date d'échéance</Label>
                  <Input id="task-due" type="date" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="task-customer">Client</Label>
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
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsNewTaskOpen(false)}>
                Annuler
              </Button>
              <Button onClick={() => setIsNewTaskOpen(false)}>
                Créer la tâche
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tasks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Tâches ({filteredTasks.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Tâche</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Priorité</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Assigné à</TableHead>
                <TableHead>Échéance</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow 
                  key={task.id} 
                  className={isOverdue(task.dueDate) && task.status !== 'Completed' ? 'bg-red-50' : ''}
                >
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        {getPriorityIcon(task.priority)}
                        {task.title}
                      </div>
                      <div className="text-sm text-muted-foreground line-clamp-2">
                        {task.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{task.customer}</div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(task.priority)}</TableCell>
                  <TableCell>{getStatusBadge(task.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {task.assignedTo}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 ${isOverdue(task.dueDate) && task.status !== 'Completed' ? 'text-red-600' : ''}`}>
                      <Calendar className="h-3 w-3" />
                      {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                      {isOverdue(task.dueDate) && task.status !== 'Completed' && (
                        <AlertCircle className="h-3 w-3 text-red-500" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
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

export default TaskManagement;