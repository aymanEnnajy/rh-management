import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Calendar,
  CreditCard,
  Workflow,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mockCandidates, mockAIInsights, kpiData, chartData } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { TiltCard } from '@/components/ui/TiltCard';

const kpiCards = [
  {
    title: 'Candidats en cours',
    value: kpiData.candidates.value,
    change: kpiData.candidates.change,
    changeType: kpiData.candidates.changeType,
    icon: Users,
    color: 'indigo',
  },
  {
    title: 'Taux d\'absentéisme',
    value: `${kpiData.absenceRate.value}%`,
    change: kpiData.absenceRate.change,
    changeType: kpiData.absenceRate.changeType,
    icon: Calendar,
    color: 'violet',
  },
  {
    title: 'Masse salariale',
    value: `${(kpiData.payroll.value / 1000).toFixed(0)}k€`,
    change: kpiData.payroll.change,
    changeType: kpiData.payroll.changeType,
    icon: CreditCard,
    color: 'amber',
  },
  {
    title: 'Processus actifs',
    value: kpiData.workflows.value,
    change: kpiData.workflows.change,
    changeType: kpiData.workflows.changeType,
    icon: Workflow,
    color: 'emerald',
  },
];

const getChangeIcon = (type: string) => {
  switch (type) {
    case 'increase':
      return <TrendingUp className="w-4 h-4" />;
    case 'decrease':
      return <TrendingDown className="w-4 h-4" />;
    default:
      return <Minus className="w-4 h-4" />;
  }
};

const getChangeColor = (type: string) => {
  switch (type) {
    case 'increase':
      return 'text-success';
    case 'decrease':
      return 'text-destructive';
    default:
      return 'text-muted-foreground';
  }
};

const getInsightIcon = (type: string) => {
  switch (type) {
    case 'success':
      return <CheckCircle2 className="w-5 h-5 text-success" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-warning" />;
    case 'recommendation':
      return <Sparkles className="w-5 h-5 text-primary" />;
    default:
      return <Info className="w-5 h-5 text-info" />;
  }
};

const COLORS = ['#6366F1', '#EF4444', '#10B981', '#F59E0B'];

