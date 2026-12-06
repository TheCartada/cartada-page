import { a11y } from '../data/content'

export function SkipLink() {
  return (
    <a className="skip-link" href="#conteudo">
      {a11y.skipLink}
    </a>
  )
}
