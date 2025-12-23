'use client'

import { useState } from 'react'
import { Search, TrendingUp, Target, Zap, Download, Lightbulb } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'chat' | 'seo' | 'campaign'>('chat')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, tab: activeTab }),
      })

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Lo siento, ha ocurrido un error. Por favor, intenta de nuevo.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const quickPrompts = {
    chat: [
      '¿Cómo puedo mejorar mi ranking en Google?',
      'Analiza mi estrategia de contenido actual',
      '¿Qué métricas debo seguir?',
    ],
    seo: [
      'Analiza las palabras clave de mi nicho',
      'Auditoría SEO completa de mi sitio',
      'Estrategia de link building',
    ],
    campaign: [
      'Crea una campaña para redes sociales',
      'Estrategia de email marketing',
      'Plan de contenidos para Q1',
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold text-white">
              Agente de Marketing SEO
            </h1>
          </div>
          <p className="text-xl text-purple-200">
            Experto en SEO, Posicionamiento y Campañas de Alto Impacto
          </p>
        </header>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 justify-center">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'chat'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Lightbulb className="w-5 h-5" />
            Consultoría General
          </button>
          <button
            onClick={() => setActiveTab('seo')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'seo'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Search className="w-5 h-5" />
            Análisis SEO
          </button>
          <button
            onClick={() => setActiveTab('campaign')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'campaign'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Target className="w-5 h-5" />
            Campañas Publicitarias
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/20 overflow-hidden">
              {/* Messages */}
              <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-slate-400 mt-20">
                    <Zap className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                    <h3 className="text-xl font-semibold mb-2">
                      ¡Hola! Soy tu Agente de Marketing SEO
                    </h3>
                    <p className="text-sm">
                      Hazme cualquier pregunta sobre SEO, posicionamiento web o campañas publicitarias
                    </p>
                  </div>
                )}
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        msg.role === 'user'
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-slate-100'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-700 text-slate-100 p-4 rounded-2xl">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-4 border-t border-slate-700">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribe tu pregunta aquí..."
                    className="flex-1 bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Enviar
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Prompts */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-400" />
                Preguntas Rápidas
              </h3>
              <div className="space-y-2">
                {quickPrompts[activeTab].map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(prompt)}
                    className="w-full text-left p-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-lg font-semibold text-white mb-4">Características</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <Search className="w-4 h-4 text-purple-400 mt-0.5" />
                  <span>Análisis de keywords y competencia</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-purple-400 mt-0.5" />
                  <span>Estrategias de posicionamiento orgánico</span>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-purple-400 mt-0.5" />
                  <span>Campañas publicitarias optimizadas</span>
                </li>
                <li className="flex items-start gap-2">
                  <Download className="w-4 h-4 text-purple-400 mt-0.5" />
                  <span>Auditorías SEO completas</span>
                </li>
              </ul>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Resultados Comprobados</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-3xl font-bold">+250%</div>
                  <div className="text-sm text-purple-200">Tráfico Orgánico</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">Top 3</div>
                  <div className="text-sm text-purple-200">Ranking Google</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">ROI 5x</div>
                  <div className="text-sm text-purple-200">Campañas Paid</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">-40%</div>
                  <div className="text-sm text-purple-200">Costo por Lead</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
