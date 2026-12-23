
import { motion } from "framer-motion";
import {
  Code2,
  Briefcase,
  Rocket,
  BrainCircuit,
  GraduationCap,
} from "lucide-react";

const floatAnimation = (delay: number) => ({
  y: [0, -6, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay,
  },
});

function StatCard({
  icon: Icon,
  value,
  label,
  delay,
}: {
  icon: typeof Code2;
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="glass-card p-4"
    >
      <motion.div animate={floatAnimation(delay)}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Icon className="h-5 w-5 text-accent" />
          </div>

          <div>
            <div className="text-2xl font-bold leading-tight">
              {value}
            </div>
            <div className="text-xs text-muted-foreground">
              {label}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CodeBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card overflow-hidden"
    >
      <div className="flex items-center gap-1.5 border-b border-border/50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />

        <span className="ml-2 text-[10px] text-muted-foreground">
          lalit.ts
        </span>
      </div>

      <div className="overflow-x-auto px-4 py-3 font-mono text-xs leading-loose">
        <span className="text-purple-400">const</span>{" "}
        <span className="text-sky-400">developer</span>{" "}
        <span className="text-muted-foreground">=</span>{" "}
        <span className="text-yellow-400">{"{"}</span>
        <br />

        {"  "}
        <span className="text-sky-300">name</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"Lalit Kumar"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        {"  "}
        <span className="text-sky-300">education</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"B.Tech CSE - AI & ML"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        {"  "}
        <span className="text-sky-300">role</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"AI/ML Engineer & Full Stack Developer"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        {"  "}
        <span className="text-sky-300">interests</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"AI, ML, Deep Learning & DSA"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        {"  "}
        <span className="text-sky-300">stack</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"MERN, Python, Java, FastAPI"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        {"  "}
        <span className="text-sky-300">passion</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"Building Real-World AI Solutions"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        {"  "}
        <span className="text-sky-300">motto</span>
        <span className="text-muted-foreground">:</span>{" "}
        <span className="text-green-400">"Learn Deeply, Build Consistently"</span>
        <span className="text-muted-foreground">,</span>
        <br />

        <span className="text-yellow-400">{"}"}</span>
        <span className="text-muted-foreground">;</span>
      </div>
    </motion.div>
  );
}

export default function TLDR() {
  return (
    <section id="tldr" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">
          TL;DR{" "}
          <span className="text-muted-foreground text-lg font-normal">
            - the quick version
          </span>
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-4 md:grid-cols-5">
        {/* Profile highlights */}
        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          <StatCard
            icon={GraduationCap}
            value="B.Tech"
            label="CSE - AI & ML"
            delay={0}
          />

          <StatCard
            icon={BrainCircuit}
            value="AI/ML"
            label="Primary Interest"
            delay={0.1}
          />

          <StatCard
            icon={Rocket}
            value="MERN"
            label="Full Stack Development"
            delay={0.15}
          />

          <StatCard
            icon={Code2}
            value="DSA"
            label="Problem Solving"
            delay={0.2}
          />
        </div>

        {/* Developer identity */}
        <div className="md:col-span-3">
          <CodeBlock />
        </div>
      </div>
    </section>
  );
}
