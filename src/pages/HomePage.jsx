import { Link } from 'react-router-dom'
import { BrandWordmark } from '../components/BrandWordmark'
import { BloodIcon, DocumentIcon, HospitalIcon } from '../components/Icons'

const quickActions = [
  {
    title: 'Find Hospitals',
    description: 'Browse city-wise emergency hospitals, ICU capacity, contacts, and map directions.',
    to: '/hospitals',
    accent: 'from-blue-500 to-cyan-400',
    icon: HospitalIcon,
  },
  {
    title: 'Blood Banks',
    description: 'View mock blood bank availability by city with common blood groups in stock.',
    to: '/blood-banks',
    accent: 'from-red-500 to-rose-400',
    icon: BloodIcon,
  },
  {
    title: 'Government Schemes',
    description: 'Explore rich government, NGO, and CSR healthcare support schemes in one place.',
    to: '/schemes',
    accent: 'from-sky-600 to-indigo-500',
    icon: DocumentIcon,
  },
]

const trustStats = [
  { label: 'Cities Covered', value: '5' },
  { label: 'Hospitals Listed', value: '30' },
  { label: 'Health Schemes', value: '25+' },
]

export function HomePage() {
  return (
    <div className="space-y-12">
      <section className="soft-section-bg relative overflow-hidden rounded-[2rem] p-6 xl:p-12">
        <div className="absolute -left-24 top-16 h-56 w-56 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-red-100 blur-3xl" />

        <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Smart Emergency Healthcare Support System
            </span>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                <BrandWordmark className="text-5xl sm:text-6xl lg:text-7xl" />
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                Quickly find nearby emergency hospitals, blood banks, and healthcare support schemes across major Indian cities through curated data and a modern, mobile-friendly interface.

              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/hospitals"
                className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Explore Hospitals
              </Link>
              <Link
                to="/schemes"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                View Schemes
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {trustStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                  <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-card rounded-[2rem] p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white">
                  +
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
                    Emergency Ready
                  </p>
                  <p className="text-lg font-bold text-slate-900">Indian healthcare response hub</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-5 shadow-lg shadow-blue-100/60">
                  <p className="text-sm font-semibold text-slate-500">Live-style triage view</p>
                  <p className="mt-2 text-3xl font-black text-slate-900">Nearest care</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Geolocation sorts hospitals by distance so patients can identify the fastest
                    available emergency option.
                  </p>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-red-500 p-5 text-white shadow-lg shadow-blue-200">
                  <p className="text-sm font-semibold text-slate-300">Network</p>
                  <p className="mt-2 text-3xl font-black">5 Cities</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    City-linked healthcare access covering hospitals, blood banks, and verified
                    support schemes.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-blue-100 bg-blue-50 p-4 text-sm font-semibold text-blue-700">
                Rapid emergency support guidance for patients and families
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="soft-section-bg rounded-[2rem] p-6 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
            <HospitalIcon />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Core Service Modules</h2>
            <p className="text-sm text-slate-600">Access healthcare tools designed for emergency coordination</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon

            return (
          <Link
            key={action.title}
            to={action.to}
            className="glass-card group rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_75px_rgba(37,99,235,0.2)]"
          >
            <div className="mb-5 flex items-center gap-3">
              <div
                className={`inline-flex rounded-2xl bg-gradient-to-br p-3 text-lg font-bold text-white ${action.accent}`}
              >
                <Icon />
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Smart module
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{action.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{action.description}</p>
            <span className="mt-6 inline-flex text-sm font-semibold text-blue-700 transition group-hover:translate-x-1">
              Open section
            </span>
          </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
