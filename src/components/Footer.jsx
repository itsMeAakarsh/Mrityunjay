import { BrandWordmark } from './BrandWordmark'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div>
            <p className="leading-none">
              <BrandWordmark className="text-xl" />
            </p>
            <p>Smart healthcare support platform.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <span>Hospitals</span>
          <span>Blood Banks</span>
          <span>Government Schemes</span>
        </div>
      </div>
    </footer>
  )
}