export function Dashboard() {
  const [animatedValues, setAnimatedValues] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const targets = [
      kpiData.candidates.value,
      kpiData.absenceRate.value,
      kpiData.payroll.value / 1000,
      kpiData.workflows.value,
    ];

    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues(targets.map(target => target * easeOut));

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-gradient pb-2">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Vue d'ensemble de votre activité RH
          </p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2"
        >
          <Badge variant="secondary" className="gap-2 px-3 py-1.5 glass shadow-sm">
            <Clock className="w-4 h-4 text-primary animate-pulse" />
            <span className="font-medium">
              {new Date().toLocaleDateString('fr-FR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </span>
          </Badge>
        </motion.div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: index * 0.1
            }}
          >
            <TiltCard>
              <Card className="glass group cursor-pointer overflow-hidden border-none shadow-indigo-500/5 hover:shadow-indigo-500/10 transition-all duration-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className={cn(
                      'w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner',
                      `bg-${kpi.color}-500/10`
                    )}>
                      <kpi.icon className={cn('w-7 h-7', `text-${kpi.color}-500`)} />
                    </div>
                    <div className={cn(
                      'flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/50 backdrop-blur-md text-xs font-bold shadow-sm',
                      getChangeColor(kpi.changeType)
                    )}>
                      {getChangeIcon(kpi.changeType)}
                      <span>
                        {kpi.change > 0 ? '+' : ''}
                        {kpi.change}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <p className="text-3xl font-black tracking-tight">
                      {index === 1
                        ? `${animatedValues[index].toFixed(1)}%`
                        : index === 2
                          ? `${animatedValues[index].toFixed(0)}k€`
                          : Math.round(animatedValues[index])
                      }
                    </p>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mt-1">{kpi.title}</p>
                  </div>
                  {/* Decorative element */}
                  <div className={cn(
                    "absolute -bottom-6 -right-6 w-24 h-24 blur-3xl rounded-full opacity-20 transition-opacity duration-500 group-hover:opacity-40",
                    `bg-${kpi.color}-500`
                  )} />
                </CardContent>
              </Card>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recruitment Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <TiltCard intensity={5}>
            <Card className="glass h-full border-none shadow-xl overflow-hidden group">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold">Évolution des recrutements</CardTitle>
                    <CardDescription>Candidats et embauches sur 6 mois</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10 hover:text-primary transition-all group/btn">
                    <Link to="/recruitment" className="flex items-center gap-1">
                      Voir tout
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-72 mt-4 transition-transform duration-500 group-hover:scale-[1.02]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData.recruitment}>
                      <defs>
                        <linearGradient id="colorCandidates" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorHired" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted/30" vertical={false} />
                      <XAxis
                        dataKey="month"
                        className="text-xs font-medium"
                        axisLine={false}
                        tickLine={false}
                        dy={10}
                      />
                      <YAxis
                        className="text-xs font-medium"
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                          backdropFilter: 'blur(8px)',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        }}
                      />
                      <Legend verticalAlign="top" height={36} iconType="circle" />
                      <Area
                        type="monotone"
                        dataKey="candidates"
                        name="Candidats"
                        stroke="#6366F1"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorCandidates)"
                      />
                      <Area
                        type="monotone"
                        dataKey="hired"
                        name="Embauchés"
                        stroke="#10B981"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorHired)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </motion.div>

        {/* Absences Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <TiltCard intensity={5}>
            <Card className="glass h-full border-none shadow-xl overflow-hidden group">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold">Répartition des absences</CardTitle>
                    <CardDescription>Par type d'absence ce mois</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10 hover:text-primary transition-all group/btn">
                    <Link to="/absences" className="flex items-center gap-1">
                      Voir tout
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-72 mt-4 flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.05]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData.absences}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={8}
                        dataKey="value"
                        animationBegin={500}
                        animationDuration={1500}
                      >
                        {chartData.absences.map((_entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                            strokeWidth={0}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                          backdropFilter: 'blur(8px)',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        }}
                      />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="lg:col-span-2"
        >
          <Card className="glass border-none shadow-xl overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 animate-float">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Insights IA</CardTitle>
                </div>
                <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10">
                  <Link to="/analytics" className="flex items-center gap-1">
                    Voir tout
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <CardDescription className="text-base">
                Recommandations et analyses basées sur vos données
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockAIInsights.slice(0, 4).map((insight) => (
                  <motion.div
                    key={insight.id}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-background/40 border border-border/50 hover:bg-background/60 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="mt-1 p-2 rounded-xl bg-white/50 dark:bg-slate-800/50 shadow-sm transition-transform duration-300 group-hover:rotate-12">
                      {getInsightIcon(insight.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1 text-foreground">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {insight.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="glass border-none shadow-xl h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Activité récente</CardTitle>
              <CardDescription>Dernières actions sur la plateforme</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-5">
                {mockCandidates.slice(0, 5).map((candidate) => (
                  <motion.div
                    key={candidate.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4 group cursor-default"
                  >
                    <div className="relative">
                      <Avatar className="w-12 h-12 shadow-md border-2 border-background ring-2 ring-primary/20 transition-transform group-hover:scale-110">
                        <AvatarFallback className="bg-gradient-primary text-white text-sm font-bold">
                          {candidate.firstName[0]}{candidate.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-success border-2 border-background" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate text-foreground group-hover:text-primary transition-colors">
                        {candidate.firstName} {candidate.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate italic">
                        Poste: {candidate.position}
                      </p>
                    </div>
                    <Badge
                      className={cn(
                        "text-[10px] uppercase tracking-wider px-2 py-0.5 font-bold shadow-sm transition-all group-hover:scale-105",
                        candidate.status === 'hired' ? 'bg-success hover:bg-success' :
                          candidate.status === 'rejected' ? 'bg-destructive hover:bg-destructive' :
                            'bg-secondary text-secondary-foreground hover:bg-secondary'
                      )}
                    >
                      {candidate.status}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
