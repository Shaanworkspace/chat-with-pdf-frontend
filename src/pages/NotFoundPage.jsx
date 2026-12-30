import TextLink from '../components/TextLink.jsx'

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col justify-center px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">This page does not exist</h1>
      <p className="mt-3">
        <TextLink to="/">Go to the home page</TextLink>
      </p>
    </main>
  )
}
