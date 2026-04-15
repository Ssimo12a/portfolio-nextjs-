import Image from 'next/image';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ title, description, image, href }) {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="glass border border-white/10 shadow-2xl rounded-[28px] overflow-hidden group"
    >
      <div className="relative overflow-hidden h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-3 text-white">{title}</h3>
        <p className="text-white/80 mb-5">{description}</p>
        {href && (
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 text-white rounded-full shadow-lg hover:shadow-none transition-all duration-300"
          >
            Voir le Projet
            <ExternalLink size={16} />
          </motion.a>
        )}
      </div>
    </motion.article>
  );
}