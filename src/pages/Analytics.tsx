import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Target,
  Users,
  Calendar,
  CreditCard,
  RefreshCw,
  Download,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { mockAIInsights, chartData } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const performanceData = [
  { subject: 'Productivité', A: 85, B: 78, fullMark: 100 },
  { subject: 'Engagement', A: 92, B: 85, fullMark: 100 },
  { subject: 'Collaboration', A: 88, B: 82, fullMark: 100 },
  { subject: 'Innovation', A: 75, B: 70, fullMark: 100 },
  { subject: 'Leadership', A: 80, B: 75, fullMark: 100 },
  { subject: 'Communication', A: 90, B: 88, fullMark: 100 },
];

const predictions = [
  {
    id: '1',
    title: 'Turnover prévu',
    value: '12%',
    trend: 'up',
    description: 'Augmentation prévue sur les 3 prochains mois',
    confidence: 78,
  },
  {
    id: '2',
    title: 'Besoins de recrutement',
    value: '5 postes',
    trend: 'neutral',
    description: 'Basé sur la croissance projetée',
    confidence: 85,
  },
  {
    id: '3',
    title: 'Budget RH prévisionnel',
    value: '+8%',
    trend: 'up',
    description: 'Augmentation de la masse salariale',
    confidence: 72,
  },
];

const getInsightIcon = (type: string) => {
  switch (type) {
    case 'success':
      return <CheckCircle2 className="w-5 h-5 text-success" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-warning" />;
    case 'recommendation':
      return <Lightbulb className="w-5 h-5 text-primary" />;
    default:
      return <Sparkles className="w-5 h-5 text-info" />;
  }
};

const getInsightBg = (type: string) => {
  switch (type) {
    case 'success':
      return 'bg-success/10 border-success/20';
    case 'warning':
      return 'bg-warning/10 border-warning/20';
    case 'recommendation':
      return 'bg-primary/10 border-primary/20';
    default:
      return 'bg-info/10 border-info/20';
  }
};

