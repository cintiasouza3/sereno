'use client'
export function Greeting({ nome }: { nome: string }) {
  const h = new Date().getHours()
  const saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
  return <h1 className="text-2xl font-semibold text-text">{saud}, {nome.split(' ')[0]}.</h1>
}
