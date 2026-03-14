import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 bg-span-light">
      <div className="text-center max-w-lg">
        <div className="font-spartan font-black text-[6rem] text-span-teal/20 leading-none mb-4">404</div>
        <h1 className="font-spartan font-bold text-[1.8rem] text-span-navy mb-3">Page not found</h1>
        <p className="font-poppins text-[0.9rem] text-span-navy/50 mb-8">
          The page you are looking for does not exist or has been moved. Let us get you back on track.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
