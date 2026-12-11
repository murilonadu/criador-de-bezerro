import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FaqSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const faqs = [
    { question: "É pagamento único ou tem mensalidade?", answer: "Pagamento único. Você paga uma vez e o acesso é seu para sempre. Não tem mensalidade nem cobrança escondida." },
    { question: "Serve pra gado de corte e de leite?", answer: "Sim. As fichas cobrem os cuidados com o bezerro do parto à desmama, que valem pra cria de corte e pra bezerra de leite. Onde muda alguma coisa, a ficha mostra as duas situações." },
    { question: "Preciso ter experiência pra usar?", answer: "Não. Cada ficha começa pelo sinal que você vê no animal, com desenho, e mostra o que fazer na ordem. Serve pra quem está começando a criar e pra quem já tem anos de curral e quer consultar rápido." },
    { question: "Funciona no celular?", answer: "Sim! Tudo vem em PDF. Dá para abrir no celular dentro do curral ou imprimir e deixar no galpão." },
    { question: "Isso substitui o veterinário?", answer: "Não. As fichas ajudam você a reconhecer o problema cedo e fazer os primeiros cuidados. Remédio e dose, sempre conforme a orientação do veterinário e a bula. Cada ficha mostra também os sinais de quando chamar o veterinário na hora." },
    { question: "Recebo na hora?", answer: "Sim! O acesso é 100% digital e imediato. Assim que o pagamento for confirmado, você recebe pelo WhatsApp e por e-mail." },
    { question: "E se eu não gostar?", answer: "Oferecemos garantia incondicional de 7 dias. Se não ficar satisfeito, devolvemos 100% do seu dinheiro." }
  ];
  const toggleItem = (index: number) => setOpenItems(prev => prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]);

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-muted/50 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-[#2f6b3a] to-[#2f7d43] bg-clip-text text-transparent">Perguntas Frequentes</h2>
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
