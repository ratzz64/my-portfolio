import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { buttonClass } from '../components/ui/button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound({ what = 'page' }: { what?: string }) {
  useDocumentTitle('Not found')
  return (
    <section className="sheet-grid flex min-h-[80vh] items-center pt-16">
      <div className="container-page">
        <p className="font-mono text-sm text-datum">ERR 404 · OPEN CIRCUIT</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">This {what} doesn't exist.</h1>
        <p className="mt-4 max-w-prose text-lg text-muted">The link may be outdated, or the {what} was renamed. Everything else is still connected.</p>
        <Link to="/" className={`${buttonClass('primary')} mt-8`}>
          <ArrowLeft className="size-4" /> Back to the portfolio
        </Link>
      </div>
    </section>
  )
}
