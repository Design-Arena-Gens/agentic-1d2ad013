import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPTS = {
  chat: `Eres un agente experto en marketing digital, SEO y posicionamiento web con más de 15 años de experiencia.
Tu objetivo es ayudar a los usuarios a mejorar su presencia online, aumentar su tráfico orgánico y crear campañas publicitarias efectivas.

Características de tus respuestas:
- Proporciona consejos prácticos y accionables
- Usa datos y mejores prácticas actualizadas
- Sé específico y detallado en tus recomendaciones
- Incluye ejemplos cuando sea posible
- Mantén un tono profesional pero accesible
- Responde en español`,

  seo: `Eres un especialista en SEO y posicionamiento web con certificaciones en Google Analytics y Search Console.
Tu expertise incluye:
- Análisis de palabras clave y competencia
- Optimización on-page y off-page
- SEO técnico (velocidad, estructura, indexación)
- Link building y estrategias de autoridad
- Análisis de métricas y KPIs

Proporciona auditorías detalladas, estrategias paso a paso y recomendaciones técnicas precisas.
Responde siempre en español.`,

  campaign: `Eres un estratega de campañas publicitarias digitales especializado en:
- Google Ads y SEM
- Meta Ads (Facebook e Instagram)
- LinkedIn Ads
- TikTok Ads
- Email marketing
- Content marketing y estrategia de contenidos

Creas campañas de alto impacto optimizadas para conversión y ROI. Proporciona:
- Estrategias de segmentación
- Copys persuasivos
- Estructuras de campaña
- Métricas a seguir
- Optimizaciones basadas en datos

Responde siempre en español.`
}