export function Analytics() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateInsights = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Analytics IA</h1>
          <p className="text-muted-foreground">
            Insights et prédictions basés sur l'intelligence artificielle
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleGenerateInsights} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <Brain className="w-4 h-4 mr-2" />
                Générer des insights
              </>
            )}
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* AI Status Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-primary/50 bg-gradient-to-r from-primary/5 to-violet-500/5">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-background">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">IA Active</h3>
                  <p className="text-muted-foreground">Analyse en temps réel de vos données RH</p>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">2.4M</p>
                  <p className="text-xs text-muted-foreground">Données analysées</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">94%</p>
                  <p className="text-xs text-muted-foreground">Précision des prédictions</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-xs text-muted-foreground">Insights générés</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Predictions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {predictions.map((prediction, index) => (
          <motion.div
            key={prediction.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-sm text-muted-foreground">{prediction.title}</p>
                  <Badge variant="outline" className="gap-1">
                    <Target className="w-3 h-3" />
                    {prediction.confidence}% confiance
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-3xl font-bold">{prediction.value}</p>
                  {prediction.trend === 'up' && <TrendingUp className="w-5 h-5 text-success" />}
                  {prediction.trend === 'down' && <TrendingDown className="w-5 h-5 text-destructive" />}
                </div>
                <p className="text-sm text-muted-foreground">{prediction.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tabs for different analytics */}
      <Tabs defaultValue="insights" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto">
          <TabsTrigger value="insights">Insights</TabsTrigger>
          <TabsTrigger value="recruitment">Recrutement</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="predictions">Prédictions</TabsTrigger>
        </TabsList>

        {/* Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockAIInsights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className={cn('border', getInsightBg(insight.type))}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5">{getInsightIcon(insight.type)}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{insight.title}</h4>
                          <Badge variant="secondary" className="text-xs capitalize">
                            {insight.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(insight.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Recruitment Tab */}
        <TabsContent value="recruitment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Évolution des recrutements</CardTitle>
                <CardDescription>Candidats vs embauches sur 6 mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData.recruitment}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="candidates"
                        name="Candidats"
                        stroke="#6366F1"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="hired"
                        name="Embauchés"
                        stroke="#10B981"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Taux de conversion</CardTitle>
                <CardDescription>Performance du pipeline de recrutement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Screening → Entretien</span>
                      <span className="text-sm font-medium">65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Entretien → Offre</span>
                      <span className="text-sm font-medium">42%</span>
                    </div>
                    <Progress value={42} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Offre → Embauche</span>
                      <span className="text-sm font-medium">88%</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Global</span>
                      <span className="text-sm font-medium">24%</span>
                    </div>
                    <Progress value={24} className="h-2" />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm">Recommandation IA</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Le taux de conversion au stade entretien est sous la moyenne du secteur (55%).
                    Envisagez d'affiner vos critères de présélection.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Radar de compétences</CardTitle>
                <CardDescription>Comparaison équipe vs moyenne entreprise</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={performanceData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" className="text-xs" />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} className="text-xs" />
                      <Radar
                        name="Équipe"
                        dataKey="A"
                        stroke="#6366F1"
                        fill="#6366F1"
                        fillOpacity={0.3}
                      />
                      <Radar
                        name="Moyenne"
                        dataKey="B"
                        stroke="#10B981"
                        fill="#10B981"
                        fillOpacity={0.3}
                      />
                      <Legend />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Indicateurs clés</CardTitle>
                <CardDescription>Performance globale de l'équipe</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <Users className="w-5 h-5 text-green-500" />
                      </div>
                      <div>
                        <p className="font-medium">Satisfaction employés</p>
                        <p className="text-sm text-muted-foreground">Basé sur les enquêtes</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">4.2/5</p>
                      <p className="text-sm text-success">+0.3 vs N-1</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Target className="w-5 h-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-medium">Objectifs atteints</p>
                        <p className="text-sm text-muted-foreground">Taux de réalisation</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">87%</p>
                      <p className="text-sm text-success">+5% vs N-1</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-violet-500" />
                      </div>
                      <div>
                        <p className="font-medium">Taux d'absentéisme</p>
                        <p className="text-sm text-muted-foreground">Jours d'absence / mois</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">4.2%</p>
                      <p className="text-sm text-success">-0.8% vs N-1</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <p className="font-medium">Coût par employé</p>
                        <p className="text-sm text-muted-foreground">Moyenne mensuelle</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">4,850€</p>
                      <p className="text-sm text-destructive">+2% vs N-1</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Prévisions RH</CardTitle>
                  <CardDescription>Projections basées sur l'analyse IA</CardDescription>
                </div>
                <Badge variant="outline" className="gap-1">
                  <Brain className="w-3 h-3" />
                  IA Générative
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 border border-border rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Besoins en recrutement</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Basé sur la croissance projetée et le turnover anticipé, l'IA recommande
                        d'ouvrir 5 nouveaux postes dans les 3 prochains mois :
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">2 Développeurs Full Stack</Badge>
                        <Badge variant="secondary">1 Product Owner</Badge>
                        <Badge variant="secondary">1 UX Designer</Badge>
                        <Badge variant="secondary">1 DevOps</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border border-border rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-warning" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Risque de turnover</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        L'analyse des signaux faibles identifie 3 employés à risque de départ
                        dans les 6 prochains mois :
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-muted rounded-lg">
                          <span className="text-sm">Département Marketing</span>
                          <Badge variant="destructive">Risque élevé (78%)</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted rounded-lg">
                          <span className="text-sm">Département Technique</span>
                          <Badge variant="secondary">Risque modéré (45%)</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border border-border rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-success" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Opportunités d'optimisation</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        L'IA a identifié plusieurs leviers d'optimisation pour réduire les coûts
                        et améliorer la productivité :
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          Automatisation des processus de paie : économie estimée 25h/mois
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          Télétravail partiel : réduction des coûts immobiliers de 15%
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          Formation interne : augmentation de la rétention de 20%
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
