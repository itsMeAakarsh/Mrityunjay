import { useMemo, useState } from 'react'
import { BloodIcon } from '../components/Icons'
import { bloodBanks } from '../data/bloodBanks'

const typePillStyles = {
  'A+': 'bg-red-50 text-red-700 border-red-100',
  'A-': 'bg-orange-50 text-orange-700 border-orange-100',
  'B+': 'bg-blue-50 text-blue-700 border-blue-100',
  'B-': 'bg-sky-50 text-sky-700 border-sky-100',
  'O+': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'O-': 'bg-green-50 text-green-700 border-green-100',
  'AB+': 'bg-violet-50 text-violet-700 border-violet-100',
  'AB-': 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100',
}

export function BloodBanksPage() {
  const [selectedCity, setSelectedCity] = useState('Lucknow')

  const cityOptions = bloodBanks.map(({ city }) => city)
  const selectedBanks = useMemo(
    () => bloodBanks.find(({ city }) => city === selectedCity)?.banks ?? [],
    [selectedCity],
  )

  return (
    <div className="space-y-8">
      <section className="soft-section-bg rounded-[2rem] p-6 lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white/80 px-4 py-2 text-sm font-semibold text-red-700">
              <BloodIcon className="h-4 w-4" />
              Blood Availability Network
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950">Blood bank support by city</h1>
            <p className="text-base leading-7 text-slate-600">
              Check city-wise blood bank centers and common blood group availability. This demo uses
              curated mock inventory for emergency planning and faster awareness.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="blood-city-selector" className="mb-2 block text-sm font-semibold text-slate-700">
              Select city
            </label>
            <select
              id="blood-city-selector"
              value={selectedCity}
              onChange={(event) => setSelectedCity(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-red-300"
            >
              {cityOptions.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {selectedBanks.map((bank) => (
          <article
            key={bank.name}
            className="glass-card rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_75px_rgba(37,99,235,0.2)]"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex rounded-2xl bg-gradient-to-br from-red-500 to-cyan-500 p-2 text-white">
                <BloodIcon />
              </span>
              <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                {selectedCity}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">{bank.name}</h2>
            <p className="mt-2 text-sm text-slate-500">{bank.location}</p>

            <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Available blood groups</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {bank.bloodTypes.map((type) => (
                  <span
                    key={type}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${typePillStyles[type]}`}
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-3xl border border-slate-100 bg-white p-4">
              <div>
                <p className="text-sm text-slate-500">Contact desk</p>
                <p className="text-lg font-bold text-slate-900">{bank.contact}</p>
              </div>
              <a
                href={`tel:${bank.contact.replace(/\s+/g, '')}`}
                className="rounded-full bg-gradient-to-r from-blue-600 to-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-red-600"
              >
                Call now
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
