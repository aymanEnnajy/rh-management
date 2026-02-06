import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  Download,
  Plus,
  Euro,
  Calendar,
  Briefcase,
  Gift,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import { mockPayrolls, chartData } from '@/lib/mockData';
import { useAuthStore } from '@/store/authStore';

const COLORS = ['#6366F1', '#EF4444', '#10B981', '#F59E0B'];

export function Payroll() {
  const { user } = useAuthStore();
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isBonusDialogOpen, setIsBonusDialogOpen] = useState(false);

  const [baseSalary, setBaseSalary] = useState(3500);
  const [bonus, setBonus] = useState(0);
  const [absenceDays, setAbsenceDays] = useState(0);

  const isHR = user?.role === 'hr' || user?.role === 'admin';

  const grossSalary = baseSalary + bonus;
  const dailyRate = grossSalary / 21;
  const absenceDeduction = absenceDays * dailyRate;
  const adjustedGross = grossSalary - absenceDeduction;
  const socialCharges = adjustedGross * 0.22;
  const taxableIncome = adjustedGross - socialCharges;
  const incomeTax = taxableIncome * 0.14;
  const netSalary = adjustedGross - socialCharges - incomeTax;

  const currentPayslip = mockPayrolls[0];

  const deductionData = [
    { name: 'Charges sociales', value: currentPayslip.deductions.social },
    { name: 'Impôt sur le revenu', value: currentPayslip.deductions.tax },
    { name: 'Autres', value: currentPayslip.deductions.other },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gestion de la Paie</h1>
          <p className="text-muted-foreground">
            Consultez vos fiches de paie et simulez votre salaire
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setIsSimulatorOpen(true)}>
            <Calculator className="w-4 h-4 mr-2" />
            Simulateur
          </Button>
          {isHR && (
            <Button onClick={() => setIsBonusDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un bonus
            </Button>
          )}
        </div>
      </div>

      {/* Current Month Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-primary/50">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{currentPayslip.month} {currentPayslip.year}</Badge>
                  <Badge variant="outline" className="gap-1">
                    <Sparkles className="w-3 h-3" />
                    Calculé par IA
                  </Badge>
                </div>
                <h2 className="text-4xl font-bold mb-1">
                  {currentPayslip.netSalary.toLocaleString('fr-FR')} €
                </h2>
                <p className="text-muted-foreground">Salaire net à payer</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
                <div>
                  <p className="text-sm text-muted-foreground">Salaire brut</p>
                  <p className="text-xl font-semibold">{currentPayslip.grossSalary.toLocaleString('fr-FR')} €</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bonus/Primes</p>
                  <p className="text-xl font-semibold text-success">+{currentPayslip.bonuses} €</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Déductions</p>
                  <p className="text-xl font-semibold text-destructive">
                    -{(currentPayslip.deductions.tax + currentPayslip.deductions.social + currentPayslip.deductions.other).toLocaleString('fr-FR')} €
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jours travaillés</p>
                  <p className="text-xl font-semibold">{currentPayslip.workingDays}/{currentPayslip.workingDays + currentPayslip.absenceDays}</p>
                </div>
              </div>

              <Button variant="outline" className="flex-shrink-0">
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Salary Evolution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Évolution du salaire</CardTitle>
              <CardDescription>Brut vs Net sur les 6 derniers mois</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData.payroll}>
                    <defs>
                      <linearGradient id="colorGross" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      formatter={(value: number) => `${value.toLocaleString('fr-FR')} €`}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="gross"
                      name="Salaire brut"
                      stroke="#6366F1"
                      fillOpacity={1}
                      fill="url(#colorGross)"
                    />
                    <Area
                      type="monotone"
                      dataKey="net"
                      name="Salaire net"
                      stroke="#10B981"
                      fillOpacity={1}
                      fill="url(#colorNet)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Deductions Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Répartition des déductions</CardTitle>
              <CardDescription>Détail des charges ce mois</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={deductionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {deductionData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => `${value.toLocaleString('fr-FR')} €`}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Payslip History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Historique des fiches de paie</CardTitle>
            <CardDescription>Consultez et téléchargez vos fiches de paie précédentes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium">Période</th>
                    <th className="text-left py-3 px-4 font-medium">Salaire brut</th>
                    <th className="text-left py-3 px-4 font-medium">Bonus</th>
                    <th className="text-left py-3 px-4 font-medium">Déductions</th>
                    <th className="text-left py-3 px-4 font-medium">Salaire net</th>
                    <th className="text-left py-3 px-4 font-medium">Jours</th>
                    <th className="text-right py-3 px-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPayrolls.map((payslip) => (
                    <tr key={payslip.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          {payslip.month} {payslip.year}
                        </div>
                      </td>
                      <td className="py-3 px-4">{payslip.grossSalary.toLocaleString('fr-FR')} €</td>
                      <td className="py-3 px-4">
                        {payslip.bonuses > 0 ? (
                          <span className="text-success">+{payslip.bonuses} €</span>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="py-3 px-4 text-destructive">
                        -{(payslip.deductions.tax + payslip.deductions.social + payslip.deductions.other).toLocaleString('fr-FR')} €
                      </td>
                      <td className="py-3 px-4 font-semibold">{payslip.netSalary.toLocaleString('fr-FR')} €</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4 text-muted-foreground" />
                          {payslip.workingDays}/{payslip.workingDays + payslip.absenceDays}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Salary Simulator Dialog */}
      <Dialog open={isSimulatorOpen} onOpenChange={setIsSimulatorOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Simulateur de salaire IA
            </DialogTitle>
            <DialogDescription>
              Calculez votre salaire net en temps réel avec l'intelligence artificielle
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label>Salaire de base (brut)</Label>
                <div className="relative">
                  <Euro className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="number"
                    value={baseSalary}
                    onChange={(e) => setBaseSalary(Number(e.target.value))}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <Label>Bonus / Primes</Label>
                <div className="relative">
                  <Gift className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="number"
                    value={bonus}
                    onChange={(e) => setBonus(Number(e.target.value))}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <Label>Jours d'absence</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="number"
                    value={absenceDays}
                    onChange={(e) => setAbsenceDays(Number(e.target.value))}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="bg-primary/5 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Calcul intelligent</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  L'IA prend en compte votre historique de paie, les conventions collectives
                  et la législation en vigueur pour un calcul précis.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-xl space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Salaire brut</span>
                  <span className="font-medium">{grossSalary.toLocaleString('fr-FR')} €</span>
                </div>
                <div className="flex justify-between text-destructive">
                  <span className="text-muted-foreground">Absences</span>
                  <span>-{absenceDeduction.toLocaleString('fr-FR')} €</span>
                </div>
                <div className="flex justify-between text-destructive">
                  <span className="text-muted-foreground">Charges sociales (22%)</span>
                  <span>-{socialCharges.toLocaleString('fr-FR')} €</span>
                </div>
                <div className="flex justify-between text-destructive">
                  <span className="text-muted-foreground">Impôt sur le revenu (14%)</span>
                  <span>-{incomeTax.toLocaleString('fr-FR')} €</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold">Salaire net estimé</span>
                  <span className="text-2xl font-bold text-success">{netSalary.toLocaleString('fr-FR')} €</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Taux de charges</span>
                  <span>{((1 - netSalary / adjustedGross) * 100).toFixed(1)}%</span>
                </div>
                <Progress value={(netSalary / adjustedGross) * 100} className="h-2" />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsSimulatorOpen(false)}>
              Fermer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Bonus Dialog (HR only) */}
      <Dialog open={isBonusDialogOpen} onOpenChange={setIsBonusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajouter un bonus/prime</DialogTitle>
            <DialogDescription>
              Attribuez un bonus à un employé
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Employé</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un employé" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Sophie Petit</SelectItem>
                  <SelectItem value="2">Pierre Bernard</SelectItem>
                  <SelectItem value="3">Marie Martin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Type de bonus</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="performance">Prime de performance</SelectItem>
                  <SelectItem value="seniority">Prime d'ancienneté</SelectItem>
                  <SelectItem value="project">Prime de projet</SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Montant</Label>
              <div className="relative">
                <Euro className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="number" placeholder="0" className="pl-10" />
              </div>
            </div>

            <div>
              <Label>Motif</Label>
              <Input placeholder="Précisez le motif du bonus..." />
            </div>

            <div className="bg-yellow-500/10 p-3 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Le bonus sera intégré au prochain calcul de paie et soumis aux cotisations.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsBonusDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsBonusDialogOpen(false)}>
              Attribuer le bonus
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
