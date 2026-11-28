export const WHATSAPP = 'https://wa.me/message/DCALM76FA4U3C1'
export const PHONE_LABEL = '(11) 95254-5468'
export const PHONE_HREF = 'tel:+5511952545468'
export const INSTAGRAM = 'https://www.instagram.com/escritorioribeiroesilvaa/'
export const INSTAGRAM_HANDLE = '@escritorioribeiroesilvaa'
export const MAPS_LINK = 'https://maps.app.goo.gl/LWVDqJx13L2FBFr18'
export const ADDRESS_LINES = ['Av. João de Andrade, 1824 – Sala 01', 'Santo Antônio, Osasco – SP', 'CEP 06132-006']
export const MAP_EMBED =
  'https://www.google.com/maps?q=' +
  encodeURIComponent('Av. João de Andrade, 1824 - Sl 01 - Santo Antônio, Osasco - SP, 06132-006') +
  '&output=embed'

export const NAV = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#areas', label: 'Áreas de atuação' },
  { href: '#atendimento', label: 'Como funciona' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#contato', label: 'Contato' },
]

export const AREAS = [
  {
    id: 'trabalhista',
    title: 'Direito Trabalhista',
    icon: 'HardHat',
    summary: 'Para quem trabalha ou já trabalhou e precisa ter seus direitos respeitados.',
    items: ['Verbas rescisórias e rescisão indireta', 'Horas extras e adicionais', 'Reconhecimento de vínculo de emprego', 'Assédio e acidente de trabalho'],
  },
  {
    id: 'previdenciario',
    title: 'Direito Previdenciário',
    icon: 'Landmark',
    summary: 'Orientação para conquistar ou revisar benefícios do INSS, sem burocracia confusa.',
    items: ['Aposentadorias e planejamento', 'Auxílio por incapacidade (antigo auxílio-doença)', 'BPC/LOAS e pensão por morte', 'Revisão e recurso de benefícios negados'],
  },
  {
    id: 'civel',
    title: 'Direito Cível',
    icon: 'Scale',
    summary: 'Soluções para conflitos do dia a dia entre pessoas, empresas e contratos.',
    items: ['Contratos e cobranças', 'Indenizações por danos', 'Direito do consumidor', 'Questões de moradia e vizinhança'],
  },
  {
    id: 'familia',
    title: 'Direito de Família',
    icon: 'Users',
    summary: 'Acompanhamento cuidadoso em momentos delicados, com diálogo e discrição.',
    items: ['Divórcio e união estável', 'Guarda e convivência', 'Pensão alimentícia', 'Inventário e partilha de bens'],
  },
]

export const STEPS = [
  { title: 'Primeiro contato', text: 'Você chama pelo WhatsApp e conta, com suas palavras, o que está acontecendo.' },
  { title: 'Análise do caso', text: 'Avaliamos documentos e prazos e explicamos, em linguagem simples, quais são seus caminhos.' },
  { title: 'Estratégia', text: 'Definimos juntos a melhor via: acordo, ação judicial ou pedido administrativo.' },
  { title: 'Acompanhamento', text: 'Você recebe atualizações sobre cada etapa e pode tirar dúvidas quando precisar.' },
]

export const REVIEWS = [
  {
    name: 'Elisângela Eli',
    text: 'Gostaria de deixar meu agradecimento pelo excelente trabalho realizado. Fui muito bem atendida, com profissionalismo, competência, atenção e comprometimento em cada etapa. O resultado foi muito satisfatório, e sou grata por toda a dedicação e seriedade com que meu caso foi conduzido.',
  },
  {
    name: 'Juliana Bueno',
    text: 'Uma profissional extremamente competente, atenciosa, dedicada e humana, que transmite confiança e segurança em cada etapa do atendimento. Sempre disposta a esclarecer dúvidas e orientar da melhor maneira possível.',
  },
  {
    name: 'Denise Camargo',
    text: 'Lugar incrível, de onde a gente sai com o coração tranquilo e a mente afiada. Além de ser um espaço super aconchegante, a Dra. Simone é uma verdadeira referência em sabedoria e conhecimento no Direito. Indico de olhos fechados!',
  },
]

// Horário de funcionamento (America/Sao_Paulo). 0 = domingo ... 6 = sábado
export const TZ = 'America/Sao_Paulo'
export const OPEN_MIN = 10 * 60
export const CLOSE_MIN = 18 * 60
export const OPEN_DAYS = [1, 2, 3, 4, 5]
