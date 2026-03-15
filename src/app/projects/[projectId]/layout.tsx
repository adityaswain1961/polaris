import { ProjectIdLayout } from "@/features/projects/components/project-id-layout";
// 1. Import the Id type from your generated Convex data model
import { Id } from "../../../../convex/_generated/dataModel"; 

const Layout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ projectId: Id<"projects"> }>
}) => {
  const { projectId } = await params;

  return (
    <ProjectIdLayout 
      // 2. Cast the string to a Convex Id here
      projectId={projectId as Id<"projects">} 
    >
      {children}
    </ProjectIdLayout>
  );
}

export default Layout;