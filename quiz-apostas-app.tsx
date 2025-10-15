import React, { useState, useMemo } from 'react';
import { AlertCircle, CheckCircle, Brain, Shield, Zap, Heart, CreditCard, TrendingDown, Users, DollarSign, Clock, Frown, XCircle, Award, Activity, MessageSquare, Eye, Briefcase, BarChart, ShoppingCart, UserX, Target, Coffee, Repeat } from 'lucide-react';

const questions = [
  { id: 1, text: "Quando você perde uma aposta, qual é o seu primeiro pensamento?", icon: TrendingDown, options: [{ text: "Aceito a perda e sigo em frente", points: 0 }, { text: "Penso em tentar recuperar depois", points: 1 }, { text: "Sinto vontade de apostar logo", points: 2 }, { text: "Preciso recuperar imediatamente", points: 3 }] },
  { id: 2, text: "Com que frequência pensa em apostas?", icon: Brain, options: [{ text: "Quase nunca", points: 0 }, { text: "De vez em quando", points: 1 }, { text: "Várias vezes ao dia", points: 2 }, { text: "Constantemente", points: 3 }] },
  { id: 3, text: "Você já mentiu sobre quanto gasta?", icon: MessageSquare, options: [{ text: "Nunca", points: 0 }, { text: "Já omiti informações", points: 1 }, { text: "Sim, algumas vezes", points: 2 }, { text: "Frequentemente", points: 3 }] },
  { id: 4, text: "O que faz quando ganha?", icon: Award, options: [{ text: "Guardo o dinheiro", points: 0 }, { text: "Separo uma parte", points: 1 }, { text: "Geralmente aposto novamente", points: 2 }, { text: "Sempre aposto tudo", points: 3 }] },
  { id: 5, text: "Já pegou dinheiro emprestado?", icon: DollarSign, options: [{ text: "Nunca", points: 0 }, { text: "Já pensei nisso", points: 1 }, { text: "Sim, uma ou duas vezes", points: 2 }, { text: "Sim, várias vezes", points: 3 }] },
  { id: 6, text: "Como se sente quando não pode apostar?", icon: Frown, options: [{ text: "Normal", points: 0 }, { text: "Um pouco entediado", points: 1 }, { text: "Ansioso", points: 2 }, { text: "Extremamente irritado", points: 3 }] },
  { id: 7, text: "Já deixou de pagar contas?", icon: XCircle, options: [{ text: "Nunca", points: 0 }, { text: "Já atrasei alguma conta", points: 1 }, { text: "Sim, algumas vezes", points: 2 }, { text: "Sim, com frequência", points: 3 }] },
  { id: 8, text: "Quanto tempo passa em sites de apostas?", icon: Clock, options: [{ text: "Menos de 30 min", points: 0 }, { text: "30 min a 1 hora", points: 1 }, { text: "1 a 3 horas", points: 2 }, { text: "Mais de 3 horas", points: 3 }] },
  { id: 9, text: "Já tentou parar mas não conseguiu?", icon: Target, options: [{ text: "Nunca tentei parar", points: 0 }, { text: "Já pensei nisso", points: 1 }, { text: "Sim, tentei algumas vezes", points: 2 }, { text: "Sim, várias vezes", points: 3 }] },
  { id: 10, text: "Como está sua vida financeira?", icon: BarChart, options: [{ text: "Estável", points: 0 }, { text: "Equilibrada", points: 1 }, { text: "Complicada", points: 2 }, { text: "Muito difícil", points: 3 }] },
  { id: 11, text: "Se sentiu culpado depois?", icon: AlertCircle, options: [{ text: "Nunca", points: 0 }, { text: "Raramente", points: 1 }, { text: "Frequentemente", points: 2 }, { text: "Sempre", points: 3 }] },
  { id: 12, text: "Relacionamentos afetados?", icon: Users, options: [{ text: "Não", points: 0 }, { text: "Alguns desentendimentos", points: 1 }, { text: "Discussões sérias", points: 2 }, { text: "Perdi relacionamentos", points: 3 }] },
  { id: 13, text: "Aposta valores maiores?", icon: TrendingDown, options: [{ text: "Não, sempre o mesmo", points: 0 }, { text: "Às vezes aumento", points: 1 }, { text: "Sim, preciso de mais emoção", points: 2 }, { text: "Sim, constantemente", points: 3 }] },
  { id: 14, text: "Já vendeu objetos pessoais?", icon: ShoppingCart, options: [{ text: "Nunca", points: 0 }, { text: "Já pensei nisso", points: 1 }, { text: "Sim, algumas coisas", points: 2 }, { text: "Sim, várias coisas", points: 3 }] },
  { id: 15, text: "Como lida com estresse?", icon: Activity, options: [{ text: "Converso, faço exercícios", points: 0 }, { text: "Às vezes aposto", points: 1 }, { text: "Frequentemente aposto", points: 2 }, { text: "Sempre aposto", points: 3 }] },
  { id: 16, text: "Já faltou ao trabalho?", icon: Briefcase, options: [{ text: "Nunca", points: 0 }, { text: "Já me distraí", points: 1 }, { text: "Sim, algumas vezes", points: 2 }, { text: "Sim, várias vezes", points: 3 }] },
  { id: 17, text: "Tempo para apostar novamente?", icon: Repeat, options: [{ text: "Dias ou semanas", points: 0 }, { text: "Alguns dias", points: 1 }, { text: "No mesmo dia", points: 2 }, { text: "Imediatamente", points: 3 }] },
  { id: 18, text: "Problemas de saúde?", icon: Heart, options: [{ text: "Não", points: 0 }, { text: "Ansiedade às vezes", points: 1 }, { text: "Sintomas frequentes", points: 2 }, { text: "Muito prejudicada", points: 3 }] },
  { id: 19, text: "Respeita limites de dinheiro?", icon: DollarSign, options: [{ text: "Sim, sempre", points: 0 }, { text: "Na maioria das vezes", points: 1 }, { text: "Frequentemente ultrapasso", points: 2 }, { text: "Não consigo respeitar", points: 3 }] },
  { id: 20, text: "Pensou em atos ilegais?", icon: AlertCircle, options: [{ text: "Nunca", points: 0 }, { text: "Já passou pela cabeça", points: 1 }, { text: "Considerei seriamente", points: 2 }, { text: "Já fiz", points: 3 }] },
  { id: 21, text: "Propagandas de apostas?", icon: Eye, options: [{ text: "Indiferente", points: 0 }, { text: "Leve interesse", points: 1 }, { text: "Forte vontade", points: 2 }, { text: "Obcecado", points: 3 }] },
  { id: 22, text: "Dinheiro da alimentação?", icon: Coffee, options: [{ text: "Nunca", points: 0 }, { text: "Já reduzi gastos", points: 1 }, { text: "Sim, algumas vezes", points: 2 }, { text: "Sim, frequentemente", points: 3 }] },
  { id: 23, text: "Esconde seu comportamento?", icon: UserX, options: [{ text: "Não, sou aberto", points: 0 }, { text: "Às vezes evito comentar", points: 1 }, { text: "Sim, de algumas pessoas", points: 2 }, { text: "Sim, de todos", points: 3 }] },
  { id: 24, text: "Porcentagem da renda?", icon: BarChart, options: [{ text: "Menos de 5%", points: 0 }, { text: "5% a 15%", points: 1 }, { text: "15% a 30%", points: 2 }, { text: "Mais de 30%", points: 3 }] },
  { id: 25, text: "Pensamentos de desespero?", icon: Frown, options: [{ text: "Nunca", points: 0 }, { text: "Já me senti mal", points: 1 }, { text: "Sim, algumas vezes", points: 2 }, { text: "Sim, frequentemente", points: 3 }] },
  { id: 26, text: "Prazer em outras atividades?", icon: Zap, options: [{ text: "Sim, vários hobbies", points: 0 }, { text: "Sim, mas apostas são melhores", points: 1 }, { text: "Pouco", points: 2 }, { text: "Não, só apostando", points: 3 }] },
  { id: 27, text: "Confrontado por familiares?", icon: Users, options: [{ text: "Nunca", points: 0 }, { text: "Comentários leves", points: 1 }, { text: "Conversas sérias", points: 2 }, { text: "Várias pessoas preocupadas", points: 3 }] },
  { id: 28, text: "Aposta quando não deveria?", icon: XCircle, options: [{ text: "Não, sempre respeito", points: 0 }, { text: "Às vezes", points: 1 }, { text: "Sim, frequentemente", points: 2 }, { text: "Não consigo controlar", points: 3 }] },
  { id: 29, text: "Sobre o futuro?", icon: Target, options: [{ text: "Confiante", points: 0 }, { text: "Um pouco preocupado", points: 1 }, { text: "Preocupado", points: 2 }, { text: "Desesperado", points: 3 }] },
  { id: 30, text: "Voltaria no tempo?", icon: Repeat, options: [{ text: "Sim, não me arrependo", points: 0 }, { text: "Sim, com mais cuidado", points: 1 }, { text: "Provavelmente não", points: 2 }, { text: "Definitivamente não", points: 3 }] }
];

