'use client'

import Image from 'next/image'
import { useState, useCallback } from 'react'
import { useJsApiLoader } from '@react-google-maps/api'

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
if (!API_KEY) {
  throw new Error('GOOGLE_MAPS_API_KEY is not set')
}

function useGeocode() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const geocode = useCallback(async (address: string) => {
    setLoading(true)
    setError(null)

    try {
      const geocoder = new google.maps.Geocoder()
      const response = await geocoder.geocode({ address })

      if (response.results[0]) {
        const loc = response.results[0].geometry.location
        setLocation({ lat: loc.lat(), lng: loc.lng() })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Geocoding failed')
      console.error('Geocoding error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  return { location, loading, error, geocode }
}

export default function Home() {
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: API_KEY })
  const { location, loading, geocode } = useGeocode()

  const handleGetLocation = () => {
    geocode('Raleigh, NC')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{' '}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{' '}
            or the{' '}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{' '}
            center.
          </p>
          {location && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Raleigh, NC — Lat: {location.lat}, Lng: {location.lng}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <button
            onClick={handleGetLocation}
            disabled={loading || !isLoaded}
            className="flex h-12 w-full cursor-pointer items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
          >
            {!isLoaded
              ? 'Loading Maps...'
              : loading
              ? 'Getting Location...'
              : 'Get Location'}
          </button>
        </div>
      </main>
    </div>
  )
}
