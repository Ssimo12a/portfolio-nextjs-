import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Application E-commerce',
    description: 'Une plateforme de commerce électronique moderne avec panier d\'achat et paiement intégré.',
    image: '/project1.png',
    href: '#'
  },
  {
    title: 'Dashboard Analytics',
    description: 'Un tableau de bord interactif pour visualiser les données avec graphiques et métriques en temps réel.',
    image: '/project2.png',
    href: '#'
  },
  {
    title: 'Site Vitrine',
    description: 'Un site web élégant pour présenter les services d\'une entreprise avec animations et design premium.',
    image: '/project1.png',
    href: '#'
  }
];

export default function Projects() {
  return (
    <Layout>
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Mes Projets
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Découvrez une sélection de mes travaux les plus récents, chacun conçu avec soin et innovation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
