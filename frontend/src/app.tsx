import { useState, useEffect, useCallback } from "react";
import api from "./lib/axios";
import type { Developer } from "./types/developer";
import type { Skill } from "./types/skill";
import type { Project } from "./types/project";
import Header from "./components/header";
import Hero from "./components/hero";
import Skills from "./components/skills";
import Projects from "./components/projects";
import About from "./components/about";
import Contact from "./components/contact";
import Footer from "./components/footer";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [developer, setDeveloper] = useState<Developer | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const navLinks = document.querySelectorAll('nav ul li a[href^="#"]');

    const handleScroll = (e: Event) => {
      e.preventDefault();

      const targetId = (e.currentTarget as HTMLAnchorElement).getAttribute(
        "href"
      );

      if (targetId) {
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
          });
        }
      }
    };

    navLinks.forEach((link) => {
      link.addEventListener("click", handleScroll);
    });

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("click", handleScroll);
      });
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [devRes, skillsRes, projectsRes] = await Promise.all([
          api.get("/developer"),
          api.get("/skill"),
          api.get("/project"),
        ]);

        const devData: Developer = devRes.data;

        setDeveloper(devData);
        setSkills(skillsRes.data);
        setProjects(projectsRes.data);
      } catch (err) {
        console.error("Erro ao buscar dados da API:", err);
        toast.error("Não foi possível carregar os dados do portfólio..");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const addSkill = useCallback(async (name: string, iconUrl: string) => {
    const response = await api.post("/skill", { name, iconUrl });
    setSkills((prev) => [...prev, response.data]);
    toast.success("Habilidade adicionada com sucesso.");
  }, []);

  const removeSkill = useCallback(async (id: string) => {
    await api.delete(`/skill/${id}`);
    setSkills((prev) => prev.filter((skill) => skill.id !== id));
    toast.success("Habilidade removida com sucesso.");
  }, []);

  const addProject = useCallback(
    async (
      title: string,
      description: string,
      githubUrl: string,
      technologies: string[]
    ) => {
      const response = await api.post("/project", {
        title,
        description,
        githubUrl,
        technologies,
      });
      setProjects((prev) => [...prev, response.data]);
      toast.success("Projeto adicionado com sucesso.");
    },
    []
  );

  const updateProject = useCallback(
    async (
      id: string,
      title: string,
      description: string,
      githubUrl: string,
      technologies: string[],
      technologiesToRemove: string[]
    ) => {
      const response = await api.put(`/project/${id}`, {
        title,
        description,
        githubUrl,
        technologies,
        technologiesToRemove,
      });
      setProjects((prev) =>
        prev.map((proj) => (proj.id === id ? response.data : proj))
      );
      toast.success("Projeto atualizado com sucesso.");
    },
    []
  );

  const removeProject = useCallback(async (id: string) => {
    await api.delete(`/project/${id}`);
    setProjects((prev) => prev.filter((project) => project.id !== id));
    toast.success("Projeto removido com sucesso.");
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          fontSize: "1.25rem",
          color: "#0077b5",
        }}
      >
        Carregando portfólio...
      </div>
    );
  }

  const shortName = developer!.name.split(" ")[0];

  return (
    <div id="app-root">
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
        }}
      />

      <Header logoName={shortName || "Igor Castro"} />

      <main>
        <Hero developer={developer!} />
        <About developer={developer!} />
        <Skills
          skills={skills}
          onAddSkill={addSkill}
          onRemoveSkill={removeSkill}
        />
        <Projects
          projects={projects}
          onAddProject={addProject}
          onUpdateProject={updateProject}
          onRemoveProject={removeProject}
        />
        <Contact developer={developer!} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
