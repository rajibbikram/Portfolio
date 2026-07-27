import { projectsData } from '@/data/projects';
import ProjectDetailClient from './ProjectDetailClient';

export async function generateStaticParams() {
  return projectsData.map(project => ({ slug: project.id.toString() }));
}

export default function ProjectDetail({ params }) {
  const { slug } = params;
  const project = projectsData.find(p => p.id.toString() === slug);

  if (!project) return <div>Project not found</div>;
  return <ProjectDetailClient project={project} />;
}
