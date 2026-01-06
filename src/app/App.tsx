import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ParaQuem } from './components/ParaQuem';
import { Sobre } from './components/Sobre';
import { Servicos } from './components/Servicos';
import { Diferenciais } from './components/Diferenciais';
import { Contato } from './components/Contato';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ParaQuem />
        <Sobre />
        <Servicos />
        <Diferenciais />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
