import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Upload,
  Sparkles,
  Mail,
  Calendar,
  Brain,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Briefcase,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockCandidates } from '@/lib/mockData';
import type { Candidate } from '@/types';
import { cn } from '@/lib/utils';

const statusConfig = {
  new: { label: 'Nouveau', color: 'bg-blue-500', icon: Clock },
  screening: { label: 'Screening', color: 'bg-yellow-500', icon: FileText },
  interview: { label: 'Entretien', color: 'bg-purple-500', icon: Calendar },
  offer: { label: 'Offre', color: 'bg-orange-500', icon: Briefcase },
  hired: { label: 'Embauché', color: 'bg-green-500', icon: CheckCircle2 },
  rejected: { label: 'Refusé', color: 'bg-red-500', icon: XCircle },
};

const getAiScoreColor = (score: number) => {
  if (score >= 90) return 'text-green-500';
  if (score >= 75) return 'text-yellow-500';
  if (score >= 60) return 'text-orange-500';
  return 'text-red-500';
};

const getAiScoreBg = (score: number) => {
  if (score >= 90) return 'bg-green-500/10';
  if (score >= 75) return 'bg-yellow-500/10';
  if (score >= 60) return 'bg-orange-500/10';
  return 'bg-red-500/10';
};

export function Recruitment() {
  const [candidates] = useState<Candidate[]>(mockCandidates);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.position.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || candidate.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const bestCandidate = candidates.reduce((best, current) =>
    current.aiScore > best.aiScore ? current : best
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Recrutement IA</h1>
          <p className="text-muted-foreground">
            Gérez vos candidatures avec l'aide de l'intelligence artificielle
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setIsUploadDialogOpen(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Importer des CV
          </Button>
          <Button>
            <Sparkles className="w-4 h-4 mr-2" />
            Nouveau poste
          </Button>
        </div>
      </div>

      {/* AI Best Candidate Card */}
      {bestCandidate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="text-xl bg-primary text-primary-foreground">
                        {bestCandidate.firstName[0]}{bestCandidate.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <Award className="w-3 h-3 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="gap-1">
                        <Sparkles className="w-3 h-3" />
                        Best Candidate
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold mt-1">
                      {bestCandidate.firstName} {bestCandidate.lastName}
                    </h3>
                    <p className="text-muted-foreground">{bestCandidate.position}</p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className={cn('text-2xl font-bold', getAiScoreColor(bestCandidate.aiScore))}>
                      {bestCandidate.aiScore}%
                    </div>
                    <p className="text-xs text-muted-foreground">Score IA</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{bestCandidate.experience} ans</div>
                    <p className="text-xs text-muted-foreground">Expérience</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{bestCandidate.skills.length}</div>
                    <p className="text-xs text-muted-foreground">Compétences</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {Math.ceil((Date.now() - new Date(bestCandidate.appliedAt).getTime()) / (1000 * 60 * 60 * 24))}j
                    </div>
                    <p className="text-xs text-muted-foreground">Depuis candidature</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setSelectedCandidate(bestCandidate)}>
                    Voir profil
                  </Button>
                  <Button>Contacter</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un candidat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          <Button
            variant={statusFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('all')}
          >
            Tous
          </Button>
          {Object.entries(statusConfig).map(([status, config]) => (
            <Button
              key={status}
              variant={statusFilter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="whitespace-nowrap"
            >
              {config.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Candidates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {filteredCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
            >
              <Card
                className="cursor-pointer hover:shadow-lg transition-all duration-200 group"
                onClick={() => setSelectedCandidate(candidate)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {candidate.firstName[0]}{candidate.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">
                          {candidate.firstName} {candidate.lastName}
                        </h4>
                        <p className="text-sm text-muted-foreground">{candidate.position}</p>
                      </div>
                    </div>
                    <Badge
                      className={cn(
                        'text-white',
                        statusConfig[candidate.status].color
                      )}
                    >
                      {statusConfig[candidate.status].label}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className={cn('px-3 py-1.5 rounded-lg', getAiScoreBg(candidate.aiScore))}>
                      <div className="flex items-center gap-1">
                        <Brain className={cn('w-4 h-4', getAiScoreColor(candidate.aiScore))} />
                        <span className={cn('font-bold', getAiScoreColor(candidate.aiScore))}>
                          {candidate.aiScore}%
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground">Score IA</p>
                    </div>
                    <div>
                      <p className="font-semibold">{candidate.experience} ans</p>
                      <p className="text-xs text-muted-foreground">Expérience</p>
                    </div>
                    <div>
                      <p className="font-semibold">{candidate.skills.length}</p>
                      <p className="text-xs text-muted-foreground">Skills</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {candidate.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {candidate.skills.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{candidate.skills.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Candidate Detail Dialog */}
      <Dialog open={!!selectedCandidate} onOpenChange={() => setSelectedCandidate(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedCandidate && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="text-lg bg-primary text-primary-foreground">
                      {selectedCandidate.firstName[0]}{selectedCandidate.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div>
                      {selectedCandidate.firstName} {selectedCandidate.lastName}
                    </div>
                    <DialogDescription>{selectedCandidate.position}</DialogDescription>
                  </div>
                </DialogTitle>
              </DialogHeader>

              <Tabs defaultValue="profile" className="mt-4">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="profile">Profil</TabsTrigger>
                  <TabsTrigger value="ai-analysis">Analyse IA</TabsTrigger>
                  <TabsTrigger value="history">Historique</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground">Email</label>
                      <p className="font-medium">{selectedCandidate.email}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Téléphone</label>
                      <p className="font-medium">{selectedCandidate.phone || 'Non renseigné'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Expérience</label>
                      <p className="font-medium">{selectedCandidate.experience} ans</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Date de candidature</label>
                      <p className="font-medium">
                        {new Date(selectedCandidate.appliedAt).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Compétences</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidate.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {selectedCandidate.notes && (
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Notes</label>
                      <p className="text-sm bg-muted p-3 rounded-lg">{selectedCandidate.notes}</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="ai-analysis" className="space-y-4">
                  <div className="flex items-center justify-center py-8">
                    <div className="text-center">
                      <div
                        className={cn(
                          'w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4',
                          getAiScoreBg(selectedCandidate.aiScore)
                        )}
                      >
                        <span className={cn('text-4xl font-bold', getAiScoreColor(selectedCandidate.aiScore))}>
                          {selectedCandidate.aiScore}%
                        </span>
                      </div>
                      <p className="text-lg font-medium">Score de matching global</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Compétences techniques</span>
                        <span className="text-sm font-medium">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Expérience pertinente</span>
                        <span className="text-sm font-medium">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Alignement culturel</span>
                        <span className="text-sm font-medium">88%</span>
                      </div>
                      <Progress value={88} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-primary/5 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <span className="font-medium">Recommandation IA</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Ce candidat présente un excellent profil avec des compétences techniques
                      solides et une expérience pertinente. Recommandation : passer à l'étape
                      d'entretien technique.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="history">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Candidature reçue</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(selectedCandidate.appliedAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-yellow-500" />
                      </div>
                      <div>
                        <p className="font-medium">Analyse CV par IA</p>
                        <p className="text-sm text-muted-foreground">
                          Score calculé : {selectedCandidate.aiScore}%
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Contacter
                </Button>
                <Button>
                  <Calendar className="w-4 h-4 mr-2" />
                  Planifier entretien
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Importer des CV</DialogTitle>
            <DialogDescription>
              Déposez vos fichiers CV pour analyse automatique par notre IA
            </DialogDescription>
          </DialogHeader>

          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="font-medium mb-1">Déposez vos fichiers ici</p>
            <p className="text-sm text-muted-foreground mb-4">
              ou cliquez pour sélectionner des fichiers
            </p>
            <p className="text-xs text-muted-foreground">
              Formats acceptés : PDF, DOCX, DOC (max 10 Mo)
            </p>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsUploadDialogOpen(false)}>
              <Sparkles className="w-4 h-4 mr-2" />
              Analyser avec IA
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
