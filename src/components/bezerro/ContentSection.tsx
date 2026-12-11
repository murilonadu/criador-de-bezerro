import itemSinal from "@/assets/bezerro/item-sinal.webp";
import itemDiferencie from "@/assets/bezerro/item-diferencie.webp";
import itemPoucos from "@/assets/bezerro/item-poucos.webp";
import itemErro from "@/assets/bezerro/item-erro.webp";
import itemEvitar from "@/assets/bezerro/item-evitar.webp";
import { memo } from "react";
import projetosGrid from "@/assets/bezerro/fichas-grade.webp";
import projetosGridSm from "@/assets/bezerro/fichas-grade-800.webp";

const AMBIENTES = ["Parto e 24 horas", "Doenças pelo sintoma", "Colostro e aleitamento", "Vacina e vermífugo", "Desmama", "Bezerreiro"];


// Fixed dimensions to prevent CLS
const PROJETOS_IMAGE_WIDTH = 1080;
const PROJETOS_IMAGE_HEIGHT = 846;
import capa1 from "@/assets/bezerro/bonus-capa-1.webp";
import capa2 from "@/assets/bezerro/bonus-capa-2.webp";
import capa3 from "@/assets/bezerro/bonus-capa-3.webp";
import capa4 from "@/assets/bezerro/bonus-capa-4.webp";

const BONUS = [
  { capa: capa1, titulo: "Calendário Sanitário da Cria", de: "R$ 27,00" },
  { capa: capa2, titulo: "Projetos de Bezerreiro e Casinha Tropical", de: "R$ 47,00" },
  { capa: capa3, titulo: "Planilha de Nascimentos, Pesagens e Perdas", de: "R$ 37,00" },
  { capa: capa4, titulo: "Tabela de Colostro e Aleitamento", de: "R$ 29,00" },
];

