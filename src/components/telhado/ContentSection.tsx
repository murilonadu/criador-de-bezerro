import { memo } from "react";
import projetosGrid from "@/assets/telhado/telhados-grade.webp";
import projetosGridSm from "@/assets/telhado/telhados-grade-800.webp";

const AMBIENTES = ["Duas águas", "Meia-água", "Madeiramento", "Tesoura", "Oitão meia-água", "Vista de cima"];


// Fixed dimensions to prevent CLS
const PROJETOS_IMAGE_WIDTH = 1080;
const PROJETOS_IMAGE_HEIGHT = 846;
import capa1 from "@/assets/telhado/bonus-capa-1.webp";
import capa2 from "@/assets/telhado/bonus-capa-2.webp";
import capa3 from "@/assets/telhado/bonus-capa-3.webp";
import capa4 from "@/assets/telhado/bonus-capa-4.webp";

const BONUS = [
  { capa: capa1, titulo: "Tabela de Inclinação e Telha Certa", de: "R$ 27,00" },
  { capa: capa2, titulo: "Planilha de Controle de Material e Gastos da Obra", de: "R$ 37,00" },
  { capa: capa3, titulo: "Guia Visual de Encaixes e Fixações da Tesoura", de: "R$ 29,00" },
  { capa: capa4, titulo: "+100 Projetos de Pergolados de Madeira", de: "R$ 47,00" },
];

