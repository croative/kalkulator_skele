"use client"

import { useEffect, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { MapPin } from "lucide-react"

interface LocationInputProps {
  defaultAddress?: string
  defaultLat?: number
  defaultLng?: number
  onLocationSelect?: (address: string, lat: number, lng: number) => void
}

export function LocationInput({ defaultAddress, defaultLat, defaultLng, onLocationSelect }: LocationInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const latInputRef = useRef<HTMLInputElement>(null)
  const lngInputRef = useRef<HTMLInputElement>(null)
  const [address, setAddress] = useState(defaultAddress || "")
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Fetch API key from server
    fetch("/api/maps-config")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError("Google Maps API nije konfiguriran")
          return
        }

        // Load Google Maps script
        if (typeof window !== "undefined" && !window.google?.maps) {
          const script = document.createElement("script")
          script.src = `https://maps.googleapis.com/maps/api/js?key=${data.apiKey}&libraries=places`
          script.async = true
          script.defer = true

          script.onload = () => {
            setIsLoaded(true)
            setError(null)
          }

          script.onerror = () => {
            setError("Google Maps se nije uspio učitati")
          }

          document.head.appendChild(script)
        } else if (window.google?.maps) {
          setIsLoaded(true)
        }
      })
      .catch(() => {
        setError("Greška pri dohvaćanju konfiguracije")
      })
  }, [])

  useEffect(() => {
    if (!isLoaded || !inputRef.current || !window.google?.maps?.places) return

    try {
      const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
        types: ["address"],
        fields: ["formatted_address", "geometry"],
      })

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace()

        if (place?.geometry?.location) {
          const address = place.formatted_address || ""
          const lat = place.geometry.location.lat()
          const lng = place.geometry.location.lng()

          setAddress(address)

          // Update hidden inputs
          if (latInputRef.current) latInputRef.current.value = lat.toString()
          if (lngInputRef.current) lngInputRef.current.value = lng.toString()

          onLocationSelect?.(address, lat, lng)
        }
      })
    } catch (err) {
      setError("Greška pri inicijalizaciji Google Maps")
      console.error("Google Maps autocomplete error:", err)
    }
  }, [isLoaded, onLocationSelect])

  return (
    <div className="space-y-2">
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground sm:h-4 sm:w-4" />
        <Input
          ref={inputRef}
          type="text"
          name="location_address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder={error ? "Google Maps nije dostupan - unesite adresu ručno" : "Unesite adresu..."}
          className="h-11 border-2 border-border bg-background pl-11 text-base font-mono text-foreground sm:h-10 sm:pl-10 sm:text-sm"
        />
        <input ref={latInputRef} type="hidden" name="location_lat" defaultValue={defaultLat} />
        <input ref={lngInputRef} type="hidden" name="location_lng" defaultValue={defaultLng} />
      </div>
      {error && (
        <p className="text-xs font-mono text-yellow-500 sm:text-xs">
          {error}. Možete nastaviti bez Google Maps integracije.
        </p>
      )}
    </div>
  )
}

// Add TypeScript types for Google Maps
declare global {
  interface Window {
    google: any
  }
}
