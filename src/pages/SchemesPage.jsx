import { useMemo, useState } from 'react'
import { DocumentIcon } from '../components/Icons'
import { schemeCategories, schemes } from '../data/schemes'

const categoryStyles = {
  Government: 'bg-blue-50 text-blue-700 border-blue-100',
  NGO: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  CSR: 'bg-violet-50 text-violet-700 border-violet-100',
}

export function SchemesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredSchemes = useMemo(() => {
    return schemes.filter((scheme) => {
      const matchesCategory =
        selectedCategory === 'All' ? true : scheme.category === selectedCategory
      const content = `${scheme.name} ${scheme.eligibility} ${scheme.benefits} ${scheme.howToApply}`.toLowerCase()
      const matchesSearch = content.includes(searchTerm.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [searchTerm, selectedCategory])

  return (
    <div className="space-y-8">
      <section className="soft-section-bg rounded-[2rem] p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-semibold text-indigo-700">
              <DocumentIcon className="h-4 w-4" />
              Rich Healthcare Support Directory
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950">
              Government, NGO and CSR healthcare schemes
            </h1>
            <p className="text-base leading-7 text-slate-600">
              Browse a large, curated set of healthcare support schemes covering hospitalization,
              maternal care, medicines, elder care, nutrition, screenings, and charitable assistance.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by benefit or eligibility"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-300"
            />
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-indigo-300"
            >
              {schemeCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5">
            <p className="text-sm text-blue-700">Government schemes</p>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {schemes.filter((scheme) => scheme.category === 'Government').length}
            </p>
          </div>
          <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
            <p className="text-sm text-emerald-700">NGO programs</p>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {schemes.filter((scheme) => scheme.category === 'NGO').length}
            </p>
          </div>
          <div className="rounded-3xl border border-violet-100 bg-violet-50 p-5">
            <p className="text-sm text-violet-700">CSR initiatives</p>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {schemes.filter((scheme) => scheme.category === 'CSR').length}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredSchemes.map((scheme) => (
          <article
            key={scheme.name}
            className="glass-card rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_75px_rgba(37,99,235,0.2)]"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-2 text-white">
                <DocumentIcon />
              </span>
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${categoryStyles[scheme.category]}`}
            >
              {scheme.category}
            </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">{scheme.name}</h2>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-700">Eligibility</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{scheme.eligibility}</p>
              </div>
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-700">Benefits</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{scheme.benefits}</p>
              </div>
              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-700">How to apply</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{scheme.howToApply}</p>
              </div>
            </div>

            <a
              href={scheme.link}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-red-600"
            >
              Learn more
            </a>
          </article>
        ))}
      </section>
    </div>
  )
}
