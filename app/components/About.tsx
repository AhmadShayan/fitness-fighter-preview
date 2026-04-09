"use client";
import { motion } from "framer-motion";
import { Users, Trophy, Clock, Shield } from "lucide-react";

const icons = [Users, Trophy, Clock, Shield];
const values = [
  {
    "title": "4.8★ Rated",
    "desc": "Top-rated gym in Johar Town — real reviews, real results.",
    "iconIdx": 0
  },
  {
    "title": "34 Members",
    "desc": "A growing community of serious fitness enthusiasts.",
    "iconIdx": 1
  },
  {
    "title": "Prime Location",
    "desc": "Conveniently in Aaman Business Centre, Johar Town.",
    "iconIdx": 2
  },
  {
    "title": "Expert Coaching",
    "desc": "Certified trainers committed to your progress.",
    "iconIdx": 3
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-charcoal overflow-hidden">
      <div className="absolute inset-0 stripe-bg opacity-50" />
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-[140px]" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9 }} className="relative">
          <div className="relative h-[560px] overflow-hidden border-2 border-accent-500/40">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/photos/about.jpg)" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-accent-500 text-dark px-8 py-5 skew-x-[-3deg] shadow-2xl shadow-accent-500/40">
            <div className="skew-x-[3deg]">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold">Top Rated in Johar Town</div>
              <div className="display text-5xl mt-1">34+</div>
              <div className="text-xs font-bold uppercase">Members</div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9 }}>
          <div className="text-accent-400 text-xs uppercase tracking-[0.3em] font-bold">— About Fitness Aura</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-chalk leading-[0.9]">
            Your<br />strongest<br /><span className="accent-gradient-text">self.</span>
          </h2>
          <p className="mt-6 text-chalk/75 text-lg leading-relaxed">Fitness Aura Gym is Johar Town's rising fitness destination. Tucked in the Aaman Business Centre, our members come for the community and stay for the results. With a 4.8-star rating built entirely on real member feedback, we've earned our reputation one rep at a time.</p>
          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {values.map((v, i) => {
              const Icon = icons[v.iconIdx];
              return (
                <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group flex gap-4 p-5 bg-smoke border-l-4 border-accent-500 hover:bg-accent-500/5 transition">
                  <div className="flex-shrink-0 w-11 h-11 bg-accent-500/10 border border-accent-500/40 flex items-center justify-center text-accent-400">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="display text-xl text-chalk">{v.title}</div>
                    <div className="text-sm text-chalk/60 mt-1">{v.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}