const BonusExplicados = () => (
  <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#FFF6EA_0%,#FFE6C7_100%)] border-2 border-[#F3B670] shadow-[0_10px_30px_rgba(224,122,31,0.18)] px-4 pt-7 pb-6 md:px-8 md:pt-9">
    <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#F7A21B]/25 blur-2xl pointer-events-none" />
    <div className="relative text-center">
      <p className="text-3xl">🎁</p>
      <h3 className="mt-1 text-xl md:text-3xl font-extrabold font-poppins text-[#5A3416] leading-tight">OS BÔNUS ABAIXO SÃO <span className="text-[#E07A1F]">EXCLUSIVOS DO PACOTE PREMIUM</span></h3>
      <span className="mt-3 inline-block bg-gradient-to-r from-[#F7A21B] to-[#E0570F] text-white text-sm md:text-base font-extrabold px-4 py-1.5 rounded-full shadow-[0_3px_0_#B8470A] -rotate-1">R$ 140 EM BÔNUS</span>
    </div>
    <div className="relative mt-6 space-y-3">
      {BONUS.map((b) => (
        <div key={b.titulo} className="flex gap-3.5 items-center bg-white rounded-2xl border border-[#F1D7B8] p-3 shadow-[0_3px_10px_rgba(90,52,22,0.08)]">
          <img src={b.capa} alt={b.titulo} width={260} height={316} loading="lazy" decoding="async" className="w-[78px] md:w-[96px] h-auto flex-none drop-shadow-md -rotate-2" />
          <div className="min-w-0">
            <p className="font-extrabold font-poppins text-[#5A3416] text-[15px] md:text-lg leading-tight">{b.titulo}</p>
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <span className="text-[#C8322B] text-sm font-bold line-through">Valor: {b.de}</span>
              <span className="bg-[#2F7D3A] text-white text-xs font-extrabold px-2.5 py-1 rounded-full">✓ GRÁTIS</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="relative mt-5 text-center">
      <p className="text-[#7a5533] text-sm">Valor total dos bônus: <span className="line-through text-[#C8322B] font-bold">R$ 140</span></p>
      <p className="text-[#5A3416] text-lg md:text-xl font-extrabold font-poppins">Hoje: <span className="text-[#2F7D3A]">R$ 0</span> levando o Premium</p>
    </div>
  </div>
);


const ContentSection = memo(() => {
  return (
    <section className="pb-8 md:pb-12 bg-muted/30">
      <div className="bg-[linear-gradient(180deg,#FBE3C6_0%,#FFF1E0_55%,rgba(255,248,240,0)_100%)] pt-10 md:pt-14 pb-6">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins bg-gradient-title-primary bg-clip-text text-transparent animate-fade-in hover:scale-105 transition-all duration-500 cursor-default pb-6 md:pb-8">
              📘 Cada projeto vem assim:
            </h2>

            <ul className="mt-2 max-w-xl mx-auto text-left space-y-2">
              {[
                ["Organizado por tipo de telhado:", " duas águas, quatro águas, meia-água, varandas, coloniais e quiosques."],
                ["Separado pelo vão:", " de 3 a 12 metros, pra você achar na hora o projeto da obra que pegou."],
                ["Tesoura desenhada com as medidas:", " linha, perna, pendural e escora com o tamanho de cada peça."],
                ["Bitola e espaçamento certos:", " terça, caibro e ripa no espaçamento da telha que o cliente escolheu."],
                ["Lista de material e de corte:", " você chega no depósito sabendo exatamente o que comprar."],
              ].map(([b, r]) => (
                <li key={b} className="flex items-center gap-2.5 rounded-xl border border-[#E7C9A3] bg-white/60 px-3 py-2">
                  <span className="flex-none w-5 h-5 rounded-full bg-gradient-to-br from-[#F7A21B] to-[#E0570F] flex items-center justify-center">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <span className="text-[13px] md:text-[15px] text-[#6b4a2b] leading-snug"><b className="font-extrabold text-[#5A3416]">{b}</b>{r}</span>
                </li>
              ))}
            </ul>

            {/* Como funciona na prática */}
            <div className="mt-10 max-w-xl mx-auto text-left">
              <h3 className="text-center text-xl md:text-2xl font-extrabold font-poppins text-[#5A3416] leading-tight">COMO FUNCIONA <span className="text-[#E07A1F]">NA PRÁTICA</span></h3>
              <p className="text-center text-[13px] text-[#8a6a4b] mt-1">Toque em cada passo para ver os detalhes 👇</p>
              <ol className="mt-4 space-y-2.5">
                {[
                  ["Pegou a obra? Abra o projeto do tipo e do vão:", " Duas águas de 6 metros, meia-água de 4, varanda, colonial... Em segundos você está no projeto certo, sem ficar calculando no papel de pão."],
                  ["Compre só o que vai usar:", " A lista de material já vem pronta, com a bitola e o comprimento comercial de cada peça. Nada de voltar no depósito nem sobrar madeira encostada."],
                  ["Monte na ordem certa:", " Linha, tesoura, terças, caibros, ripas e telha, com cada etapa desenhada. Você monta o madeiramento de primeira, no esquadro e no nível."],
                  ["Entregue sem goteira:", " Cada projeto traz a inclinação mínima da telha e o \"Não erre aqui\", pra você não ter que voltar na obra depois da primeira chuva."],
                ].map(([t, d], i) => (
                  <li key={t}>
                    <details className="group rounded-2xl bg-white border border-[#F1D7B8] border-l-4 border-l-[#E07A1F] shadow-[0_3px_10px_rgba(90,52,22,0.08)] open:shadow-[0_6px_16px_rgba(224,122,31,0.18)] transition-shadow">
                      <summary className="flex items-center gap-3 p-3 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
                        <span className="flex-none w-8 h-8 rounded-full bg-gradient-to-br from-[#F7A21B] to-[#E0570F] text-white font-extrabold font-poppins flex items-center justify-center shadow-[0_2px_6px_rgba(224,87,15,0.35)]">{i + 1}</span>
                        <span className="flex-1 text-left font-extrabold text-[14px] md:text-base text-[#5A3416] leading-snug">{t.replace(/:$/, "")}</span>
                        <span className="flex-none w-7 h-7 rounded-full bg-[#FFF1E0] border border-[#F3B670] flex items-center justify-center text-[#E07A1F] transition-transform duration-300 group-open:rotate-180" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                        </span>
                      </summary>
                      <p className="px-3.5 pb-3.5 pl-[3.6rem] -mt-1 text-[13.5px] md:text-[15px] text-[#6b4a2b] leading-snug">{d.trim()}</p>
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
              <span className="bg-[#5A3416]/90 text-white text-[11px] md:text-sm font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-md shadow">{a}</span>
            </div>
          ))}
        </div>
        <img
          src={projetosGrid}
          srcSet={`${projetosGridSm} 800w, ${projetosGrid} 1080w`}
          sizes="100vw"
          alt="Projetos de telhado de madeira organizados por tipo: duas águas, meia-água, madeiramento e tesouras"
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
