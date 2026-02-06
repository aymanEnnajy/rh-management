import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Plus,
  CheckCircle2,
  XCircle,
  Clock3,
  QrCode,
  MapPin,
  Briefcase,
  Heart,
  GraduationCap,
  Home,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockAbsences } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const absenceTypes = {
  vacation: { label: 'Congés', icon: Briefcase, color: 'bg-blue-500', remaining: 15 },
  sick: { label: 'Maladie', icon: Heart, color: 'bg-red-500', remaining: null },
  remote: { label: 'Télétravail', icon: Home, color: 'bg-green-500', remaining: 10 },
  training: { label: 'Formation', icon: GraduationCap, color: 'bg-purple-500', remaining: 5 },
  other: { label: 'Autre', icon: Clock3, color: 'bg-gray-500', remaining: null },
};

const statusConfig = {
  pending: { label: 'En attente', color: 'bg-yellow-500', icon: Clock3 },
  approved: { label: 'Approuvé', color: 'bg-green-500', icon: CheckCircle2 },
  rejected: { label: 'Refusé', color: 'bg-red-500', icon: XCircle },
};

export function Absences() {
  const [absences] = useState(mockAbsences);
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
  const [isQRDialogOpen, setIsQRDialogOpen] = useState(false);
  const [qrValue, setQrValue] = useState('');
  const [timeLeft, setTimeLeft] = useState(3600);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    const generateQR = () => {
      const today = new Date().toISOString().split('T')[0];
      const token = `${today}-${Math.random().toString(36).substring(7)}`;
      setQrValue(`jobintech://attendance/${token}`);
      setTimeLeft(3600);
    };

    generateQR();
    const interval = setInterval(generateQR, 3600000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isDateInAbsence = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return absences.find(absence => {
      const start = new Date(absence.startDate);
      const end = new Date(absence.endDate);
      const current = new Date(dateStr);
      return current >= start && current <= end;
    });
  };

  const getAbsenceTypeForDate = (day: number) => {
    const absence = isDateInAbsence(day);
    return absence ? absence.type : null;
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay === 0 ? 6 : firstDay - 1 }, (_, i) => i);

  const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Absences</h1>
          <p className="text-muted-foreground">
            Suivez vos congés et pointez avec le QR Code
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setIsQRDialogOpen(true)}>
            <QrCode className="w-4 h-4 mr-2" />
            Mon QR Code
          </Button>
          <Button onClick={() => setIsRequestDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle demande
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(absenceTypes).map(([type, config], index) => (
          config.remaining !== null && (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', config.color)}>
                      <config.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-2xl font-bold">{config.remaining}</span>
                  </div>
                  <p className="font-medium">{config.label}</p>
                  <p className="text-sm text-muted-foreground">jours restants</p>
                  <Progress value={(config.remaining / 25) * 100} className="mt-3 h-1.5" />
                </CardContent>
              </Card>
            </motion.div>
          )
        ))}
      </div>

      {/* Calendar and Recent Absences */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Calendrier</CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                  >
                    ←
                  </Button>
                  <span className="font-medium min-w-[140px] text-center">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                  >
                    →
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
                {emptyDays.map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {days.map((day) => {
                  const absenceType = getAbsenceTypeForDate(day);
                  const isToday = new Date().getDate() === day && 
                    new Date().getMonth() === currentMonth.getMonth() &&
                    new Date().getFullYear() === currentMonth.getFullYear();

                  return (
                    <div
                      key={day}
                      className={cn(
                        'aspect-square flex items-center justify-center rounded-lg text-sm cursor-pointer transition-colors',
                        isToday && 'ring-2 ring-primary',
                        absenceType && absenceTypes[absenceType as keyof typeof absenceTypes].color,
                        absenceType ? 'text-white' : 'hover:bg-muted'
                      )}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border">
                {Object.entries(absenceTypes).map(([type, config]) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className={cn('w-3 h-3 rounded', config.color)} />
                    <span className="text-sm text-muted-foreground">{config.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Absences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Demandes récentes</CardTitle>
              <CardDescription>Historique de vos demandes d'absence</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {absences.map((absence) => {
                  const config = absenceTypes[absence.type as keyof typeof absenceTypes];
                  const status = statusConfig[absence.status as keyof typeof statusConfig];

                  return (
                    <div
                      key={absence.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', config.color)}>
                        <config.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{config.label}</p>
                          <Badge
                            variant={absence.status === 'approved' ? 'default' : absence.status === 'rejected' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(absence.startDate).toLocaleDateString('fr-FR')} - {new Date(absence.endDate).toLocaleDateString('fr-FR')}
                        </p>
                        {absence.reason && (
                          <p className="text-xs text-muted-foreground truncate mt-1">
                            {absence.reason}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* QR Code Dialog */}
      <Dialog open={isQRDialogOpen} onOpenChange={setIsQRDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              QR Code de pointage
            </DialogTitle>
            <DialogDescription>
              Présentez ce QR Code pour enregistrer votre présence
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-center py-6">
            <div className="relative p-6 bg-white rounded-xl shadow-lg">
              <QRCodeSVG
                value={qrValue}
                size={200}
                level="H"
                includeMargin={true}
              />
              <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                <div className="absolute inset-x-0 h-1 bg-primary/50 animate-scan-line" />
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Ce code expire dans</p>
              <div className="text-3xl font-bold font-mono">{formatTime(timeLeft)}</div>
            </div>

            <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Position GPS enregistrée</span>
            </div>
          </div>

          <div className="flex justify-center">
            <Button variant="outline" onClick={() => setIsQRDialogOpen(false)}>
              Fermer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Request Absence Dialog */}
      <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouvelle demande d'absence</DialogTitle>
            <DialogDescription>
              Remplissez le formulaire pour soumettre votre demande
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Type d'absence</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(absenceTypes).map(([type, config]) => (
                    <SelectItem key={type} value={type}>
                      <div className="flex items-center gap-2">
                        <config.icon className="w-4 h-4" />
                        {config.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Date de début</Label>
                <Input type="date" />
              </div>
              <div>
                <Label>Date de fin</Label>
                <Input type="date" />
              </div>
            </div>

            <div>
              <Label>Motif (optionnel)</Label>
              <Input placeholder="Précisez le motif de votre absence..." />
            </div>

            <div className="bg-yellow-500/10 p-3 rounded-lg flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Votre solde de congés sera vérifié automatiquement. En cas de dépassement,
                une alerte sera envoyée à votre manager.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsRequestDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsRequestDialogOpen(false)}>
              Soumettre la demande
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
