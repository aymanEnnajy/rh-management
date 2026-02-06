import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Play,
  Pause,
  Edit3,
  Trash2,
  Copy,
  MoreHorizontal,
  GitBranch,
  CheckCircle2,
  Clock,
  Search,
  ArrowRight,
  Circle,
  Square,
  Diamond,
  Octagon,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockWorkflows } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const nodeTypes = {
  start: { icon: Circle, color: 'bg-green-500', label: 'Début' },
  task: { icon: Square, color: 'bg-blue-500', label: 'Tâche' },
  decision: { icon: Diamond, color: 'bg-yellow-500', label: 'Décision' },
  end: { icon: Octagon, color: 'bg-red-500', label: 'Fin' },
};

const statusConfig = {
  active: { label: 'Actif', color: 'bg-green-500', icon: Play },
  inactive: { label: 'Inactif', color: 'bg-gray-500', icon: Pause },
  draft: { label: 'Brouillon', color: 'bg-yellow-500', icon: Clock },
};

const templates = [
  { id: 'onboarding', name: 'Onboarding', description: 'Intégration nouvel employé', icon: '👋' },
  { id: 'offboarding', name: 'Offboarding', description: 'Départ d\'un employé', icon: '👋' },
  { id: 'leave', name: 'Demande de congés', description: 'Validation des absences', icon: '🏖️' },
  { id: 'evaluation', name: 'Évaluation annuelle', description: 'Review de performance', icon: '📊' },
  { id: 'promotion', name: 'Promotion', description: 'Processus d\'avancement', icon: '🚀' },
];

export function Workflows() {
  const [workflows] = useState(mockWorkflows);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState<typeof mockWorkflows[0] | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const filteredWorkflows = workflows.filter(
    (w) =>
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Workflow Engine</h1>
          <p className="text-muted-foreground">
            Créez et gérez vos processus métier automatisés
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setIsCreateDialogOpen(true)}>
            <Copy className="w-4 h-4 mr-2" />
            Dupliquer
          </Button>
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nouveau workflow
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{workflows.filter(w => w.status === 'active').length}</p>
                  <p className="text-sm text-muted-foreground">Workflows actifs</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <Play className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{workflows.reduce((acc, w) => acc + w.nodes.length, 0)}</p>
                  <p className="text-sm text-muted-foreground">Nœuds configurés</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <GitBranch className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-sm text-muted-foreground">Exécutions ce mois</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-violet-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un workflow..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredWorkflows.map((workflow, index) => {
          const status = statusConfig[workflow.status as keyof typeof statusConfig];
          return (
            <motion.div
              key={workflow.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-lg transition-all duration-200">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', status.color)}>
                        <status.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{workflow.name}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {workflow.description}
                        </p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => { setSelectedWorkflow(workflow); setIsEditorOpen(true); }}>
                          <Edit3 className="w-4 h-4 mr-2" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="w-4 h-4 mr-2" />
                          Dupliquer
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{workflow.nodes.length} nœuds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{workflow.edges.length} connexions</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Badge variant={workflow.status === 'active' ? 'default' : 'secondary'}>
                      {status.label}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { setSelectedWorkflow(workflow); setIsEditorOpen(true); }}
                    >
                      Éditer
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Create Workflow Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Créer un nouveau workflow</DialogTitle>
            <DialogDescription>
              Choisissez un template ou commencez from scratch
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="templates" className="mt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="scratch">From Scratch</TabsTrigger>
            </TabsList>

            <TabsContent value="templates" className="mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {templates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer hover:border-primary transition-colors"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{template.icon}</span>
                        <div>
                          <h4 className="font-semibold">{template.name}</h4>
                          <p className="text-sm text-muted-foreground">{template.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="scratch" className="mt-4">
              <div className="space-y-4">
                <div>
                  <Label>Nom du workflow</Label>
                  <Input placeholder="Mon workflow..." />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input placeholder="Description du processus..." />
                </div>
                <Button className="w-full" onClick={() => setIsCreateDialogOpen(false)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Créer le workflow
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Workflow Editor Dialog */}
      <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
          {selectedWorkflow && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <DialogTitle>{selectedWorkflow.name}</DialogTitle>
                    <DialogDescription>{selectedWorkflow.description}</DialogDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-2" />
                      Tester
                    </Button>
                    <Button size="sm">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-4 flex gap-4 h-[500px]">
                {/* Toolbox */}
                <div className="w-48 bg-muted rounded-xl p-4 space-y-2">
                  <p className="text-sm font-medium mb-3">Composants</p>
                  {Object.entries(nodeTypes).map(([type, config]) => (
                    <div
                      key={type}
                      className="flex items-center gap-3 p-3 rounded-lg bg-card cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div className={cn('w-8 h-8 rounded flex items-center justify-center', config.color)}>
                        <config.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm">{config.label}</span>
                    </div>
                  ))}
                </div>

                {/* Canvas */}
                <div className="flex-1 bg-muted rounded-xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-black/10" />
                  
                  {/* Nodes */}
                  {selectedWorkflow.nodes.map((node) => {
                    const config = nodeTypes[node.type as keyof typeof nodeTypes];
                    return (
                      <motion.div
                        key={node.id}
                        className="absolute cursor-move"
                        style={{ left: node.position.x, top: node.position.y }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <div className="bg-card border border-border rounded-lg p-3 shadow-lg hover:shadow-xl transition-shadow">
                          <div className="flex items-center gap-2">
                            <div className={cn('w-6 h-6 rounded flex items-center justify-center', config.color)}>
                              <config.icon className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-sm font-medium">{node.data.label}</span>
                          </div>
                          {node.data.assignee && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Assigné à: {node.data.assignee}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Connection lines (simplified) */}
                  <svg className="absolute inset-0 pointer-events-none">
                    {selectedWorkflow.edges.map((edge) => {
                      const sourceNode = selectedWorkflow.nodes.find(n => n.id === edge.source);
                      const targetNode = selectedWorkflow.nodes.find(n => n.id === edge.target);
                      if (!sourceNode || !targetNode) return null;

                      return (
                        <line
                          key={edge.id}
                          x1={sourceNode.position.x + 100}
                          y1={sourceNode.position.y + 30}
                          x2={targetNode.position.x}
                          y2={targetNode.position.y + 30}
                          stroke="hsl(var(--border))"
                          strokeWidth="2"
                          markerEnd="url(#arrowhead)"
                        />
                      );
                    })}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--border))" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                {/* Properties Panel */}
                <div className="w-64 bg-muted rounded-xl p-4">
                  <p className="text-sm font-medium mb-3">Propriétés</p>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs">Label</Label>
                      <Input defaultValue="Tâche" className="mt-1" />
                    </div>
                    <div>
                      <Label className="text-xs">Description</Label>
                      <Input defaultValue="" className="mt-1" />
                    </div>
                    <div>
                      <Label className="text-xs">Assigné à</Label>
                      <Input defaultValue="RH" className="mt-1" />
                    </div>
                    <div>
                      <Label className="text-xs">Durée (jours)</Label>
                      <Input type="number" defaultValue="2" className="mt-1" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
