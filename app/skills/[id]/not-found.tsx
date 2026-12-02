import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="p-4 max-w-md mx-auto flex flex-col gap-4 p-4">
      <h2>404 - Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/">Return Home</Link>
    </section>
  )
}