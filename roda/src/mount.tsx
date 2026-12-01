import { createRoot } from "react-dom/client"
import { WorksWheel, type WorksWheelItem } from "./components/ui/works-wheel"

// As obras da FT. Fotos reais de campo. Em 01/12 saíram as animações com a marca do frigorífico cliente nas caixas
// e a logo da Agil (pedido do Lucas: nada de logomarca de terceiros sem autorização); entraram fotos novas já desfocadas.
const m = (f: string) => `media/ww/${f}`

const works: WorksWheelItem[] = [
  { title: "Painéis em montagem", image: m("paineis-montagem.webp"), alt: "Painéis elétricos em montagem com inversores, disjuntor geral e canaletas organizadas" },
  { title: "Painel de inversores", image: m("painel-siemens.webp"), alt: "Painel montado com inversores de frequência em rede" },
  { title: "Servoacionamentos", image: m("sew.webp"), alt: "Servoconversores ligados no painel de automação" },
  { title: "Linha de aves", image: m("linha-de-frango.webp"), alt: "Linha de processamento de frango em aço inox instalada no frigorífico" },
  { title: "Robô paletizador", image: m("robo-paletizador.webp"), alt: "Técnico da FT na manutenção da garra de um robô paletizador" },
  { title: "Painel CLP", image: m("clp.webp"), alt: "Painel de automação com CLP e bornes organizados" },
  { title: "Inversores", image: m("inversores.webp"), alt: "Três fileiras de inversores em rede" },
  { title: "Montagem de linha", image: m("montagem-de-linha.webp"), alt: "Montagem de linha de esteiras e nórias em frigorífico de aves" },
  { title: "Sala climatizada", image: m("sala-climatizada.webp"), alt: "Sala climatizada de frigorífico com evaporadores e esteiras de inox" },
  { title: "Rede e controle", image: m("rede.webp"), alt: "Painel com controlador, rede industrial e cartões de entrada e saída" },
  { title: "Montagem", image: m("montagem.webp"), alt: "Detalhe da montagem dos inversores e partidas de motor" },
]

const el = document.getElementById("roda-obras")
if (el) createRoot(el).render(<WorksWheel items={works} label="Obras FT" action="" />)
