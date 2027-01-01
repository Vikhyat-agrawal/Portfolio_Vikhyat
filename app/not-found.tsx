import Link from "next/link"
export default function NotFound() {
  return <div className="container inner-page"><p className="eyebrow"><span />Page not found</p><h1>This page isn’t available.</h1><p>Explore the portfolio from the homepage.</p><Link className="button button-primary" href="/">Back to home</Link></div>
}
