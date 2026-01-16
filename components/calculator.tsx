"use client"

import { Calculator, Package, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import type { Surface, CalculationResult } from "@/lib/types"
import { useState } from "react"

interface CalculatorProps {
  surfaces: Surface[]
  showHeader?: boolean
}

export function ScaffoldCalculator({ surfaces, showHeader = true }: CalculatorProps) {
  const [expandedSurfaces, setExpandedSurfaces] = useState<Set<number>>(new Set())

  const toggleSurface = (index: number) => {
    const newExpanded = new Set(expandedSurfaces)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedSurfaces(newExpanded)
  }

  const calculateSurface = (surface: Surface): CalculationResult => {
    const { width, height, name } = surface

    const n_p = Math.ceil(width / 3) // Number of fields (rounded up)
    const n_e = height / 2 // Number of floors
    const area = width * height // Calculate area in square meters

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

    return {
      name,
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
    }
  }

  const results = surfaces.map(calculateSurface)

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

  if (surfaces.length === 0) {
    return (
      <Card className="border-2 border-border">
        <CardContent className="p-12 text-center">
          <p className="font-mono text-muted-foreground">Nema unesenih ploha za izračun</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      {showHeader && (
        <div className="border-4 border-primary bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-3">
              <Calculator className="h-8 w-8 text-primary-foreground" />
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
      )}

      {/* Individual Results */}
      <div className="space-y-6">
        <h2 className="font-mono text-2xl font-bold uppercase tracking-tight text-foreground border-l-4 border-accent pl-4">
          Pojedinačni Izračuni
        </h2>

        {results.map((result, index) => {
          const isExpanded = expandedSurfaces.has(index)

          return (
            <Card key={index} className="border-2 border-border">
              <CardHeader
                className="bg-card cursor-pointer hover:bg-secondary/50 transition-colors"
                onClick={() => toggleSurface(index)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="font-mono text-lg uppercase text-card-foreground">{result.name}</CardTitle>
                    <CardDescription className="font-mono text-accent mt-2">
                      Dimenzije: {result.fields} polja × {result.floors.toFixed(1)} etaže
                      <span className="text-muted-foreground ml-2">
                        ({result.width}m × {result.height}m)
                      </span>
                    </CardDescription>
                    <div className="mt-3 space-y-1">
                      <div className="text-sm font-mono text-primary font-bold">
                        Kvadratura: {result.area.toFixed(2)} m²
                      </div>
                      <div className="text-xs font-mono text-muted-foreground">
                        Ukupno materijala:{" "}
                        {Object.values(result.elements)
                          .reduce((a, b) => a + b, 0)
                          .toFixed(0)}{" "}
                        kom
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleSurface(index)
                    }}
                  >
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </Button>
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(result.elements).map(([key, value]) => (
                      <div key={key} className="border-2 border-border bg-secondary p-3">
                        <div className="text-xs font-mono font-bold uppercase text-muted-foreground">
                          {key === "hProfiles" && "H-Profili (2m)"}
                          {key === "bases" && "Stope (50cm)"}
                          {key === "diagonals" && "Dijagonale (350cm)"}
                          {key === "commPlatforms" && "Kom. Podnice"}
                          {key === "stdPlatforms" && "Stand. Podnice (3m)"}
                          {key === "lengthRailings" && "Dužne Ograde"}
                          {key === "sideRailings" && "Bočne Ograde"}
                          {key === "finalHEnds" && "H-Kraj Ograde"}
                          {key === "finalLSupports" && "L-Nosač"}
                          {key === "anchoringSets" && "Setovi Sidrenja"}
                        </div>
                        <div className="text-2xl font-mono font-bold text-accent mt-1">{value.toFixed(0)}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      {/* Summary Table */}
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold uppercase text-muted-foreground mb-1">
                  Ukupna Površina za Naplatu
                </div>
                <div className="text-sm font-mono text-muted-foreground">
                  Zbroj svih kvadratura ({results.length} {results.length === 1 ? "ploha" : "plohe"})
                </div>
              </div>
              <div className="text-left md:text-right">
                <div className="font-mono text-5xl font-bold text-accent">{getTotalArea().toFixed(2)}
                  <span className="font-mono text-xl font-bold text-accent/80 pl-2">m²</span>
                </div>
                
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
