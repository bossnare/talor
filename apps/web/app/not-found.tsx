import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-5 text-center">
      <div className="flex flex-col items-center gap-5">
        <span className="font-mono text-sm text-muted-foreground">404</span>
        <h1 className="text-3xl font-semibold tracking-tight">This page wandered off.</h1>
        <Link href="/" className={buttonVariants()}>
          Back home
        </Link>
      </div>
    </main>
  )
}
