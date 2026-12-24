import Hero from "../../home/Hero";
import Projects from "../../home/Projects";
export default function Content() {
  return (
    <main className="font-mono">
      <Hero />
      <div
        aria-hidden="true"
        className="h-1.5 bg-[linear-gradient(90deg,#d6e8c4,#a8d58f,#5f9a52,#2f6b4f,#14201a)] mb-6"
      />
      <Projects />
    </main>
  );
}
