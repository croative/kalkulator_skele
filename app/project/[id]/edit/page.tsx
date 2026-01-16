import { redirect, notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { LocationInput } from "@/components/location-input"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { AuthGuard } from "@/components/auth-guard"

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  if (!UUID_REGEX.test(id)) {
    notFound()
  }

  const supabase = await getSupabaseServerClient()

  const { data: project, error: projectError } = await supabase.from("projects").select("*").eq("id", id).single()

  if (projectError || !project) {
    notFound()
  }

  async function updateProject(formData: FormData) {
    "use server"

    const name = formData.get("name") as string
    const description = formData.get("description") as string
    const location_address = formData.get("location_address") as string
    const location_lat = formData.get("location_lat") as string
    const location_lng = formData.get("location_lng") as string

    const supabase = await getSupabaseServerClient()
    const { error } = await supabase
      .from("projects")
      .update({
        name,
        description,
        location_address: location_address || null,
        location_lat: location_lat ? Number.parseFloat(location_lat) : null,
        location_lng: location_lng ? Number.parseFloat(location_lng) : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)

    if (!error) {
      redirect(`/project/${id}`)
    }
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background p-3 sm:p-6 md:p-8">
        <div className="mx-auto max-w-3xl space-y-4 sm:space-y-6 md:space-y-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href={`/project/${id}`}>
              <Button variant="secondary" size="icon" className="h-10 w-10 border-2 border-secondary sm:h-11 sm:w-11">
                <ArrowLeft className="h-5 w-5 sm:h-4 sm:w-4" />
              </Button>
            </Link>
            <h1 className="font-mono text-xl font-bold uppercase tracking-tight text-foreground sm:text-2xl md:text-3xl">
              Uredi Projekt
            </h1>
          </div>

          <Card className="border-2 border-border">
            <CardHeader className="bg-secondary p-4 sm:p-6">
              <CardTitle className="font-mono text-base uppercase text-secondary-foreground sm:text-lg md:text-xl">
                Detalji Projekta
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-6 sm:p-6">
              <form action={updateProject} className="space-y-5 sm:space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-xs font-mono font-bold uppercase text-muted-foreground sm:text-sm"
                  >
                    Naziv Projekta *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={project.name}
                    placeholder="npr. Zgrada XYZ"
                    required
                    className="h-11 border-2 border-border bg-background text-base font-mono text-foreground sm:h-10 sm:text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold uppercase text-muted-foreground sm:text-sm">
                    Lokacija
                  </label>
                  <LocationInput
                    defaultAddress={project.location_address || undefined}
                    defaultLat={project.location_lat || undefined}
                    defaultLng={project.location_lng || undefined}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="description"
                    className="text-xs font-mono font-bold uppercase text-muted-foreground sm:text-sm"
                  >
                    Opis
                  </label>
                  <Textarea
                    id="description"
                    name="description"
                    defaultValue={project.description || ""}
                    placeholder="Dodatne informacije o projektu..."
                    rows={4}
                    className="min-h-[100px] border-2 border-border bg-background text-base font-mono text-foreground sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <Button
                    type="submit"
                    className="h-11 w-full border-2 border-primary bg-primary font-mono text-sm font-bold uppercase text-primary-foreground hover:bg-primary/90 sm:h-10 sm:w-auto"
                  >
                    Spremi Promjene
                  </Button>
                  <Link href={`/project/${id}`} className="w-full sm:w-auto">
                    <Button
                      type="button"
                      variant="secondary"
                      className="h-11 w-full border-2 border-secondary font-mono text-sm font-bold uppercase sm:h-10"
                    >
                      Odustani
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