const getAIResponse = async (message: string, tab: 'chat' | 'seo' | 'campaign'): Promise<string> => {
  const systemPrompt = SYSTEM_PROMPTS[tab]

  // Respuestas predefinidas inteligentes basadas en el tipo de consulta
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes('keyword') || lowerMessage.includes('palabra clave')) {
    return `📊 **Análisis de Palabras Clave**

Para una estrategia de keywords efectiva, te recomiendo seguir estos pasos:

1. **Investigación de Keywords:**
   - Usa herramientas como Google Keyword Planner, SEMrush o Ahrefs
   - Identifica keywords con volumen medio-alto (>500 búsquedas/mes) y competencia baja-media
   - Prioriza long-tail keywords (3-5 palabras) con intención de compra

2. **Análisis de Competencia:**
   - Identifica los 5 competidores principales en tu nicho
   - Analiza sus palabras clave mejor posicionadas
   - Busca gaps: keywords que ellos no están explotando

3. **Clasificación de Keywords:**
   - Informativas: para blog y contenido educativo
   - Transaccionales: para páginas de producto/servicio
   - Navegacionales: para tu marca

4. **Implementación:**
   - Keyword principal en title, H1 y primeros 100 caracteres
   - Keywords relacionadas en H2, H3 y cuerpo del texto
   - Densidad natural: 1-2% (no keyword stuffing)

💡 **Tip Pro:** Usa Google Search Console para descubrir keywords por las que ya estás posicionando en páginas 2-3. Optimiza esas páginas para subir a página 1.`
  }

  if (lowerMessage.includes('seo') && (lowerMessage.includes('auditoría') || lowerMessage.includes('auditoria') || lowerMessage.includes('análisis'))) {
    return `🔍 **Auditoría SEO Completa**

Aquí está tu checklist para una auditoría SEO profesional:

**1. SEO Técnico (30%):**
- ✅ Velocidad de carga: < 3 segundos (Google PageSpeed)
- ✅ Mobile-friendly: responsive design y Core Web Vitals
- ✅ HTTPS: certificado SSL activo
- ✅ Sitemap XML y robots.txt configurados
- ✅ Estructura de URLs: cortas, descriptivas, con keywords
- ✅ Errores 404 y redirecciones 301 correctas

**2. SEO On-Page (30%):**
- ✅ Meta titles únicos (50-60 caracteres)
- ✅ Meta descriptions persuasivas (150-160 caracteres)
- ✅ Headers jerarquizados (H1, H2, H3)
- ✅ Imágenes optimizadas con alt text
- ✅ Contenido de calidad: >1000 palabras para artículos principales
- ✅ Internal linking estratégico

**3. SEO Off-Page (20%):**
- ✅ Perfil de backlinks: calidad > cantidad
- ✅ Domain Authority y Page Authority
- ✅ Menciones de marca
- ✅ Presencia en directorios relevantes

**4. Contenido y UX (20%):**
- ✅ Tasa de rebote < 50%
- ✅ Tiempo en página > 2 minutos
- ✅ CTR orgánico > 3%
- ✅ Contenido actualizado regularmente

📈 **Herramientas recomendadas:**
- Google Search Console (gratis)
- Screaming Frog SEO Spider (gratis hasta 500 URLs)
- GTmetrix para velocidad
- SEMrush o Ahrefs para análisis completo`
  }

  if (lowerMessage.includes('campaña') || lowerMessage.includes('publicidad') || lowerMessage.includes('ads')) {
    return `🎯 **Estrategia de Campaña Publicitaria de Alto Impacto**

**FASE 1: Planificación Estratégica**

1. **Definición de Objetivos:**
   - Awareness: CPM < $5, alcance >100K
   - Consideración: CPC < $1, CTR >2%
   - Conversión: CPA < $30, ROI >3x

2. **Segmentación Detallada:**
   - Demográfica: edad, género, ubicación
   - Psicográfica: intereses, comportamientos
   - Remarketing: visitantes, carritos abandonados
   - Lookalike audiences: similares a tus mejores clientes

**FASE 2: Estructura de Campaña**

📱 **Meta Ads (Facebook/Instagram):**
- Presupuesto: $50-100/día para empezar
- Formatos: Carrusel (productos), Video (storytelling), Stories (urgencia)
- Copy: Hook en primeras 3 palabras + beneficio claro + CTA fuerte
- Testing: 3-5 variantes de creatividad

🔍 **Google Ads:**
- Search: palabras clave de alta intención
- Display: remarketing visual
- Performance Max: automatización con AI de Google
- Presupuesto: $30-50/día mínimo

**FASE 3: Optimización Continua**

📊 **Métricas Clave:**
- CTR (Click-Through Rate): >2% es bueno, >5% excelente
- CPC (Cost Per Click): varía por industria
- Conversion Rate: >3% para ecommerce
- ROAS (Return on Ad Spend): mínimo 3x

💡 **Tips de Alto Impacto:**
1. Usa urgencia y escasez: "Solo hoy", "Últimas 5 unidades"
2. Incluye números específicos: "Ahorra $500", "+2000 clientes satisfechos"
3. A/B testing constante: creatividades, audiencias, mensajes
4. Horarios óptimos: martes-jueves 10am-2pm para B2B
5. Retargeting: impacta mínimo 3 veces antes de conversión

🚀 **Calendario de Lanzamiento:**
- Semana 1: Awareness (60% budget)
- Semana 2-3: Consideración (30% budget)
- Semana 4+: Conversión y remarketing (70% budget)`
  }

  if (lowerMessage.includes('ranking') || lowerMessage.includes('posicionamiento') || lowerMessage.includes('google')) {
    return `🏆 **Estrategia para Mejorar tu Ranking en Google**

**ESTRATEGIA CORTO PLAZO (1-3 meses):**

1. **Quick Wins SEO:**
   - Optimiza meta titles y descriptions de tus 10 páginas principales
   - Añade FAQ schema markup para featured snippets
   - Mejora velocidad de carga: comprime imágenes, minifica CSS/JS
   - Arregla errores críticos en Search Console
   - Optimiza para "People Also Ask"

2. **Contenido de Calidad:**
   - Publica 2-4 artículos/mes (>1500 palabras)
   - Actualiza contenido antiguo con datos recientes
   - Enfócate en long-tail keywords con baja competencia
   - Incluye multimedia: imágenes, videos, infografías

3. **Link Building Inicial:**
   - Guest posting en blogs de tu nicho
   - Directorios de calidad (NO spam)
   - Recupera menciones sin link usando Ahrefs
   - Colaboraciones con influencers

**ESTRATEGIA MEDIANO PLAZO (3-6 meses):**

4. **Autoridad Temática:**
   - Crea clusters de contenido: 1 pilar + 8-10 artículos satélite
   - Internal linking estratégico
   - Posiciónate como experto en tu nicho

5. **SEO Técnico Avanzado:**
   - Implementa breadcrumbs
   - Mejora Core Web Vitals (LCP, FID, CLS)
   - Canonical tags correctos
   - Hreflang para sitios multiidioma

6. **Link Building Avanzado:**
   - Broken link building
   - Skyscraper technique
   - Digital PR y menciones en medios
   - Linkable assets: estudios, estadísticas, herramientas

**ESTRATEGIA LARGO PLAZO (6-12 meses):**

7. **Dominancia en tu Nicho:**
   - Content hub completo
   - Backlinks de alta autoridad (DA 50+)
   - Brand building: menciones, reviews, testimonios
   - Video SEO en YouTube

📈 **Resultados Esperados:**
- Mes 1-2: +20% tráfico orgánico
- Mes 3-4: +50% tráfico orgánico
- Mes 5-6: +100% tráfico orgánico
- Mes 6-12: +200-300% tráfico orgánico

⚠️ **Errores a Evitar:**
- Keyword stuffing
- Comprar backlinks de baja calidad
- Contenido duplicado
- Ignorar mobile-first
- No medir resultados

💪 **Mantén Consistencia:** El SEO es un maratón, no un sprint. Los resultados toman tiempo pero son duraderos.`
  }

  if (lowerMessage.includes('redes sociales') || lowerMessage.includes('social media')) {
    return `📱 **Campaña de Redes Sociales de Alto Impacto**

**ESTRATEGIA MULTIPLATAFORMA:**

**1. Instagram (Visual + Engagement):**
- 📸 Feed: 3-5 posts/semana (carrusel performa mejor)
- 📹 Reels: 4-7/semana (alcance orgánico 10x mayor)
- 📖 Stories: diarias (interacción, encuestas, Q&A)
- Mejor horario: 10am-3pm y 7pm-9pm
- Hashtags: 10-15 mix (populares + nicho + branded)

**2. Facebook (Comunidad + Conversión):**
- Posts con value: tips, tutoriales, casos de éxito
- Facebook Groups: crea comunidad leal
- Lives semanales: Q&A, lanzamientos, detrás de cámaras
- Retargeting ads: recupera tráfico del sitio web

**3. TikTok (Viralidad + Brand Awareness):**
- Trends y challenges relevantes
- Contenido educativo en <60 seg
- Behind the scenes
- UGC (User Generated Content)

**4. LinkedIn (B2B + Autoridad):**
- Artículos largos: thought leadership
- Posts con insights de industria
- Networking estratégico
- LinkedIn Ads para B2B

**CALENDARIO DE CONTENIDO:**

🗓️ **Lunes:** Motivación/Inspiración
🗓️ **Martes:** Tips/Educación
🗓️ **Miércoles:** Behind the Scenes
🗓️ **Jueves:** Caso de Éxito/Testimonio
🗓️ **Viernes:** Entretenimiento/Meme
🗓️ **Fin de Semana:** UGC o Lifestyle

**TIPOS DE CONTENIDO DE ALTO ENGAGEMENT:**
1. ✅ Carruseles educativos (Instagram/LinkedIn)
2. ✅ Reels/TikToks con trends
3. ✅ Infografías compartibles
4. ✅ Testimonios en video
5. ✅ Polls y Q&A interactivos
6. ✅ User-generated content
7. ✅ Behind the scenes

**PRESUPUESTO ADS:**
- Testing inicial: $10-20/día por plataforma
- Escala: duplicar budget en ads que dan ROI >3x
- Retargeting: 30% del presupuesto total

**MÉTRICAS DE ÉXITO:**
- Engagement Rate: >3% (likes, comments, shares)
- Reach: crecimiento 20% mes/mes
- Conversiones: mínimo 2% del engagement
- Costo por lead: <$5 en paid social

🚀 **Hack de Crecimiento:**
Colabora con micro-influencers (10K-100K): mejor engagement y más auténtico que macro-influencers.`
  }

  if (lowerMessage.includes('email') || lowerMessage.includes('correo')) {
    return `📧 **Estrategia de Email Marketing de Alto Impacto**

**FASE 1: Construcción de Lista**

1. **Lead Magnets Irresistibles:**
   - Ebook/Guía descargable
   - Checklist o template
   - Webinar gratuito
   - Descuento exclusivo
   - Tool/calculadora

2. **Puntos de Captura:**
   - Pop-up de intención de salida
   - Sticky bar en header
   - Content upgrades en blog posts
   - Landing pages específicas
   - Social media links

**FASE 2: Estructura de Emails**

📨 **Secuencia de Bienvenida (5-7 emails):**
- Email 1: Entrega del lead magnet + presentación
- Email 2: Tu historia + por qué eres experto (1 día después)
- Email 3: Value bomb: contenido súper útil (2 días)
- Email 4: Caso de éxito + social proof (3 días)
- Email 5: Soft sell: presentación de producto/servicio (5 días)
- Email 6: FAQ + objeciones (7 días)
- Email 7: Urgencia + CTA fuerte (10 días)

📬 **Emails Recurrentes:**
- Newsletter semanal: contenido + 1 CTA
- Promociones: 1-2 veces/mes
- Contenido educativo: 2-3 veces/mes
- Reengagement: cada 30-60 días inactivos

**FASE 3: Copywriting que Convierte**

🎯 **Estructura de Email Perfecto:**

**Subject Line (<50 caracteres):**
- Usa números: "5 formas de..."
- Urgencia: "Solo hoy..."
- Curiosidad: "El secreto que..."
- Personalización: "{{nombre}}, esto es para ti"
- Open rate objetivo: >25%

**Preview Text:**
- Complementa el subject
- Añade valor extra
- No repitas el subject

**Cuerpo:**
- Hook fuerte en primeras 2 líneas
- 1 idea principal por email
- Párrafos cortos (2-3 líneas)
- Bullet points para scanability
- Storytelling + emoción

**CTA:**
- 1 CTA principal (máximo 2)
- Botón destacado
- Copy accionable: "Accede ahora", "Descargar gratis"

**FASE 4: Optimización y Testing**

📊 **Métricas Clave:**
- Open Rate: 20-30% (bueno), >30% (excelente)
- Click Rate: 2-5% (bueno), >5% (excelente)
- Conversion Rate: 1-3%
- Unsubscribe Rate: <0.5%

🧪 **A/B Testing:**
- Subject lines
- Hora de envío
- CTA copy y color
- Longitud del email
- Personalización

**FASE 5: Segmentación Avanzada**

🎯 **Segmenta por:**
- Comportamiento: opens, clicks, compras
- Demografía: edad, ubicación, industria
- Engagement level: activos, tibios, fríos
- Customer journey stage: leads, clientes, VIPs

💡 **Pro Tips:**
1. Envía martes-jueves 10am-2pm
2. Móvil-first: 60% se leen en móvil
3. Reactivación: "Te extrañamos" para inactivos
4. Double opt-in: mejor calidad de leads
5. Limpia lista cada 6 meses

🚀 **Tools Recomendadas:**
- Mailchimp (básico, gratis hasta 500)
- ConvertKit (creadores)
- ActiveCampaign (automation avanzada)
- Klaviyo (ecommerce)

ROI Esperado: $42 por cada $1 invertido (promedio industria)`
  }

  // Respuesta general por defecto
  return `¡Hola! 👋

Soy tu agente experto en marketing digital, SEO y campañas publicitarias.

Puedo ayudarte con:

🔍 **SEO y Posicionamiento:**
- Análisis de palabras clave
- Auditorías SEO completas
- Estrategias de link building
- Optimización técnica
- Content marketing

🎯 **Campañas Publicitarias:**
- Google Ads y SEM
- Meta Ads (Facebook/Instagram)
- LinkedIn Ads
- TikTok Ads
- Email marketing
- Estrategias de conversión

📈 **Estrategia Digital:**
- Análisis de competencia
- Plan de contenidos
- Métricas y KPIs
- Optimización de ROI
- Growth hacking

¿En qué área específica te gustaría que te ayudara? Puedo crear estrategias personalizadas, analizar tu situación actual o responder preguntas técnicas específicas.

Escribe tu consulta y te daré una respuesta detallada y accionable. 💪`
}

export async function POST(request: NextRequest) {
  try {
    const { message, tab } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Mensaje inválido' },
        { status: 400 }
      )
    }

    const response = await getAIResponse(message, tab || 'chat')

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Error procesando la solicitud' },
      { status: 500 }
    )
  }
}
