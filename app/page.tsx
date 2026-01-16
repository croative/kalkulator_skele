"use client"

import { useState } from "react"
import { Calculator, Plus, X, Package, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

interface SurfaceInput {
  id: string
  name: string
  width: string
  height: string
}

interface CalculationResult {
  name: string
  width: number
  height: number
  area: number
  fields: number
  floors: number
  elements: {
    hProfiles: number
    bases: number
    diagonals: number
    commPlatforms: number
    stdPlatforms: number
    lengthRailings: number
    sideRailings: number
    finalHEnds: number
    finalLSupports: number
    anchoringSets: number
  }
}

export default function ScaffoldCalculator() {
  const [surfaces, setSurfaces] = useState<SurfaceInput[]>([{ id: "1", name: "", width: "", height: "" }])
  const [results, setResults] = useState<CalculationResult[]>([])

  const addSurface = () => {
    setSurfaces([...surfaces, { id: Date.now().toString(), name: "", width: "", height: "" }])
  }

  const removeSurface = (id: string) => {
    if (surfaces.length > 1) {
      setSurfaces(surfaces.filter((s) => s.id !== id))
    }
  }

  const updateSurface = (id: string, field: keyof SurfaceInput, value: string) => {
    setSurfaces(surfaces.map((s) => (s.id === id ? { ...s, [field]: value } : s)))
  }

  const calculate = () => {
    const calculations: CalculationResult[] = []

    surfaces.forEach((surface) => {
      const width = Number.parseFloat(surface.width)
      const height = Number.parseFloat(surface.height)

      if (!surface.name || isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
        return
      }

      const n_p = Math.ceil(width / 3)
      const n_e = height / 2
      const area = width * height

      const hProfiles = (n_p + 1) * n_e
      const bases = (n_p + 1) * 2
      const diagonals = Math.ceil(n_p / 4) * n_e
      const commPlatforms = n_e
      const stdPlatforms = n_p * 2 * n_e - n_e * 2
      const lengthRailings = n_p * 2 * (n_e + 1)
      const sideRailings = 2 * (n_e - 1)
      const finalHEnds = 2
      const finalLSupports = n_p + 1 - 2
      const anchorLevels = Math.ceil(n_e / 3)
      const setsPerLevel = 2 + Math.floor((n_p - 1) / 4)
      const anchoringSets = setsPerLevel * anchorLevels

      calculations.push({
        name: surface.name,
        width,
        height,
        area,
        fields: n_p,
        floors: n_e,
        elements: {
          hProfiles,
          bases,
          diagonals,
          commPlatforms,
          stdPlatforms,
          lengthRailings,
          sideRailings,
          finalHEnds,
          finalLSupports,
          anchoringSets,
        },
      })
    })

    setResults(calculations)
  }

  const getTotals = () => {
    return results.reduce(
      (acc, result) => {
        return {
          hProfiles: acc.hProfiles + result.elements.hProfiles,
          bases: acc.bases + result.elements.bases,
          diagonals: acc.diagonals + result.elements.diagonals,
          commPlatforms: acc.commPlatforms + result.elements.commPlatforms,
          stdPlatforms: acc.stdPlatforms + result.elements.stdPlatforms,
          lengthRailings: acc.lengthRailings + result.elements.lengthRailings,
          sideRailings: acc.sideRailings + result.elements.sideRailings,
          finalHEnds: acc.finalHEnds + result.elements.finalHEnds,
          finalLSupports: acc.finalLSupports + result.elements.finalLSupports,
          anchoringSets: acc.anchoringSets + result.elements.anchoringSets,
        }
      },
      {
        hProfiles: 0,
        bases: 0,
        diagonals: 0,
        commPlatforms: 0,
        stdPlatforms: 0,
        lengthRailings: 0,
        sideRailings: 0,
        finalHEnds: 0,
        finalLSupports: 0,
        anchoringSets: 0,
      },
    )
  }

  const getTotalArea = () => {
    return results.reduce((acc, result) => acc + result.area, 0)
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="border-4 border-primary bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-3">
              <Calculator className="h-4 w-4 md:h-8 md:w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-mono text-3xl font-bold uppercase tracking-tight text-foreground">
                Kalkulator Skele PIN 74
              </h1>
              <p className="text-sm text-muted-foreground font-mono">
                Stručni kalkulator za specifikaciju materijala modularne skele s H-profilima
              </p>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <Card className="border-2 border-border">
          <CardHeader className="bg-secondary">
            <CardTitle className="font-mono text-xl uppercase text-secondary-foreground">Unos Ploha</CardTitle>
            <CardDescription className="font-mono text-muted-foreground">
              Format: Naziv plohe, Širina (m), Visina (m)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            {surfaces.map((surface, index) => (
              <div key={surface.id} className="grid grid-cols-1 gap-4 md:grid-cols-[2fr_1fr_1fr_auto] items-end">
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold uppercase text-muted-foreground">
                    Naziv Plohe {index + 1}
                  </label>
                  <Input
                    placeholder="npr. Prednja fasada"
                    value={surface.name}
                    onChange={(e) => updateSurface(surface.id, "name", e.target.value)}
                    className="border-2 border-border bg-background text-foreground font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Širina (m)</label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={surface.width}
                    onChange={(e) => updateSurface(surface.id, "width", e.target.value)}
                    className="border-2 border-border bg-background text-foreground font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Visina (m)</label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={surface.height}
                    onChange={(e) => updateSurface(surface.id, "height", e.target.value)}
                    className="border-2 border-border bg-background text-foreground font-mono"
                  />
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeSurface(surface.id)}
                  disabled={surfaces.length === 1}
                  className="border-2 border-destructive"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}

            <div className="flex gap-4 pt-4">
              <Button
                onClick={addSurface}
                variant="secondary"
                className="border-2 border-secondary font-mono font-bold uppercase"
              >
                <Plus className="mr-2 h-4 w-4" />
                Dodaj Plohu
              </Button>
              <Button
                onClick={calculate}
                className="bg-primary text-primary-foreground border-2 border-primary font-mono font-bold uppercase hover:bg-primary/90"
              >
                <Calculator className="mr-2 h-4 w-4" />
                Izračunaj
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Individual Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-mono text-2xl font-bold uppercase tracking-tight text-foreground border-l-4 border-accent pl-4">
              Pojedinačni Izračuni
            </h2>

            {results.map((result, index) => (
              <Card key={index} className="border-2 border-border">
                <CardHeader className="bg-card">
                  <CardTitle className="font-mono text-lg uppercase text-card-foreground">{result.name}</CardTitle>
                  <CardDescription className="font-mono text-accent">
                    Dimenzije: {result.fields} polja × {result.floors.toFixed(1)} etaže
                    <span className="text-muted-foreground ml-2">
                      ({result.width}m × {result.height}m)
                    </span>
                    <span className="block mt-1 text-primary font-bold">Kvadratura: {result.area.toFixed(2)} m²</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(result.elements).map(([key, value]) => (
                      <div key={key} className="border-2 border-border bg-secondary p-3">
                        <div className="text-xs font-mono font-bold uppercase text-muted-foreground">
                          {key === "hProfiles" && "H-Profili (2m)"}
                          {key === "bases" && "Stope (50cm)"}
                          {key === "diagonals" && "Dijagonale (350cm)"}
                          {key === "commPlatforms" && "Komunikacijske Podnice"}
                          {key === "stdPlatforms" && "Standardne Podnice (3m)"}
                          {key === "lengthRailings" && "Dužne Ograde (Šipke)"}
                          {key === "sideRailings" && "Bočne Zaštitne Ograde"}
                          {key === "finalHEnds" && "Završni H-Kraj (Ograda Vrha)"}
                          {key === "finalLSupports" && "Završni L-Nosač (Ograda Vrha)"}
                          {key === "anchoringSets" && "Setovi Sidrenja (Sidro + Ruka + Spojnica)"}
                        </div>
                        <div className="text-2xl font-mono font-bold text-primary mt-1">{value.toFixed(0)}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Summary Table */}
        {results.length > 0 && (
          <Card className="border-4 border-primary">
            <CardHeader className="bg-primary">
              <div className="flex items-center gap-3">
                <Package className="h-6 w-6 text-primary-foreground" />
                <CardTitle className="font-mono text-2xl font-bold uppercase text-primary-foreground">
                  Zbirna Lista za Ukrcaj
                </CardTitle>
              </div>
              <CardDescription className="font-mono text-primary-foreground/80">
                Ukupna količina materijala za sve plohe
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {Object.entries(getTotals()).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between border-2 border-border bg-card p-4">
                      <span className="font-mono text-sm font-bold uppercase text-card-foreground">
                        {key === "hProfiles" && "H-Profili (2m)"}
                        {key === "bases" && "Stope (50cm)"}
                        {key === "diagonals" && "Dijagonale (350cm)"}
                        {key === "commPlatforms" && "Komunikacijske Podnice"}
                        {key === "stdPlatforms" && "Standardne Podnice (3m)"}
                        {key === "lengthRailings" && "Dužne Ograde (Šipke)"}
                        {key === "sideRailings" && "Bočne Zaštitne Ograde"}
                        {key === "finalHEnds" && "Završni H-Kraj (Ograda Vrha)"}
                        {key === "finalLSupports" && "Završni L-Nosač (Ograda Vrha)"}
                        {key === "anchoringSets" && "Setovi Sidrenja (Sidro + Ruka + Spojnica)"}
                      </span>
                      <span className="font-mono text-3xl font-bold text-primary">{value.toFixed(0)}</span>
                    </div>
                    <Separator className="bg-border" />
                  </div>
                ))}
              </div>
              <div className="mt-8 border-4 border-accent bg-accent/10 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-mono font-bold uppercase text-muted-foreground mb-1">
                      Ukupna Površina za Naplatu
                    </div>
                    <div className="text-sm font-mono text-muted-foreground">
                      Zbroj svih kvadratura ({results.length} {results.length === 1 ? "ploha" : "plohe"})
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-5xl font-bold text-accent">{getTotalArea().toFixed(2)}</div>
                    <div className="font-mono text-xl font-bold text-accent/80">m²</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <footer className="border-t-2 border-border pt-6 pb-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs font-mono text-muted-foreground">
              © 2026 Kalkulator Skele PIN 74. Sva prava pridržana.
            </p>
            <Link href="/projects">
              <Button
                variant="ghost"
                size="sm"
                className="font-mono text-xs text-muted-foreground hover:text-foreground"
              >
                <FolderOpen className="mr-2 h-3 w-3" />
                Upravljanje projektima
              </Button>
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
