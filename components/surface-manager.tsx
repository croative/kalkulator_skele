"use client"

import { useState, useEffect } from "react"
import { Plus, Edit, Trash2, X, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { isAuthenticated } from "@/lib/auth"
import type { Surface } from "@/lib/types"
import { useRouter } from "next/navigation"

interface SurfaceManagerProps {
  projectId: string
  surfaces: Surface[]
}

export function SurfaceManager({ projectId, surfaces: initialSurfaces }: SurfaceManagerProps) {
  const router = useRouter()
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: "", width: "", height: "" })
  const [isAuth, setIsAuth] = useState(false)

  useEffect(() => {
    setIsAuth(isAuthenticated())
  }, [])

  const handleAdd = async () => {
    if (!formData.name || !formData.width || !formData.height) return

    const supabase = getSupabaseBrowserClient()
    await supabase.from("surfaces").insert({
      project_id: projectId,
      name: formData.name,
      width: Number.parseFloat(formData.width),
      height: Number.parseFloat(formData.height),
    })

    setFormData({ name: "", width: "", height: "" })
    setIsAdding(false)
    router.refresh()
  }

  const handleEdit = async (id: string) => {
    if (!formData.name || !formData.width || !formData.height) return

    const supabase = getSupabaseBrowserClient()
    await supabase
      .from("surfaces")
      .update({
        name: formData.name,
        width: Number.parseFloat(formData.width),
        height: Number.parseFloat(formData.height),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)

    setFormData({ name: "", width: "", height: "" })
    setEditingId(null)
    router.refresh()
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Jeste li sigurni da želite obrisati ovu plohu?")) return

    const supabase = getSupabaseBrowserClient()
    await supabase.from("surfaces").delete().eq("id", id)
    router.refresh()
  }

  const startEdit = (surface: Surface) => {
    setEditingId(surface.id)
    setFormData({
      name: surface.name,
      width: surface.width.toString(),
      height: surface.height.toString(),
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setIsAdding(false)
    setFormData({ name: "", width: "", height: "" })
  }

  return (
    <Card className="border-2 border-border">
      <CardHeader className="bg-secondary">
        <div className="flex items-center justify-between">
          <CardTitle className="font-mono text-xl uppercase text-secondary-foreground">Plohe Projekta</CardTitle>
          {!isAdding && isAuth && (
            <Button
              onClick={() => setIsAdding(true)}
              size="sm"
              className="bg-accent text-accent-foreground border-2 border-accent font-mono font-bold uppercase hover:bg-accent/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Dodaj Plohu
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {/* Add Form */}
        {isAdding && (
          <div className="border-2 border-accent bg-accent/5 p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Naziv Plohe</label>
                <Input
                  placeholder="npr. Prednja fasada"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-2 border-border bg-background text-foreground font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Širina (m)</label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0"
                  value={formData.width}
                  onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                  className="border-2 border-border bg-background text-foreground font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Visina (m)</label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  className="border-2 border-border bg-background text-foreground font-mono"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleAdd}
                size="sm"
                className="bg-primary text-primary-foreground border-2 border-primary font-mono font-bold uppercase"
              >
                <Save className="mr-2 h-4 w-4" />
                Spremi
              </Button>
              <Button
                onClick={cancelEdit}
                size="sm"
                variant="secondary"
                className="border-2 border-secondary font-mono font-bold uppercase"
              >
                <X className="mr-2 h-4 w-4" />
                Odustani
              </Button>
            </div>
          </div>
        )}

        {/* Surfaces List */}
        {initialSurfaces.length === 0 && !isAdding ? (
          <div className="text-center py-8">
            <p className="font-mono text-muted-foreground">Nema dodanih ploha</p>
          </div>
        ) : (
          <div className="space-y-3">
            {initialSurfaces.map((surface) => (
              <div key={surface.id}>
                {editingId === surface.id ? (
                  <div className="border-2 border-primary bg-primary/5 p-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Naziv</label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="border-2 border-border bg-background text-foreground font-mono"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-bold uppercase text-muted-foreground">
                          Širina (m)
                        </label>
                        <Input
                          type="number"
                          step="0.01"
                          value={formData.width}
                          onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                          className="border-2 border-border bg-background text-foreground font-mono"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-bold uppercase text-muted-foreground">
                          Visina (m)
                        </label>
                        <Input
                          type="number"
                          step="0.01"
                          value={formData.height}
                          onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                          className="border-2 border-border bg-background text-foreground font-mono"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleEdit(surface.id)}
                        size="sm"
                        className="bg-primary text-primary-foreground border-2 border-primary font-mono font-bold uppercase"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        Spremi
                      </Button>
                      <Button
                        onClick={cancelEdit}
                        size="sm"
                        variant="secondary"
                        className="border-2 border-secondary font-mono font-bold uppercase"
                      >
                        <X className="mr-2 h-4 w-4" />
                        Odustani
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between border-2 border-border bg-card p-4">
                    <div className="flex-1">
                      <p className="font-mono font-bold text-foreground">{surface.name}</p>
                      <p className="font-mono text-sm text-muted-foreground">
                        {surface.width}m × {surface.height}m = {(surface.width * surface.height).toFixed(2)}m²
                      </p>
                    </div>
                    {isAuth && (
                      <div className="flex gap-2">
                        <Button
                          onClick={() => startEdit(surface)}
                          size="icon"
                          variant="secondary"
                          className="border-2 border-secondary"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={() => handleDelete(surface.id)}
                          size="icon"
                          variant="destructive"
                          className="border-2 border-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
