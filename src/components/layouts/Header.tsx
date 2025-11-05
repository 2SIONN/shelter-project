import Nav from '@/components/layouts/Nav'
export default function Header() {
  return (
    <header>
      <div className="container mx-auto py-4 flex items-center justify-between">
        <h1>
          <a href="/" className="text-xl font-bold">
            Adoption Center
          </a>
        </h1>
        <Nav />
      </div>
    </header>
  )
}
