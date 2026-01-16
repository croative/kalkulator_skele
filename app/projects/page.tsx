import Link from "next/link"
import { Plus, FolderKanban, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { ProtectedButton } from "@/components/protected-button"
import type { Project } from "@/lib/types"

export default async function ProjectsPage() {
  const supabase = await getSupabaseServerClient()
  const { data: projects } = await supabase.from("projects").select("*").order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="border-4 border-primary bg-card p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-primary p-3">
                <FolderKanban className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-mono text-3xl font-bold uppercase tracking-tight text-foreground">Projekti</h1>
                <p className="text-sm text-muted-foreground font-mono">Upravljaj projektima modularne skele</p>
              </div>
            </div>
            <ProtectedButton>
              <Link href="/projects/create" className="self-start md:self-auto">
                <Button className="bg-accent text-accent-foreground border-2 border-accent font-mono font-bold uppercase hover:bg-accent/90">
                  <Plus className="mr-2 h-4 w-4" />
                  Novi Projekt
                </Button>
              </Link>
            </ProtectedButton>
          </div>
        </div>

        {/* Projects List */}
        {!projects || projects.length === 0 ? (
          <Card className="border-2 border-border">
            <CardContent className="p-12 text-center space-y-4">
              <FolderKanban className="h-16 w-16 text-muted-foreground mx-auto" />
              <div>
                <p className="font-mono text-lg font-bold text-muted-foreground">Nema projekata</p>
                <p className="font-mono text-sm text-muted-foreground mt-2">Kreiraj prvi projekt za početak</p>
              </div>
              <ProtectedButton>
                <Link href="/projects/create">
                  <Button className="bg-primary text-primary-foreground border-2 border-primary font-mono font-bold uppercase mt-4">
                    <Plus className="mr-2 h-4 w-4" />
                    Kreiraj Projekt
                  </Button>
                </Link>
              </ProtectedButton>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project: Project) => (
              <Link key={project.id} href={`/project/${project.id}`}>
                <Card className="border-2 border-border hover:border-primary transition-colors cursor-pointer h-full overflow-hidden p-0">
                  <CardHeader className="bg-secondary m-0 py-6">
                    <CardTitle className="font-mono text-lg uppercase text-secondary-foreground">
                      {project.name}
                    </CardTitle>
                    <CardDescription className="font-mono text-muted-foreground line-clamp-2">
                      {project.description || "Nema opisa"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-4">
                    {project.location_address && (
                      <div className="flex items-start gap-2 text-xs font-mono text-muted-foreground">
                        <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{project.location_address}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(project.created_at).toLocaleDateString("hr-HR")}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