const BonusExplicados = () => (
  <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#fbf8f2_0%,#eef3e6_100%)] border-2 border-[#8fd0a0] shadow-[0_0_0_5px_rgba(143,208,160,0.22),0_12px_32px_rgba(61,138,74,0.28)] px-4 pt-7 pb-6 md:px-8 md:pt-9">
    <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#3d8a4a]/15 blur-2xl pointer-events-none" />
    <div className="relative text-center">
      <p className="text-3xl">🎁</p>
      <h3 className="mt-1 text-xl md:text-3xl font-extrabold font-poppins text-[#2e7a42] leading-tight">OS BÔNUS ABAIXO SÃO <span className="bg-gradient-to-r from-[#d9a521] to-[#b07d12] bg-clip-text text-transparent">EXCLUSIVOS DO PACOTE PREMIUM</span></h3>
      <span className="mt-3 inline-block bg-gradient-to-r from-[#f2c54e] to-[#d99a1f] text-[#1f3d26] text-sm md:text-base font-extrabold px-4 py-1.5 rounded-full shadow-[0_3px_0_#a8740f] -rotate-1">R$ 140 EM BÔNUS</span>
    </div>
    <div className="relative mt-6 space-y-3">
      {BONUS.map((b) => (
        <div key={b.titulo} className="flex gap-3.5 items-center bg-white rounded-2xl border border-[#e3dccb] p-3 shadow-[0_3px_10px_rgba(31,61,38,0.08)]">
          <img src={b.capa} alt={b.titulo} width={300} height={450} loading="lazy" decoding="async" className="w-[78px] md:w-[96px] h-auto flex-none drop-shadow-md -rotate-2" />
          <div className="min-w-0">
            <p className="font-extrabold font-poppins text-[#a87412] text-[15px] md:text-lg leading-tight">{b.titulo}</p>
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <span className="text-[#C8322B] text-sm font-bold line-through">Valor: {b.de}</span>
              <span className="bg-[#2F7D3A] text-white text-xs font-extrabold px-2.5 py-1 rounded-full">✓ GRÁTIS</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="relative mt-5 text-center">
      <p className="text-[#4b5a46] text-sm">Valor total dos bônus: <span className="line-through text-[#C8322B] font-bold">R$ 140</span></p>
      <p className="text-[#2e7a42] text-lg md:text-xl font-extrabold font-poppins">Hoje: <span className="text-[#2F7D3A]">R$ 0</span> levando o Premium</p>
    </div>
  </div>
);


const ContentSection = memo(() => {
  return (
    <section className="pb-8 md:pb-12 bg-muted/30">
      <div className="bg-[linear-gradient(180deg,#e9f0e1_0%,#f4f6ee_55%,rgba(251,248,242,0)_100%)] pt-10 md:pt-14 pb-6">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins bg-gradient-title-primary bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-all duration-500 cursor-default pb-6 md:pb-8">
              📘 Cada ficha vem assim:
            </h2>

            <ul className="mt-2 max-w-xl mx-auto text-left space-y-3">
              {[
                [itemSinal, "O sinal que engana", "O que parece uma coisa e é outra, o erro de leitura que mais faz o criador perder bezerro."],
                [itemDiferencie, "Diferencie e decida", "Uma tabela separa as doenças parecidas e diz se dá pra observar, se trata hoje ou se é veterinário já."],
                [itemPoucos, "O que pouca gente sabe", "Números e detalhes de referência que nem criador antigo costuma conhecer."],
                [itemErro, "O erro que custa caro", "O que quase todo mundo faz na hora e acaba piorando tudo."],
                [itemEvitar, "Como evitar", "O que fazer pra não perder bezerro pela mesma causa de novo."],
              ].map(([img, t, d]) => (
                <li key={t} className="relative overflow-hidden rounded-2xl bg-[#14261a] min-h-[118px] md:min-h-[150px] border border-[#ecd28a]/60 shadow-[0_6px_18px_rgba(20,38,26,0.25)]">
                  <img src={img} alt={t} width={720} height={360} loading="lazy" decoding="async" className="absolute right-0 top-0 h-full w-[62%] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#14261a] from-[38%] via-[#14261a]/75 via-[55%] to-transparent" />
                  <div className="relative w-[64%] p-3.5 md:p-5">
                    <p className="font-extrabold font-poppins text-[15px] md:text-lg leading-tight bg-gradient-to-r from-[#f2c54e] to-[#e0b04a] bg-clip-text text-transparent">{t}</p>
                    <p className="mt-1 text-[12.5px] md:text-[15px] text-white/90 leading-snug">{d}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Como funciona na prática */}
            <div className="mt-16 md:mt-24 max-w-xl mx-auto text-left">
              <div className="mx-auto mb-8 md:mb-10 h-1 w-24 rounded-full bg-gradient-to-r from-[#f2c54e] to-[#d99a1f]" />
              <h3 className="text-center text-2xl md:text-3xl font-extrabold font-poppins text-[#2e7a42] leading-tight">COMO FUNCIONA <span className="bg-gradient-to-r from-[#d9a521] to-[#b07d12] bg-clip-text text-transparent">NA PRÁTICA</span></h3>
              <p className="text-center text-[13px] text-[#5f6b5a] mt-1">Toque em cada passo para ver os detalhes 👇</p>
              <ol className="mt-4 space-y-2.5">
                {[
                  ["Recebe na hora:", " Pagou, as fichas chegam no seu WhatsApp e no e-mail em poucos minutos. Sem espera, sem complicação."],
                  ["Abre no celular, dentro do curral:", " Não precisa de computador nem de internet boa. Se preferir, imprime e cola na parede do bezerreiro."],
                  ["Viu algo diferente? Acha pelo sintoma:", " As fichas são separadas por fase e por sintoma. Em segundos você está na ficha certa, sem ficar procurando vídeo nem esperando resposta no grupo."],
                  ["É seu pra sempre:", " Acesso vitalício, sem mensalidade. Consulta a cada parto e a cada bezerro novo, quantas vezes precisar."],
                ].map(([t, d], i) => (
                  <li key={t}>
                    <details className="group rounded-2xl bg-white border border-[#e3dccb] border-l-4 border-l-[#2f6b3a] shadow-[0_3px_10px_rgba(31,61,38,0.08)] open:shadow-[0_6px_16px_rgba(31,61,38,0.18)] transition-shadow">
                      <summary className="flex items-center gap-3 p-3 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
                        <span className="flex-none w-8 h-8 rounded-full bg-gradient-to-br from-[#f2c54e] to-[#d99a1f] text-[#1f3d26] font-extrabold font-poppins flex items-center justify-center shadow-[0_2px_6px_rgba(168,116,15,0.45)]">{i + 1}</span>
                        <span className="flex-1 text-left font-extrabold text-[14px] md:text-base text-[#2e7a42] leading-snug">{t.replace(/:$/, "")}</span>
                        <span className="flex-none w-7 h-7 rounded-full bg-[#eef3e6] border border-[#cfe0c8] flex items-center justify-center text-[#2f6b3a] transition-transform duration-300 group-open:rotate-180" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                        </span>
                      </summary>
                      <p className="px-3.5 pb-3.5 pl-[3.6rem] -mt-1 text-[13.5px] md:text-[15px] text-[#4b5a46] leading-snug">{d.trim()}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Imagem de exemplos de projetos - full width */}
      <div className="mt-8 relative" style={{ aspectRatio: `${PROJETOS_IMAGE_WIDTH}/${PROJETOS_IMAGE_HEIGHT}` }}>
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 pointer-events-none z-10">
          {AMBIENTES.map((a) => (
            <div key={a} className="flex items-end justify-start p-2 md:p-4">
              <span className="bg-[#14261a]/85 text-white text-[11px] md:text-sm font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-md shadow">{a}</span>
            </div>
          ))}
        </div>
        <img
          src={projetosGrid}
          srcSet={`${projetosGridSm} 800w, ${projetosGrid} 1080w`}
          sizes="100vw"
          alt="Fichas organizadas por fase: parto, doenças, aleitamento, vacinas, desmama e bezerreiro"
          width={PROJETOS_IMAGE_WIDTH}
          height={PROJETOS_IMAGE_HEIGHT}
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async" />
      </div>

      <div className="container mx-auto px-4 mt-10">
        <div className="max-w-xl mx-auto">
          <BonusExplicados />
        </div>
      </div>

    </section>);
});

ContentSection.displayName = "ContentSection";

export default ContentSection;
