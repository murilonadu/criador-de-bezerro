import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FaqSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const faqs = [
    { question: "É pagamento único ou tem mensalidade?", answer: "Pagamento único. Você paga uma vez e o acesso é seu para sempre. Não tem mensalidade nem cobrança escondida." },
    { question: "Serve pra qualquer tipo de telha?", answer: "Sim. Cada projeto traz o espaçamento de ripa e a inclinação mínima para telha cerâmica, de concreto e de fibrocimento. É só seguir a coluna da telha que o cliente escolheu." },
    { question: "Preciso ter experiência pra usar?", answer: "Não. Cada projeto mostra a tesoura desenhada com as medidas e a montagem em etapas, da linha até a telha. Serve pra quem está começando e pra quem já faz telhado há anos e quer ganhar tempo." },
    { question: "Funciona no celular?", answer: "Sim! Tudo vem em PDF. Dá para abrir no celular em cima da obra ou imprimir e levar no depósito." },
    { question: "Isso substitui um engenheiro?", answer: "Não. Os projetos são referência para telhados residenciais comuns. Em vãos grandes, madeira diferente da indicada ou obra que exige ART, confira com um responsável técnico. E no telhado, trabalhe sempre com cinto e linha de vida." },
    { question: "Recebo na hora?", answer: "Sim! O acesso é 100% digital e imediato. Assim que o pagamento for confirmado, você recebe pelo WhatsApp e por e-mail." },
    { question: "E se eu não gostar?", answer: "Oferecemos garantia incondicional de 7 dias. Se não ficar satisfeito, devolvemos 100% do seu dinheiro." }
  ];
  const toggleItem = (index: number) => setOpenItems(prev => prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]);

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-muted/50 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-expandix-green to-expandix-yellow bg-clip-text text-transparent">Perguntas Frequentes</h2>
            <p className="text-muted-foreground">Aqui estão as dúvidas mais frequentes</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-card rounded-xl shadow-md border border-expandix-green/10 overflow-hidden">
                <button onClick={() => toggleItem(index)} className="w-full p-4 text-left flex items-center justify-between hover:bg-expandix-green/5 transition-colors">
                  <h3 className="text-base font-semibold text-foreground pr-4">{faq.question}</h3>
                  {openItems.includes(index) ? <ChevronUp className="w-5 h-5 text-expandix-green" /> : <ChevronDown className="w-5 h-5 text-expandix-green" />}
                </button>
                {openItems.includes(index) && <div className="px-4 pb-4"><p className="text-sm text-muted-foreground">{faq.answer}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
