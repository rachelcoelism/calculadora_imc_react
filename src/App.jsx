import { useState } from 'react';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');

  const alturaLimpa = Number(String(altura).trim().replace(',', '.'));
  const pesoLimpo = Number(String(peso).trim().replace(',', '.'));

  const imcValido =
    !Number.isNaN(alturaLimpa) &&
    !Number.isNaN(pesoLimpo) &&
    alturaLimpa > 0 &&
    pesoLimpo > 0;

  const imc = imcValido ? pesoLimpo / (alturaLimpa * alturaLimpa) : null;

  const tabelaImc = [
    { faixa: 'Abaixo de 18,5', classificacao: 'Abaixo do peso' },
    { faixa: '18,5 a 24,9', classificacao: 'Peso normal' },
    { faixa: '25,0 a 29,9', classificacao: 'Sobrepeso' },
    { faixa: '30,0 a 34,9', classificacao: 'Obesidade grau I' },
    { faixa: '35,0 a 39,9', classificacao: 'Obesidade grau II' },
    { faixa: '40,0 ou mais', classificacao: 'Obesidade grau III' },
  ];

  function obterClassificacao(valorImc) {
    if (valorImc < 18.5) return 'Abaixo do peso';
    if (valorImc < 25) return 'Peso normal';
    if (valorImc < 30) return 'Sobrepeso';
    if (valorImc < 35) return 'Obesidade grau I';
    if (valorImc < 40) return 'Obesidade grau II';
    return 'Obesidade grau III';
  }

  const classificacaoAtual = imcValido ? obterClassificacao(imc) : null;

  return (
    <div style={estilos.pagina}>
      <div aria-hidden="true" style={estilos.bgFull} />
      <div aria-hidden="true" style={estilos.glowEsquerdo} />
      <div aria-hidden="true" style={estilos.glowDireito} />

      <main style={estilos.conteudoCentralizado}>
        <header style={estilos.topo}>
          <span style={estilos.selo}>REACT • ÍNDICE DE MASSA CORPORAL</span>
          <h1 style={estilos.titulo}>Calculadora de IMC</h1>
          <p style={estilos.subtitulo}>
            Preencha a altura em metros (ex.: 1.50 ou 1.70) e o peso em kg para calcular o IMC e ver a faixa em tempo real.
          </p>
        </header>

        <div style={estilos.gradePrincipal}>
          <section style={estilos.colunaEsquerda}>
            <form onSubmit={(e) => e.preventDefault()} style={estilos.formulario}>
              <div style={estilos.campo}>
                <label htmlFor="altura" style={estilos.label}>
                  Altura em m (ex.: 1.70)
                </label>
                <input
                  id="altura"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Ex.: 1.70"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  style={estilos.input}
                />
              </div>

              <div style={estilos.campo}>
                <label htmlFor="peso" style={estilos.label}>
                  Peso em kg (ex.: 70)
                </label>
                <input
                  id="peso"
                  type="number"
                  step="0.1"
                  min="0"
                  placeholder="Ex.: 70"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  style={estilos.input}
                />
              </div>
            </form>

            <section aria-live="polite" style={estilos.resultadoGlass}>
              {imcValido ? (
                <>
                  <p style={estilos.resultadoTexto}>
                    Seu IMC: <strong style={estilos.valorDestaque}>{imc.toFixed(2)}</strong>
                  </p>
                  <p style={estilos.classificacaoTexto}>
                    Classificação: <strong>{classificacaoAtual}</strong>
                  </p>
                  {alturaLimpa > 3 && (
                    <p style={estilos.dicaAltura}>
                      Atenção: use a altura em metros (ex.: 1.50 em vez de 150).
                    </p>
                  )}
                </>
              ) : (
                <p style={estilos.avisoTexto}>
                  Digite valores válidos de altura e peso para calcular o IMC.
                </p>
              )}
            </section>
          </section>

          <section style={estilos.colunaDireita}>
            <h2 style={estilos.tabelaTitulo}>Tabela de Classificação do IMC</h2>
            <div style={estilos.tabelaGlassWrapper}>
              <table style={estilos.tabela}>
                <thead>
                  <tr>
                    <th style={estilos.th}>IMC</th>
                    <th style={estilos.th}>Classificação</th>
                  </tr>
                </thead>
                <tbody>
                  {tabelaImc.map((linha) => {
                    const ativa = classificacaoAtual === linha.classificacao;
                    return (
                      <tr
                        key={linha.classificacao}
                        style={{
                          ...estilos.tr,
                          backgroundColor: ativa
                            ? 'rgba(0, 6, 255, 0.36)'
                            : 'transparent',
                          fontWeight: ativa ? '700' : '400',
                        }}
                      >
                        <td style={estilos.td}>{linha.faixa}</td>
                        <td style={estilos.td}>{linha.classificacao}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

const estilos = {
  pagina: {
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    color: '#FDFFFC',
  },
  bgFull: {
    position: 'fixed',
    inset: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#11131F',
    backgroundImage:
      'radial-gradient(circle at 14% 16%, rgba(0, 6, 255, 0.36), transparent 46%), radial-gradient(circle at 86% 82%, rgba(0, 6, 255, 0.24), transparent 52%), linear-gradient(145deg, #090b14 0%, #11131F 55%, #0c1230 100%)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  glowEsquerdo: {
    position: 'fixed',
    top: '-120px',
    left: '-120px',
    width: '360px',
    height: '360px',
    borderRadius: '50%',
    background: 'rgba(0, 6, 255, 0.28)',
    filter: 'blur(95px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  glowDireito: {
    position: 'fixed',
    bottom: '-140px',
    right: '-120px',
    width: '380px',
    height: '380px',
    borderRadius: '50%',
    background: 'rgba(0, 6, 255, 0.22)',
    filter: 'blur(105px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  conteudoCentralizado: {
    position: 'relative',
    zIndex: 1,
    width: '100%',
    maxWidth: '920px',
    margin: '0 auto',
    padding: '32px',
    borderRadius: '20px',
    backgroundColor: 'rgba(253, 255, 252, 0.05)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    border: '1px solid rgba(253, 255, 252, 0.16)',
    boxShadow:
      '0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(253, 255, 252, 0.2)',
  },
  topo: {
    textAlign: 'center',
    marginBottom: '26px',
  },
  selo: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#FDFFFC',
    backgroundColor: 'rgba(0, 6, 255, 0.38)',
    border: '1px solid rgba(253, 255, 252, 0.22)',
    padding: '5px 12px',
    borderRadius: '999px',
    marginBottom: '12px',
  },
  titulo: {
    margin: '0 0 8px 0',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 'clamp(1.8rem, 3vw, 2.35rem)',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    color: '#FDFFFC',
  },
  subtitulo: {
    margin: '0 auto',
    maxWidth: '640px',
    color: 'rgba(253, 255, 252, 0.78)',
    fontSize: '0.96rem',
    lineHeight: 1.55,
  },
  gradePrincipal: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    alignItems: 'stretch',
  },
  colunaEsquerda: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '18px',
  },
  colunaDireita: {
    display: 'flex',
    flexDirection: 'column',
  },
  formulario: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '14px',
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
    textAlign: 'center',
  },
  label: {
    fontSize: '0.88rem',
    fontWeight: '600',
    color: '#FDFFFC',
  },
  input: {
    padding: '11px 14px',
    borderRadius: '12px',
    border: '1px solid rgba(253, 255, 252, 0.22)',
    backgroundColor: 'rgba(17, 19, 31, 0.62)',
    color: '#FDFFFC',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.98rem',
    outline: 'none',
    boxShadow: 'inset 0 1px 0 rgba(253, 255, 252, 0.08)',
  },
  resultadoGlass: {
    flex: 1,
    minHeight: '148px',
    padding: '20px',
    borderRadius: '14px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    background:
      'linear-gradient(135deg, rgba(0, 6, 255, 0.28), rgba(253, 255, 252, 0.05))',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(253, 255, 252, 0.2)',
  },
  resultadoTexto: {
    margin: '0 0 8px 0',
    fontSize: '1.15rem',
    color: '#FDFFFC',
  },
  valorDestaque: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1.4rem',
    color: '#FDFFFC',
  },
  classificacaoTexto: {
    margin: 0,
    fontSize: '1rem',
    color: 'rgba(253, 255, 252, 0.92)',
  },
  dicaAltura: {
    margin: '8px 0 0 0',
    fontSize: '0.82rem',
    color: '#ffd6ce',
  },
  avisoTexto: {
    margin: 0,
    color: 'rgba(253, 255, 252, 0.78)',
    fontSize: '0.95rem',
  },
  tabelaTitulo: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1.1rem',
    margin: '0 0 10px 0',
    textAlign: 'center',
    color: '#FDFFFC',
  },
  tabelaGlassWrapper: {
    flex: 1,
    borderRadius: '14px',
    overflow: 'hidden',
    border: '1px solid rgba(253, 255, 252, 0.16)',
    backgroundColor: 'rgba(17, 19, 31, 0.48)',
  },
  tabela: {
    width: '100%',
    height: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '11px 14px',
    backgroundColor: 'rgba(0, 6, 255, 0.3)',
    borderBottom: '1px solid rgba(253, 255, 252, 0.16)',
    fontSize: '0.9rem',
    color: '#FDFFFC',
  },
  tr: {
    borderBottom: '1px solid rgba(253, 255, 252, 0.09)',
    transition: 'background-color 0.2s ease',
  },
  td: {
    padding: '10px 14px',
    fontSize: '0.92rem',
    color: '#FDFFFC',
  },
};

export default App;