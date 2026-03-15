import { getProjects } from "@/lib/actions/projects";
export const dynamic = 'force-dynamic';
import ProjectsList from "@/components/ProjectsList";

export default async function ProjectsPage() {
    const projects = await getProjects();

    return (
        <ProjectsList initialProjects={projects} />
    );
}
