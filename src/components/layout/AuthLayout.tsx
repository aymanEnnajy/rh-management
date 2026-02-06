import { Navigate, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles, Shield, Zap } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const features = [
  {
    icon: Sparkles,
    title: 'IA Intégrée',
    description: 'Analyse intelligente des candidats et prédictions de performance',
  },
  {
    icon: Shield,
    title: 'Sécurisé',
    description: 'Authentification robuste avec gestion granulaire des rôles',
  },
  {
    icon: Zap,
    title: 'Automatisé',
    description: 'Workflows intelligents pour automatiser vos processus RH',
  },
];

export function AuthLayout() {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Job In Tech</h1>
              <p className="text-sm text-muted-foreground">BPMS Intelligent</p>
            </div>
          </div>

          <Outlet />
        </motion.div>
      </div>

      {/* Right side - Features (hidden on mobile) */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-purple-500/10 dark:from-indigo-950/50 dark:via-violet-950/50 dark:to-purple-950/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-black/10" />
        
        <div className="relative z-10 flex flex-col justify-center items-center p-12 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Révolutionnez votre
              <span className="text-gradient"> gestion RH</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              La première plateforme BPMS qui pense, analyse et décide pour vous.
            </p>
          </motion.div>

          <div className="space-y-6 max-w-md w-full">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
