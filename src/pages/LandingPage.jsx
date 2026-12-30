import { useEffect } from 'react'
import ButtonLink from '../components/ButtonLink.jsx'
import ProductPreview from '../features/landing/ProductPreview.jsx'
import { Features, HowItWorks, Questions } from '../features/landing/sections.jsx'
import WhySection from '../features/landing/WhySection.jsx'

/** What visitors see before they log in. */
export default function LandingPage() {
  // A link such as /#features opened from another page: the section only exists now.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <main>
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24">
        <h1 className="mx-auto max-w-5xl text-4xl leading-[1.12] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Ask your PDF. <br className="max-sm:hidden" />
          See <span className="headline-mark">the page</span> it came from.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted">
          Answers come with a page number and a chunk index, so you can check the exact passage yourself.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/register" className="min-h-12 px-6 text-base">
            Create an account
          </ButtonLink>
          <ButtonLink to="/login" variant="quiet" className="min-h-12 px-6 text-base">
            Log in
          </ButtonLink>
        </div>
        <div className="mx-auto mt-16 max-w-5xl">
          <ProductPreview />
        </div>
      </div>
      <WhySection />
      <HowItWorks />
      <Features />
      <Questions />
    </main>
  )
}
