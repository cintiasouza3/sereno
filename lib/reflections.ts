export type ReflCategory = 'manha' | 'tarde' | 'noite' | 'crise'
export type Reflection = { texto: string; categoria: ReflCategory }

// >>> Biblioteca de reflexões. Adicione as suas livremente abaixo, por categoria. <<<
export const REFLECTIONS: Reflection[] = [
  // manhã
  { categoria: 'manha', texto: 'Bom dia. Respire fundo três vezes antes de pegar o celular.' },
  { categoria: 'manha', texto: 'Você não precisa dar conta de tudo hoje. Só do próximo passo.' },
  { categoria: 'manha', texto: 'Comece devagar. O dia cabe, um pedaço de cada vez.' },
  // tarde
  { categoria: 'tarde', texto: 'Pausa de um minuto. Sinta seus pés no chão.' },
  { categoria: 'tarde', texto: 'Tá tudo bem não estar 100%. Você está fazendo o que pode.' },
  { categoria: 'tarde', texto: 'Solte os ombros. Desgrude a língua do céu da boca. Respire.' },
  // noite
  { categoria: 'noite', texto: 'O dia acabou. Você pode soltar o que ficou pendente.' },
  { categoria: 'noite', texto: 'Lembre de uma coisa boa de hoje, por menor que seja.' },
  { categoria: 'noite', texto: 'Amanhã é outra página. Por agora, descanse.' },
  // crise
  { categoria: 'crise', texto: 'Isso vai passar. Inspire em 4, segure 4, solte em 6.' },
  { categoria: 'crise', texto: 'Você já sobreviveu a 100% dos seus piores dias. Você consegue agora.' },
  { categoria: 'crise', texto: 'Nomeie 5 coisas que você vê agora. Traga-se de volta ao presente.' },
]

export function categoryForHour(hour: number): ReflCategory {
  if (hour < 12) return 'manha'
  if (hour < 18) return 'tarde'
  return 'noite'
}

export function pickReflection(categoria?: ReflCategory): Reflection {
  const pool = categoria ? REFLECTIONS.filter(r => r.categoria === categoria) : REFLECTIONS
  const list = pool.length > 0 ? pool : REFLECTIONS
  return list[Math.floor(Math.random() * list.length)]
}
