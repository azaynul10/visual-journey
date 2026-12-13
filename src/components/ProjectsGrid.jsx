import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function ProjectsGrid() {
  const projects = [
    {
      title: "Kube-AutoFix: Autonomous K8s Debugging Agent",
      tech: "OpenAI Codex, Kubernetes, Databricks, MLflow",
      link: "https://github.com/azaynul10/kube-autofix",
      internalPath: "/projects/kube-autofix-autonomous-kubernetes-sre-agent",
      desc: "Engineered a closed-loop autonomous agent that monitors, diagnoses, and self-heals Kubernetes clusters using GPT-4o Structured Outputs with validation guardrails and MLflow experiment tracking."
    },
    {
      title: "SplitShare — Backend and Observability Engineering",
      subtitle: "Academic project with independent reliability extensions",
      tech: "Python, Django, Flask, MariaDB/MySQL, OpenTelemetry",
      link: "https://github.com/azaynul10/split-share",
      internalPath: "/projects/splitshare-backend-observability",
      desc: "A collaborative CSE370 marketplace extended with a Flask coupon service, OpenTelemetry tracing and controlled fault experiments, with a documented database-outage fix."
    },
    {
      title: "Multimodal Fall Detection",
      tech: "PyTorch, Computer Vision",
      link: "https://github.com/azaynul10/Privacy-Fall-Detector",
      desc: "Developed a Fall Detection mechanism integrating Vision-Language Models for elderly care, achieving 98.57% (audio) / 97.06% (multimodal) accuracy on Fall-dataset utilizing Multi-Modal learning architectures."
    }
  ];

  const moreProjects = [
    { title: "Transnational AQMS via IoT", to: "/projects/transnational-air-quality-ai-agent" },
    { title: "IAN: Intelligent Accessibility Navigator", to: "/projects/intelligent-accessibility-navigator" },
    { title: "MLflow Agent Observability on Databricks", to: "/projects/mlflow-agent-observability-databricks" },
  ];

  return (
    <section id="projects" className="mt-4 mb-16" aria-labelledby="projects-heading">
      <div className="flex items-center gap-4 mb-8">
        <h2 id="projects-heading" className="text-2xl font-bold">Featured Engineering</h2>
        <div className="h-px bg-white/10 flex-1"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <div
            key={i}
            className="glass-card p-6 flex flex-col group"
          >
            <h3 className="text-xl font-bold mb-2 group-hover:text-brand-blue transition-colors">{project.title}</h3>
            {project.subtitle && (
              <p className="text-sm text-gray-300 mb-3">{project.subtitle}</p>
            )}
            <p className="text-brand-orange text-xs font-mono mb-4">{project.tech}</p>
            <p className="text-gray-400 text-sm flex-1 mb-6 leading-relaxed">
              {project.desc}
            </p>
            <div className="flex gap-3 mt-auto flex-wrap">
              {project.internalPath && (
                <Link
                  to={project.internalPath}
                  className="text-sm font-medium text-white bg-[#446CE3]/20 border border-[#446CE3]/30 px-4 py-2 rounded-lg hover:bg-[#446CE3] hover:text-white transition-colors min-h-[44px] flex items-center"
                  aria-label={`Read more about ${project.title}`}
                >
                  Read More
                </Link>
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white bg-white/5 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors min-h-[44px] flex items-center"
                aria-label={`View ${project.title} on GitHub`}
              >
                GitHub
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white bg-white/5 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-colors flex items-center gap-2 min-h-[44px]"
                  aria-label={`Watch demo video for ${project.title}`}
                >
                  <Icon name="youtube" /> Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="text-sm text-gray-500">More projects:</span>
        {moreProjects.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            className="text-sm font-medium text-gray-300 bg-white/5 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors min-h-[44px] flex items-center"
          >
            {p.title}
          </Link>
        ))}
        <a
          href="https://github.com/azaynul10?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-gray-400 hover:text-white transition-colors min-h-[44px] flex items-center gap-1.5"
        >
          All repositories <Icon name="arrow-right" className="text-xs" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
