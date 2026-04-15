import Layout from '../components/Layout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown, Users, ArrowUpRight, Send } from 'lucide-react';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <Layout>
      <section className={styles.heroSection}>
        <div className={styles.parallaxBg} />
        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className={styles.profileContainer}
          >
            <Image
              src="/profile.jpg"
              alt="Mohamed Adaze"
              className={styles.profileImg}
              width={280}
              height={280}
              priority
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className={styles.heroTitle}
          >
            Mohamed Adaze
            <br />
            <span className="inline-block">Développeur</span>{' '}
            <span className="inline-block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
              Premium ✨
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className={styles.heroDescription}
          >
            Créateur d&apos;expériences web <strong className="neon-glow">extraordinaires</strong> avec 
            React, Next.js & IA. Portfolio Premium 2024 🚀
          </motion.p>

          <motion.div
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <motion.a
              href="/projects"
              className={`${styles.heroButton} ${styles.primary}`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Voir mes projets
            </motion.a>
            <motion.a
              href="/contact"
              className={`${styles.heroButton} ${styles.secondary}`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Me contacter
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className={styles.socialIcons}
          >
            <motion.a
              href="#"
              className={`${styles.iconBtn} glass neon-glow`}
              whileHover={{ scale: 1.15, rotate: 360 }}
              whileTap={{ scale: 0.95 }}
              title="Projets"
            >
              <ArrowUpRight size={24} />
            </motion.a>
            <motion.a
              href="#"
              className={`${styles.iconBtn} glass neon-glow`}
              whileHover={{ scale: 1.15, rotate: 360 }}
              whileTap={{ scale: 0.95 }}
              title="Réseau"
            >
              <Users size={24} />
            </motion.a>
            <motion.a
              href="/contact"
              className={`${styles.iconBtn} glass neon-glow`}
              whileHover={{ scale: 1.15, rotate: 360 }}
              whileTap={{ scale: 0.95 }}
              title="Contact"
            >
              <Send size={24} />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className={styles.scrollIndicator}
          >
            <ChevronDown size={32} className="animate-bounce neon-glow" />
            <span className="ml-2 text-sm opacity-75">Défilez</span>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