export default function App() {
  const [stage, setStage] = useState('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flashRed, setFlashRed] = useState(false);

  const totalScore = useMemo(() => {
    return Object.values(answers).reduce((sum, points) => sum + points, 0);
  }, [answers]);

  const handleAnswer = (questionId, points) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
    if (points >= 2) {
      setFlashRed(true);
      setTimeout(() => setFlashRed(false), 300);
    }
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setStage('payment');
      }
    }, 400);
  };

  const getReport = (score) => {
    if (score <= 15) {
      return {
        level: 'Perfil Casual Controlado',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        summary: 'Você demonstra um relacionamento saudável com apostas.',
        analysis: 'Seus padrões de comportamento indicam que você utiliza apostas como forma ocasional de entretenimento, sem comprometimento significativo de outras áreas da vida. Você mantém limites claros e consegue interromper o comportamento sem dificuldade.',
        tips: ['Continue monitorando seus gastos mensalmente', 'Estabeleça um limite máximo de tempo semanal', 'Mantenha suas outras atividades de lazer ativas', 'Nunca utilize dinheiro destinado a despesas essenciais']
      };
    }
    if (score <= 35) {
      return {
        level: 'Risco Moderado',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        summary: 'Você apresenta sinais de alerta que indicam transição para comportamento problemático.',
        analysis: 'Seus padrões revelam dificuldade crescente em manter limites financeiros estabelecidos. Há evidências de uso de apostas como mecanismo de regulação emocional, especialmente em momentos de estresse. Você demonstra sinais iniciais de perseguição de perdas.',
        tips: ['URGENTE: Implemente sistema rígido de controle com limites diários', 'Configure limites de depósito automáticos em todas as plataformas', 'Estabeleça regra de pausa obrigatória de 48h após perdas', 'Busque apoio psicológico preventivo', 'Identifique gatilhos emocionais que levam você a apostar']
      };
    }
    if (score <= 60) {
      return {
        level: 'Dependência Estabelecida',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        summary: 'Você apresenta características claras de transtorno de jogo. Intervenção profissional é necessária.',
        analysis: 'Sua avaliação revela perda significativa de controle sobre o comportamento de apostar. Há evidências claras de tolerância, sintomas de abstinência e perseguição de perdas como padrão recorrente. Múltiplas áreas da vida estão comprometidas: finanças, relacionamentos, trabalho e saúde mental.',
        tips: ['🚨 HOJE: Solicite autoexclusão em TODAS as plataformas', '🚨 HOJE: Instale bloqueadores de sites em todos os dispositivos', '🚨 ESTA SEMANA: Agende psicólogo especializado em dependências', '🚨 ESTA SEMANA: Procure o CAPS AD mais próximo', 'Transfira controle financeiro para familiar de confiança']
      };
    }
    return {
      level: 'Dependência Severa - EMERGÊNCIA',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      summary: 'Situação de EMERGÊNCIA. Busque ajuda profissional IMEDIATAMENTE.',
      analysis: 'Sua avaliação indica quadro severo de dependência com todos os critérios diagnósticos presentes em grau máximo. Há perda COMPLETA de controle, comprometimento devastador de múltiplas áreas e presença de comportamentos de altíssimo risco. Saúde mental severamente prejudicada.',
      tips: ['🆘 SE PENSAMENTOS SUICIDAS: Vá ao pronto-socorro ou ligue 188', '🆘 HOJE: Bloqueie acesso a TODAS as plataformas', '🆘 HOJE: Conte para alguém de confiança', '🆘 HOJE: Transfira TODO controle financeiro', '🆘 AMANHÃ: Vá ao CAPS AD ou PS psiquiátrico', 'Considere internação voluntária']
      };
  };

  const report = getReport(totalScore);
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (stage === 'intro') {
    return (
      <div className="min-h-screen bg-black p-4 flex items-center justify-center">
        <div className="max-w-4xl w-full bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl overflow-hidden border-4 border-yellow-500">
          <div className="bg-gradient-to-r from-yellow-500 via-red-500 to-purple-600 p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-yellow-400 rounded-full p-8 animate-bounce">
                <Zap className="w-20 h-20 text-black" />
              </div>
            </div>
            <h1 className="text-6xl font-black text-white mb-4">TESTE SUAS APOSTAS</h1>
            <p className="text-3xl text-yellow-200 font-bold mb-6">Você Controla ou o Jogo Te Controla?</p>
            <div className="flex justify-center gap-4">
              <div className="bg-yellow-400 text-black px-6 py-2 rounded-full font-black text-xl">GRÁTIS</div>
              <div className="bg-red-500 text-white px-6 py-2 rounded-full font-black text-xl">5 MIN</div>
            </div>
          </div>
          <div className="p-12 bg-black">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-xl border-2 border-blue-400">
                <Brain className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="font-black text-2xl text-white mb-2">30 PERGUNTAS</h3>
                <p className="text-blue-200">Análise científica</p>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-green-800 p-6 rounded-xl border-2 border-green-400">
                <Shield className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="font-black text-2xl text-white mb-2">CONFIDENCIAL</h3>
                <p className="text-green-200">100% privado</p>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-800 p-6 rounded-xl border-2 border-red-400">
                <Heart className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="font-black text-2xl text-white mb-2">LAUDO COMPLETO</h3>
                <p className="text-red-200">Análise profissional</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-600 to-yellow-800 p-6 rounded-xl border-2 border-yellow-400">
                <Zap className="w-12 h-12 text-black mb-4" />
                <h3 className="font-black text-2xl text-white mb-2">RESULTADO JÁ</h3>
                <p className="text-yellow-200">5 minutos</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-gray-900 to-black border-4 border-yellow-500 p-8 rounded-2xl text-center mb-8">
              <p className="text-7xl font-black text-yellow-400 mb-3">87%</p>
              <p className="text-2xl text-white font-bold">NÃO SABEM QUE TÊM PROBLEMA</p>
            </div>
            <div className="text-center">
              <button onClick={() => setStage('quiz')} className="bg-gradient-to-r from-yellow-500 to-red-500 text-black px-16 py-8 rounded-2xl text-4xl font-black hover:scale-105 transition-all shadow-2xl">
                COMEÇAR AGORA
              </button>
              <p className="text-yellow-400 text-lg mt-6">Laudo completo por R$ 9,89</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'quiz') {
    const question = questions[currentQuestion];
    if (!question) return null;
    const Icon = question.icon;
    
    return (
      <div className={`min-h-screen bg-gradient-to-br from-gray-900 to-black p-4 py-8 ${flashRed ? 'bg-red-900' : ''}`}>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 mb-6">
            <div className="flex justify-between mb-4 text-white">
              <span className="text-lg font-bold">Pergunta {currentQuestion + 1} de 30</span>
              <span className="text-lg font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-4">
              <div className="bg-gradient-to-r from-yellow-400 to-red-500 h-4 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl overflow-hidden border-2 border-purple-500">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-12 text-center">
              <Icon className="w-24 h-24 text-yellow-400 mx-auto" />
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">{question.text}</h2>
              <div className="space-y-4">
                {question.options.map((opt, i) => {
                  const isSelected = answers[question.id] === opt.points;
                  const isHighRisk = opt.points >= 2;
                  return (
                    <button key={i} onClick={() => handleAnswer(question.id, opt.points)} className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                      isSelected 
                        ? isHighRisk 
                          ? 'border-red-500 bg-red-900' 
                          : 'border-green-500 bg-green-900'
                        : 'border-gray-600 bg-gray-800 hover:border-purple-500'
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="text-lg text-white">{opt.text}</span>
                        {isSelected && <CheckCircle className="w-8 h-8 text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
              {currentQuestion > 0 && (
                <button onClick={() => setCurrentQuestion(prev => prev - 1)} className="mt-8 px-8 py-4 rounded-xl bg-gray-700 text-white font-bold">← Voltar</button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'payment') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl overflow-hidden border-4 border-yellow-500">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-12 text-center">
            <CheckCircle className="w-24 h-24 text-white mx-auto mb-6" />
            <h1 className="text-5xl font-black text-white mb-4">TESTE CONCLUÍDO!</h1>
            <p className="text-2xl text-white">Seu laudo está pronto</p>
          </div>
          <div className="p-12 space-y-8">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6 rounded-2xl text-center">
              <p className="text-xl text-white mb-4">Seu laudo inclui:</p>
              <div className="grid md:grid-cols-2 gap-4 text-left text-white">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Classificação detalhada de risco</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Análise profunda do comportamento</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Recomendações personalizadas</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Recursos profissionais</span>
                </div>
              </div>
            </div>
            <div className="bg-yellow-500 p-6 rounded-2xl text-center">
              <p className="text-black font-bold text-xl mb-2">PAGAMENTO SIMBÓLICO</p>
              <p className="text-black">O valor de R$ 9,89 é apenas simbólico para manutenção da plataforma</p>
            </div>
            <div className="bg-black p-8 rounded-2xl text-center border-4 border-yellow-500">
              <p className="text-8xl font-black text-yellow-400 mb-4">R$ 9,89</p>
              <p className="text-white text-xl mb-8">Acesso IMEDIATO</p>
              <button onClick={() => setStage('result')} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-12 py-6 rounded-xl text-2xl font-black w-full flex items-center justify-center gap-4">
                <CreditCard className="w-8 h-8" />
                ACESSAR LAUDO AGORA
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'result') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl overflow-hidden border-4 border-purple-500">
          <div className={`${report.bgColor} ${report.borderColor} border-b-4 p-12 text-center`}>
            <div className="bg-white rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              <Brain className={`w-20 h-20 ${report.color}`} />
            </div>
            <h1 className="text-5xl font-black text-gray-900 mb-4">SEU LAUDO PROFISSIONAL</h1>
            <div className={`inline-block ${report.bgColor} border-4 ${report.borderColor} px-12 py-6 rounded-2xl`}>
              <p className={`text-4xl font-black ${report.color}`}>{report.level}</p>
            </div>
            <p className="text-2xl text-gray-900 mt-6">Pontuação: {totalScore}/90</p>
          </div>
          <div className="p-12 space-y-8 text-white">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-2xl">
              <h2 className="text-3xl font-black text-yellow-400 mb-4">RESUMO EXECUTIVO</h2>
              <p className="text-xl leading-relaxed">{report.summary}</p>
            </div>
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 rounded-2xl">
              <h2 className="text-3xl font-black text-yellow-400 mb-4">ANÁLISE DETALHADA</h2>
              <p className="text-lg leading-relaxed">{report.analysis}</p>
            </div>
            <div className="bg-gradient-to-r from-orange-600 to-red-600 p-8 rounded-2xl">
              <h2 className="text-3xl font-black text-yellow-400 mb-6">RECOMENDAÇÕES</h2>
              <div className="space-y-4">
                {report.tips.map((tip, i) => (
                  <div key={i} className="flex gap-4 bg-gray-900 p-5 rounded-lg">
                    <span className="text-yellow-400 font-bold text-xl">►</span>
                    <p className="text-lg">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 rounded-2xl">
              <h2 className="text-3xl font-black text-cyan-400 mb-6">RECURSOS DE APOIO</h2>
              <div className="space-y-4">
                <div className="bg-gray-900 p-5 rounded-lg">
                  <p className="text-xl font-bold">🆘 CVV - 188: Apoio emocional 24h gratuito</p>
                </div>
                <div className="bg-gray-900 p-5 rounded-lg">
                  <p className="text-xl font-bold">🏥 CAPS AD: Atendimento SUS gratuito</p>
                </div>
                <div className="bg-gray-900 p-5 rounded-lg">
                  <p className="text-xl font-bold">👥 Jogadores Anônimos: jogadoresanonimos.com.br</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-black text-black mb-4">⚠️ AVISO IMPORTANTE</h3>
              <p className="text-lg text-black leading-relaxed">
                Este laudo é uma ferramenta de autoavaliação, mas NÃO substitui avaliação profissional. 
                Se você identificou sinais preocupantes, busque ajuda de psicólogo especializado.
                A recuperação é possível e você não precisa enfrentar isso sozinho.
              </p>
            </div>
            <div className="text-center pt-8">
              <button onClick={() => window.location.reload()} className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-6 rounded-2xl text-2xl font-black hover:scale-105 transition-all shadow-2xl">
                🔄 Refazer o Teste
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
              