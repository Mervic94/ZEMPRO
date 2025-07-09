import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';
import { 
  Download, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign,
  Target,
  Calendar
} from 'lucide-react';

const AnalyticsReports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');
  const [selectedReport, setSelectedReport] = useState('overview');

  // Mock data for charts
  const salesData = [
    { month: 'Jan', revenue: 2400000, clients: 45, leads: 89 },
    { month: 'Fév', revenue: 2100000, clients: 52, leads: 67 },
    { month: 'Mar', revenue: 2800000, clients: 48, leads: 78 },
    { month: 'Avr', revenue: 3200000, clients: 61, leads: 95 },
    { month: 'Mai', revenue: 2900000, clients: 55, leads: 82 },
    { month: 'Jun', revenue: 3400000, clients: 68, leads: 104 }
  ];

  const customerSegmentData = [
    { name: 'Enterprise', value: 45, color: '#8884d8' },
    { name: 'Premium', value: 35, color: '#82ca9d' },
    { name: 'PME', value: 20, color: '#ffc658' }
  ];

  const conversionData = [
    { stage: 'Prospects', count: 120, percentage: 100 },
    { stage: 'Qualifiés', count: 89, percentage: 74 },
    { stage: 'Propositions', count: 45, percentage: 38 },
    { stage: 'Négociations', count: 23, percentage: 19 },
    { stage: 'Clients', count: 12, percentage: 10 }
  ];

  const performanceData = [
    { member: 'Marie Diabate', clients: 24, revenue: 1200000, conversion: 34 },
    { member: 'Jean Kouame', clients: 19, revenue: 980000, conversion: 28 },
    { member: 'Paul Traore', clients: 16, revenue: 750000, conversion: 22 }
  ];

  const kpiData = [
    { title: 'Chiffre d\'Affaires', value: '3,400,000 FCFA', change: '+12%', trend: 'up' },
    { title: 'Nouveaux Clients', value: '68', change: '+15%', trend: 'up' },
    { title: 'Taux de Conversion', value: '34.5%', change: '-2%', trend: 'down' },
    { title: 'Valeur Panier Moyen', value: '85,000 FCFA', change: '+8%', trend: 'up' }
  ];

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Période" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-week">Cette semaine</SelectItem>
              <SelectItem value="this-month">Ce mois</SelectItem>
              <SelectItem value="last-month">Mois dernier</SelectItem>
              <SelectItem value="this-quarter">Ce trimestre</SelectItem>
              <SelectItem value="this-year">Cette année</SelectItem>
              <SelectItem value="custom">Période personnalisée</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedReport} onValueChange={setSelectedReport}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Type de rapport" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="overview">Vue d'ensemble</SelectItem>
              <SelectItem value="sales">Ventes</SelectItem>
              <SelectItem value="customers">Clients</SelectItem>
              <SelectItem value="performance">Performance équipe</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Exporter PDF
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              {kpi.trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className={`text-xs ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {kpi.change} vs période précédente
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="sales">Ventes</TabsTrigger>
          <TabsTrigger value="customers">Clients</TabsTrigger>
          <TabsTrigger value="funnel">Conversion</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Evolution */}
            <Card>
              <CardHeader>
                <CardTitle>Évolution du Chiffre d'Affaires</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => [`${Number(value).toLocaleString('fr-FR')} FCFA`, 'Revenus']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#8884d8" 
                      fill="#8884d8" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Segments */}
            <Card>
              <CardHeader>
                <CardTitle>Répartition par Segment</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={customerSegmentData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {customerSegmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Team */}
          <Card>
            <CardHeader>
              <CardTitle>Performance de l'Équipe</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performanceData.map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{member.member}</div>
                        <div className="text-sm text-muted-foreground">Commercial</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-8 text-center">
                      <div>
                        <div className="text-2xl font-bold">{member.clients}</div>
                        <div className="text-xs text-muted-foreground">Clients</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">
                          {member.revenue.toLocaleString('fr-FR')}
                        </div>
                        <div className="text-xs text-muted-foreground">FCFA</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{member.conversion}%</div>
                        <div className="text-xs text-muted-foreground">Conversion</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Évolution des Ventes</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    name="Revenus (FCFA)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="clients" 
                    stroke="#82ca9d" 
                    strokeWidth={2}
                    name="Nouveaux clients"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Acquisition de Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="clients" fill="#8884d8" name="Nouveaux clients" />
                  <Bar dataKey="leads" fill="#82ca9d" name="Prospects générés" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="funnel" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Entonnoir de Conversion</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conversionData.map((stage, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium">{stage.stage}</div>
                    <div className="flex-1 relative">
                      <div className="w-full bg-gray-200 rounded-full h-6">
                        <div 
                          className="bg-blue-600 h-6 rounded-full flex items-center justify-center text-white text-sm"
                          style={{ width: `${stage.percentage}%` }}
                        >
                          {stage.count}
                        </div>
                      </div>
                    </div>
                    <div className="w-16 text-sm text-muted-foreground">
                      {stage.percentage}%
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsReports;