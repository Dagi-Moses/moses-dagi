import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "QR Code & Link Manager",
    description:
      "A web-based platform for generating, managing, and tracking QR codes and dynamic links.",
    image: "/projects/dummy1.jpg",
    tags: ["React", "TailwindCSS", "Supabase"],
    demoUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
    githubUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
  },

  {
    id: 2,
    title: "QR Code & Link Manager",
    description:
      "A mobile app for creating and tracking QR codes and short links, built with Flutter.",
    image: "/projects/dummy2.jpg",
    tags: ["Flutter", "Dart", "Supabase"],
    demoUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
    githubUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
  },

  {
    id: 3,
    title: "AI Resume Builder",
    description:
      "An AI-powered resume generator that creates professional resumes instantly.",
    image: "/projects/dummy3.jpg",
    tags: ["Next.js", "TailwindCSS", "OpenAI"],
    demoUrl: "#",
    githubUrl: "#",
  },

  {
    id: 4,
    title: "AI Resume Builder",
    description:
      "A mobile-first AI resume builder with templates and instant PDF export.",
    image: "/projects/dummy4.jpg",
    tags: ["Flutter", "Dart", "Supabase"],
    demoUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
    githubUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
  },

  {
    id: 5,
    title: "Punch Anniversary Platform",
    description:
      "A platform built for Punch Newspaper's anniversary featuring search, highlights, and historical records.",
    image: "/projects/dummy5.jpg",
    tags: ["React", "TailwindCSS", "Node.js"],
    demoUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
    githubUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
  },

  {
    id: 6,
    title: "Project Coming Soon",
    description:
      "A new project currently under development. Details will be revealed soon.",
    image: "/projects/dummy6.jpg",
    tags: ["TBD"],
    demoUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
    githubUrl: "https://music.apple.com/ng/artist/wizkid/309335750",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative ">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb text-center mb-10">
          Featured
          <span className="text-primary"> Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects, Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  // fetchpriority="low"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span
                      key={key}
                      className="px-2 py-1 text-xs border font-medium rounded-full bg-secondary text-secondary-foreground "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-l font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className=" text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className=" text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 ">
          <a
            className="cosmic-button w-fit flex items-center mx-auto"
            href="https://github.com/Dagi-Moses"
            target="_blank"
          >
            Checkout My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
