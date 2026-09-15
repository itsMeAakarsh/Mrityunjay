import { useEffect, useMemo, useState } from 'react'
import { HospitalIcon } from '../components/Icons'
import { citiesData, cityNames } from '../data/cities'
import { calculateDistance, formatDistance } from '../utils/geo'

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

export function HospitalsPage() {
  const geolocationSupported = typeof navigator !== 'undefined' && 'geolocation' in navigator
  const [selectedCity, setSelectedCity] = useState(cityNames[0])
  const [userLocation, setUserLocation] = useState(null)
  const [locationStatus, setLocationStatus] = useState(
    geolocationSupported
      ? 'Enable location to sort nearest hospitals first.'
      : 'Geolocation is not supported in this browser.',
  )

  useEffect(() => {
    if (!geolocationSupported) {
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserLocation({ lat: coords.latitude, lng: coords.longitude })
        setLocationStatus('Nearby hospitals are sorted using your current location.')
      },
      () => {
        setLocationStatus('Location permission denied. Showing city hospitals by bed capacity.')
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    )
  }, [geolocationSupported])

  const hospitals = useMemo(() => {
    const currentCity = citiesData.find(({ city }) => city === selectedCity)
    if (!currentCity) {
      return []
    }

    return currentCity.hospitals
      .map((hospital) => {
        const totalBeds = hospital.emergencyBeds + hospital.icuBeds
        const rating = hospital.rating ?? 4.0
        const bloodUnitsByType =
          hospital.bloodUnitsByType ??
          { 'A+': 20, 'A-': 8, 'B+': 20, 'B-': 8, 'O+': 20, 'O-': 8, 'AB+': 20, 'AB-': 8 }
        const totalBloodUnits = Object.values(bloodUnitsByType).reduce((total, units) => total + units, 0)
        const distance = userLocation
          ? calculateDistance(userLocation.lat, userLocation.lng, hospital.lat, hospital.lng)
          : null

        return {
          ...hospital,
          totalBeds,
          rating,
          bloodUnitsByType,
          totalBloodUnits,
          distance,
        }
      })
      .sort((firstHospital, secondHospital) => {
        if (userLocation && firstHospital.distance !== secondHospital.distance) {
          return firstHospital.distance - secondHospital.distance
        }

        return secondHospital.totalBeds - firstHospital.totalBeds
      })
  }, [selectedCity, userLocation])

  const bestHospital = useMemo(() => {
    if (!hospitals.length) {
      return null
    }

    return [...hospitals].sort((firstHospital, secondHospital) => {
      const firstScore =
        firstHospital.totalBeds +
        firstHospital.rating * 15 +
        firstHospital.totalBloodUnits * 0.08 -
        (typeof firstHospital.distance === 'number' ? firstHospital.distance * 1.2 : 0)
      const secondScore =
        secondHospital.totalBeds -
        (typeof secondHospital.distance === 'number' ? secondHospital.distance * 1.2 : 0) +
        secondHospital.rating * 15 +
        secondHospital.totalBloodUnits * 0.08

      return secondScore - firstScore
    })[0]
  }, [hospitals])

  const nearbyHospitals = useMemo(() => {
    if (!userLocation) {
      return []
    }

    return hospitals.slice(0, 4)
  }, [hospitals, userLocation])

  return (
    <div className="space-y-8">
      <section className="soft-section-bg rounded-[2rem] p-6 lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700">
              <HospitalIcon className="h-4 w-4" />
              Emergency Hospital Finder
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950">Find emergency hospitals by city</h1>
            <p className="text-base leading-7 text-slate-600">
              Choose a city to see curated hospitals, real-style contact details, capacity signals,
              and Google Maps directions. When location is available, the nearest hospitals appear first.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="city-selector" className="mb-2 block text-sm font-semibold text-slate-700">
              Select city
            </label>
            <select
              id="city-selector"
              value={selectedCity}
              onChange={(event) => setSelectedCity(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-slate-700 outline-none ring-0 transition focus:border-blue-400"
            >
              {cityNames.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass-card rounded-3xl p-5">
            <p className="text-sm font-semibold text-slate-900">Geolocation status</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{locationStatus}</p>
          </div>

          {bestHospital && (
            <div className="glass-card rounded-3xl border-emerald-200 p-5">
              <p className="text-sm font-semibold text-emerald-700">Best hospital match</p>
              <p className="mt-2 text-xl font-bold text-slate-900">{bestHospital.name}</p>
              <p className="mt-2 text-sm text-slate-600">{bestHospital.specialty}</p>
              <p className="mt-2 text-sm font-semibold text-amber-600">Rating: {bestHospital.rating} / 5</p>
              <p className="mt-3 text-sm font-semibold text-slate-700">
                {bestHospital.totalBeds} total critical beds available
              </p>
              <p className="mt-1 text-sm font-semibold text-rose-700">
                {bestHospital.totalBloodUnits} blood units available across all groups
              </p>
            </div>
          )}
        </div>

        {nearbyHospitals.length > 0 && (
          <div className="glass-card mt-6 rounded-3xl p-5">
            <p className="text-sm font-semibold text-blue-700">Nearby hospitals list</p>
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              {nearbyHospitals.map((hospital, index) => (
                <div
                  key={hospital.name}
                  className="flex items-center justify-between rounded-2xl border border-blue-100 bg-white px-4 py-3"
                >
                  <p className="text-sm font-semibold text-slate-700">
                    {index + 1}. {hospital.name}
                  </p>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {formatDistance(hospital.distance)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {hospitals.map((hospital) => {
          const isBestHospital = bestHospital?.name === hospital.name

          return (
            <article
              key={hospital.name}
              className={`glass-card rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 ${
                isBestHospital ? 'border-emerald-200 shadow-[0_30px_70px_rgba(16,185,129,0.18)]' : 'hover:shadow-[0_32px_75px_rgba(37,99,235,0.18)]'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {selectedCity}
                    </span>
                    {isBestHospital && (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        Best match
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{hospital.name}</h2>
                    <p className="mt-2 text-sm text-slate-500">{hospital.location}</p>
                  </div>

                  <p className="inline-flex rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-600">
                    {hospital.specialty}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="rounded-3xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                    {formatDistance(hospital.distance)}
                  </div>
                  <div className="rounded-3xl border border-amber-100 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                    Rating: {hospital.rating} / 5
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-blue-100 bg-blue-50 p-4">
                  <p className="text-sm text-blue-700">Emergency beds</p>
                  <p className="mt-1 text-3xl font-black text-slate-900">{hospital.emergencyBeds}</p>
                </div>
                <div className="rounded-3xl border border-red-100 bg-red-50 p-4">
                  <p className="text-sm text-red-700">ICU beds</p>
                  <p className="mt-1 text-3xl font-black text-slate-900">{hospital.icuBeds}</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Contact</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">{hospital.contact}</p>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-rose-100 bg-rose-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-rose-700">Blood units by blood group</p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-rose-700">
                    Total: {hospital.totalBloodUnits} units
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {bloodGroups.map((group) => (
                    <div key={group} className="rounded-2xl border border-rose-100 bg-white p-3">
                      <p className="text-xs font-semibold text-slate-500">{group}</p>
                      <p className="mt-1 text-xl font-black text-slate-900">{hospital.bloodUnitsByType[group]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${hospital.lat},${hospital.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-cyan-600"
                >
                  Open in Google Maps
                </a>
                <a
                  href={`tel:${hospital.contact.replace(/\s+/g, '')}`}
                  className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
                >
                  Call hospital
                </a>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
