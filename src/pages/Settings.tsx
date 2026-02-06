import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Palette,
  Globe,
  Mail,
  Smartphone,
  Key,
  LogOut,
  Camera,
  Save,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';
import { cn } from '@/lib/utils';

export function Settings() {
  const { user, logout } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Paramètres</h1>
        <p className="text-muted-foreground">
          Gérez vos préférences et paramètres de compte
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 lg:w-auto">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="appearance">Apparence</TabsTrigger>
          <TabsTrigger value="organization">Organisation</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
                <CardDescription>
                  Mettez à jour vos informations de profil
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="w-24 h-24">
                      <AvatarFallback className="text-2xl bg-gradient-primary text-white">
                        {user?.firstName?.[0]}{user?.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary/90 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-semibold">Photo de profil</h3>
                    <p className="text-sm text-muted-foreground">
                      JPG, PNG ou GIF. Max 2 Mo.
                    </p>
                    <div className="flex gap-2 mt-2">
                      <Button variant="outline" size="sm">
                        Changer
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive">
                        Supprimer
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Prénom</Label>
                    <Input defaultValue={user?.firstName} />
                  </div>
                  <div className="space-y-2">
                    <Label>Nom</Label>
                    <Input defaultValue={user?.lastName} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" defaultValue={user?.email} />
                  </div>
                  <div className="space-y-2">
                    <Label>Téléphone</Label>
                    <Input type="tel" placeholder="+33 6 12 34 56 78" />
                  </div>
                  <div className="space-y-2">
                    <Label>Département</Label>
                    <Input defaultValue={user?.department} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Rôle</Label>
                    <Input value={user?.role?.toUpperCase()} disabled />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? (
                      <>
                        <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Enregistrement...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Enregistrer
                      </>
                    )}
                  </Button>
                </div>

                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 rounded-lg bg-success/10 text-success flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Modifications enregistrées avec succès
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Préférences de notification</CardTitle>
                <CardDescription>
                  Choisissez comment et quand vous souhaitez être notifié
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Notifications email
                  </h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Nouveaux candidats', description: 'Quand un candidat postule' },
                      { label: 'Demandes de congés', description: 'Approbations et refus' },
                      { label: 'Fiches de paie', description: 'Nouvelles fiches disponibles' },
                      { label: 'Insights IA', description: 'Nouvelles recommandations' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    Notifications push
                  </h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Messages importants', description: 'Alertes prioritaires' },
                      { label: 'Rappels', description: 'Réunions et échéances' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <Switch />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Sécurité du compte</CardTitle>
                <CardDescription>
                  Gérez votre mot de passe et la sécurité de votre compte
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    Mot de passe
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Mot de passe actuel</Label>
                      <Input type="password" />
                    </div>
                    <div />
                    <div className="space-y-2">
                      <Label>Nouveau mot de passe</Label>
                      <Input type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label>Confirmer le mot de passe</Label>
                      <Input type="password" />
                    </div>
                  </div>
                  <Button variant="outline">Changer le mot de passe</Button>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Authentification à deux facteurs (2FA)
                  </h4>
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Authentification à deux facteurs</p>
                        <p className="text-sm text-muted-foreground">
                          Ajoutez une couche de sécurité supplémentaire
                        </p>
                      </div>
                      <Badge variant="secondary">Désactivé</Badge>
                    </div>
                    <Button className="mt-4" variant="outline">
                      Activer la 2FA
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium text-destructive flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Zone dangereuse
                  </h4>
                  <div className="p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                    <p className="font-medium">Déconnexion de tous les appareils</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Déconnectez-vous de tous les appareils, y compris celui-ci
                    </p>
                    <Button variant="destructive" onClick={logout}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Déconnexion globale
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Apparence</CardTitle>
                <CardDescription>
                  Personnalisez l'apparence de l'application
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Thème
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: 'light', label: 'Clair', icon: '☀️' },
                      { value: 'dark', label: 'Sombre', icon: '🌙' },
                      { value: 'system', label: 'Système', icon: '💻' },
                    ].map((t) => (
                      <button
                        key={t.value}
                        onClick={() => setTheme(t.value as 'light' | 'dark' | 'system')}
                        className={cn(
                          'p-4 rounded-xl border-2 transition-all text-center',
                          theme === t.value
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        )}
                      >
                        <span className="text-2xl mb-2 block">{t.icon}</span>
                        <span className="font-medium">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Langue
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: 'fr', label: 'Français', flag: '🇫🇷' },
                      { value: 'en', label: 'English', flag: '🇬🇧' },
                    ].map((lang) => (
                      <button
                        key={lang.value}
                        className="p-4 rounded-xl border-2 border-primary bg-primary/5 text-center"
                      >
                        <span className="text-2xl mb-2 block">{lang.flag}</span>
                        <span className="font-medium">{lang.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Organization Tab */}
        <TabsContent value="organization" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Organisation</CardTitle>
                <CardDescription>
                  Paramètres de votre organisation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nom de l'organisation</Label>
                    <Input defaultValue="Job In Tech" />
                  </div>
                  <div className="space-y-2">
                    <Label>Identifiant</Label>
                    <Input defaultValue="jobintech" disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Secteur d'activité</Label>
                    <Input defaultValue="Technologie / SaaS" />
                  </div>
                  <div className="space-y-2">
                    <Label>Taille de l'entreprise</Label>
                    <Input defaultValue="50-100 employés" />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Modules activés</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Recrutement IA', description: 'Gestion des candidatures avec IA' },
                      { label: 'Gestion des absences', description: 'Suivi des congés et pointage QR' },
                      { label: 'Paie intelligente', description: 'Calcul automatique des salaires' },
                      { label: 'Workflow Engine', description: 'Automatisation des processus' },
                      { label: 'Analytics IA', description: 'Insights et prédictions' },
                    ].map((module) => (
                      <div key={module.label} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{module.label}</p>
                          <p className="text-sm text-muted-foreground">{module.description}</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
