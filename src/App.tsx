import { useEffect, useState } from 'react'

export default function App() {
  const [page, setPage] = useState('menu')
  const [money, setMoney] = useState(0)
  const [value, setValue] = useState('')
  const [item, setItem] = useState('')

  const [transactions, setTransactions] = useState<any[]>(() => {
    const saved = localStorage.getItem('transactions')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  function addMoney() {
    if (!value || !item) return

    const amount = Number(value)

    setMoney((prev) => prev + amount)

    setTransactions([
      ...transactions,
      {
        item,
        amount,
        date: new Date().toLocaleDateString('pt-BR')
      }
    ])

    setValue('')
    setItem('')
  }

  function removeMoney() {
    if (!value || !item) return

    const amount = Number(value)

    setMoney((prev) => prev - amount)

    setTransactions([
      ...transactions,
      {
        item,
        amount: -amount,
        date: new Date().toLocaleDateString('pt-BR')
      }
    ])

    setValue('')
    setItem('')
  }

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#16181d',
        color: 'white',
        fontFamily: 'Arial'
      }}
    >
      <aside
        style={{
          width: 140,
          background: '#1f232b',
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 15,
          borderRight: '1px solid #333'
        }}
      >
        <button onClick={() => setPage('menu')} style={btn}>
          Menu
        </button>

        <button onClick={() => setPage('money')} style={btn}>
          Dinheiro
        </button>

        <button onClick={() => setPage('invest')} style={btn}>
          Investimentos
        </button>

        <button onClick={() => setPage('summary')} style={btn}>
          Resumo
        </button>
      </aside>

      <main style={{ flex: 1, padding: 30 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 30
          }}
        >
          <h1>Painel Financeiro</h1>

          <div
            style={{
              background: '#1f232b',
              padding: 15,
              borderRadius: 15
            }}
          >
            {new Date().toLocaleDateString('pt-BR')}<br />
            {new Date().toLocaleTimeString('pt-BR')}
          </div>
        </div>

        {page === 'menu' && (
          <div style={card}>
            <h2>Resumo Geral</h2>
            <p>Total em carteira: R$ {money}</p>
            <p>Total de movimentações: {transactions.length}</p>
          </div>
        )}

        {page === 'money' && (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 20,
                marginBottom: 20
              }}
            >
              <div style={card}>
                <h2>Adicionar Dinheiro</h2>

                <input
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  placeholder='Nome do item'
                  style={input}
                />

                <input
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder='Valor'
                  type='number'
                  style={input}
                />

                <button onClick={addMoney} style={greenBtn}>
                  Adicionar
                </button>
              </div>

              <div style={card}>
                <h2>Retirar Dinheiro</h2>

                <input
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  placeholder='Nome do item'
                  style={input}
                />

                <input
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder='Valor'
                  type='number'
                  style={input}
                />

                <button onClick={removeMoney} style={redBtn}>
                  Retirar
                </button>
              </div>
            </div>

            <div style={card}>
              <h2>Total de dinheiro</h2>

              <h1 style={{ color: '#4ade80', fontSize: 40 }}>
                R$ {money}
              </h1>
            </div>

            <div style={{ ...card, marginTop: 20 }}>
              <h2>Histórico</h2>

              <table width='100%'>
                <thead>
                  <tr>
                    <th align='left'>Item</th>
                    <th align='left'>Valor</th>
                    <th align='left'>Data</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((t, index) => (
                    <tr key={index}>
                      <td>{t.item}</td>
                      <td>R$ {t.amount}</td>
                      <td>{t.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === 'invest' && (
          <div style={card}>
            <h2>Investimentos</h2>
            <p>Área para registrar investimentos.</p>
          </div>
        )}

        {page === 'summary' && (
          <div style={card}>
            <h2>Resumo Financeiro</h2>
            <p>Dinheiro total: R$ {money}</p>
            <p>Compras registradas: {transactions.length}</p>
          </div>
        )}
      </main>
    </div>
  )
}

const btn = {
  background: '#2a2f39',
  color: 'white',
  border: 'none',
  padding: 15,
  borderRadius: 12,
  cursor: 'pointer'
}

const card = {
  background: '#1f232b',
  padding: 20,
  borderRadius: 20
}

const input = {
  width: '100%',
  padding: 12,
  marginTop: 10,
  marginBottom: 10,
  borderRadius: 10,
  border: 'none',
  background: '#2a2f39',
  color: 'white'
}

const greenBtn = {
  width: '100%',
  padding: 12,
  background: '#16a34a',
  border: 'none',
  borderRadius: 10,
  color: 'white',
  cursor: 'pointer'
}

const redBtn = {
  width: '100%',
  padding: 12,
  background: '#dc2626',
  border: 'none',
  borderRadius: 10,
  color: 'white',
  cursor: 'pointer'
}
