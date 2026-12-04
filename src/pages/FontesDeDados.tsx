import { REFERENCES, REFERENCE_GROUPS, YEARS, type Reference } from '../data'
import { PageHeader } from '../layout/PageHeader'

/**
 * Uma referência ABNT NBR 6023:2018: autoria em caixa alta, elemento de destaque em
 * negrito, imprenta, endereço eletrônico e data de acesso, nessa ordem.
 */
function ReferenceEntry({ item }: { item: Reference }) {
  return (
    <li>
      <p className="text-apoio leading-relaxed text-texto">
        {item.author && <>{item.author} </>}
        {item.before && <>{item.before} </>}
        <strong className="font-semibold">{item.emphasis}</strong>
        {item.after} Disponível em:{' '}
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="break-all text-primaria underline decoration-primaria-linha underline-offset-[3px] transition-colors hover:decoration-primaria"
        >
          {item.url}
        </a>
        . Acesso em: {item.accessedAt}.
      </p>
      {item.note && (
        <p className="mt-1.5 font-mono text-micro leading-relaxed text-texto-sub">{item.note}</p>
      )}
    </li>
  )
}

export function FontesDeDados() {
  return (
    <>
      <PageHeader
        rotulo="Rastreabilidade"
        title="Fontes de Dados"
        subtitle="De onde vem cada número deste painel"
        meta={`${YEARS[0]}–${YEARS[YEARS.length - 1]} · Sicoob, Banco do Brasil e Itaú Unibanco`}
      />
      <main className="mx-auto max-w-4xl space-y-12 px-6 py-8 pb-24 lg:px-10 lg:pb-12">
        <header>
          <h2 className="font-serif text-titulo font-bold text-texto">Fontes de dados</h2>
          <p className="mt-2 max-w-(--largura-leitura) text-corpo text-texto-sub">
            Todo número deste painel vem de um dos documentos abaixo. As referências seguem a ABNT
            NBR 6023:2018 e estão agrupadas pela instituição de origem.
          </p>
        </header>

        {REFERENCE_GROUPS.map((group) => {
          const items = REFERENCES.filter((r) => r.group === group.id)
          if (items.length === 0) return null
          return (
            <section key={group.id} className="space-y-4">
              <div>
                <p className="titulo-especial">{group.title}</p>
                <p className="mt-2 max-w-(--largura-leitura) text-apoio text-texto-sub">
                  {group.intro}
                </p>
              </div>
              <ul className="space-y-4 rounded-card border border-borda-card bg-superficie p-6">
                {items.map((item) => (
                  <ReferenceEntry key={item.url + item.emphasis} item={item} />
                ))}
              </ul>
            </section>
          )
        })}

        <p className="px-1 text-micro leading-relaxed text-texto-sub">
          Projeto pessoal de análise financeira, construído a partir de dados públicos. Onde uma
          notícia é usada como referência, ela reproduz o release oficial da instituição — a fonte
          primária correspondente também está listada acima sempre que foi possível localizá-la.
        </p>
      </main>
    </>
  )
}
