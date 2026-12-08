import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="container page">
      <h1 className="page-title">404 — page not found</h1>
      <p className="page-lead">That route does not exist in this portfolio.</p>
      <Link to="/">Go home</Link>
    </div>
  )
}
