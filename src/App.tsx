import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Path } from './components/Path'
import { Skills } from './components/Skills'
import { Work } from './components/Work'
import { useReveals } from './hooks/useReveals'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  useReveals()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Path />
        <Contact />
      </main>
    </>
  )
}
