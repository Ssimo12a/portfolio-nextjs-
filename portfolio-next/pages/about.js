import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { Code, Palette, Zap } from 'lucide-react';

export default function About() {
  const skills = [
    { icon: Code, title: 'Développement', desc: 'React, Next.js, JavaScript, TypeScript' },
    { icon: Palette, title: 'Design UI/UX', desc: 'Interfaces modernes et responsives' },
    { icon: Zap, title: 'Performance', desc: 'Optimisation et animations fluides' },
  ];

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
              À Propos de Moi
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Développeur passionné spécialisé dans la création d'expériences web modernes et interactives.
              J'aime combiner technologie et design pour donner vie à des idées innovantes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center shadow-2xl"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <skill.icon size={32} className="text-white" />
                </motion.div>
                <h3 className="text-2xl font-semibold mb-4 text-white">{skill.title}</h3>
                <p className="text-white/80">{skill.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <h2 className="text-3xl font-bold mb-8 text-white">Mon Parcours</h2>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
              <p className="text-lg text-white/80 leading-relaxed">
                Avec plusieurs années d'expérience dans le développement web, j'ai eu l'opportunité de travailler
                sur divers projets allant des portfolios personnels aux applications d'entreprise complexes.
                Mon approche combine créativité technique et attention aux détails pour livrer des produits
                de haute qualité.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
