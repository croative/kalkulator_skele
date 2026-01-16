import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, MapPin, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { ScaffoldCalculator } from "@/components/calculator"
import { SurfaceManager } from "@/components/surface-manager"
import { ProtectedButton } from "@/components/protected-button"

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  if (!UUID_REGEX.test(id)) {
    notFound()
  }

  const supabase = await getSupabaseServerClient()

  const { data: project, error: projectError } = await supabase.from("projects").select("*").eq("id", id).single()

  if (projectError || !project) {
    notFound()
  }

  const { data: surfaces } = await supabase
    .from("surfaces")
    .select("*")
    .eq("project_id", id)
    .order("created_at", { ascending: true })

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link href="/projects">
              <Button variant="secondary" size="icon" className="border-2 border-secondary flex-shrink-0">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex-1 space-y-2">
              <h1 className="font-mono text-3xl font-bold uppercase tracking-tight text-foreground">{project.name}</h1>
              {project.description && <p className="text-sm text-muted-foreground font-mono">{project.description}</p>}
              {project.location_address && project.location_lat && project.location_lng ? (
                <a
                  href={`https://www.google.com/maps?q=${project.location_lat},${project.location_lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-mono transition-colors py-1"
                >
                  <MapPin className="h-4 w-4 flex-shrink-0 text-primary" />
                  <span>{project.location_address}</span>
                </a>
              ) : (
                <p className="text-xs text-muted-foreground/60 font-mono italic">Lokacija nije dodana</p>
              )}
            </div>
          </div>
          <ProtectedButton>
            <Link href={`/project/${id}/edit`} className="md:flex-shrink-0">
              <Button
                variant="secondary"
                className="border-2 border-secondary font-mono font-bold uppercase w-full md:w-auto"
              >
                <Pencil className="mr-2 h-4 w-4" />
                Uredi Projekt
              </Button>
            </Link>
          </ProtectedButton>
        </div>

        {/* Surface Manager */}
        <SurfaceManager projectId={id} surfaces={surfaces || []} />

        {/* Calculator Results */}
        {surfaces && surfaces.length > 0 && <ScaffoldCalculator surfaces={surfaces} showHeader={false} />}
      </div>
    </div>
  )
}
