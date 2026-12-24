import { projectList } from "../data/projectList";

export default function Projects() {
  return (
    <section id="work" className="mx-5 mb-7 flex flex-col md:mx-16">
      <div className="hidden gap-6 border-b border-ink py-2 font-mono text-[13px] text-muted md:flex">
        <span className="w-12">NO.</span>
        <span className="flex-1">PROJECT</span>
        <span className="w-50">STACK</span>
        <span className="w-22.5">LINK</span>
        <span className="w-37.5">PREVIEW</span>
      </div>

      {projectList.map((project, i) => (
        <article
          key={project.label}
          className="flex flex-col gap-2 border-b border-rule py-5 md:flex-row md:flex-wrap md:items-center md:gap-6 md:py-[18px]"
        >
          <span className="w-12 font-mono font-semibold text-moss">
            {String(i + 1).padStart(2, "0")}
          </span>

          <div className="md:flex-[1_1_340px]">
            <h3 className="text-[17px] font-semibold">{project.label}</h3>
            <p className="mt-1 leading-normal text-muted">
              {project.description}
            </p>
          </div>

          <span className="text-muted md:w-50">{project.stack.join(", ")}</span>

          <div className="order-last flex gap-4 md:order-0 md:w-22.5 md:flex-col md:gap-1">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 underline hover:text-moss md:py-0"
              >
                {link.label ?? "View Live"}
              </a>
            ))}
          </div>

          <div className="flex h-32.5 items-center justify-center border border-ink text-xs text-muted md:h-21 md:w-[150px]">
            [screenshot]
          </div>
        </article>
      ))}
    </section>
  );
}
