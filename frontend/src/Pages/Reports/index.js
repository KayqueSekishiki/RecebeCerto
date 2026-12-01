import { useEffect, useMemo, useState } from "react";
import { Aside } from "../../Components/Aside";
import { Header } from "../../Components/Header";
import { useMyContext } from "../../Hooks/useMyContext";
import api from "../../services/api";
import { compareDateStatus, currentDateFormatted, parseLocalDate } from "../../Utils/date";
import "./styles.css";

const money = (cents) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    (Number(cents) || 0) / 100
  );

const statusFor = (charge) => {
  if (charge.status === "Pago") return "paid";
  return compareDateStatus(charge.expired_date) === "Vencida" ? "overdue" : "pending";
};

const statusLabels = { paid: "Pagas", pending: "Pendentes", overdue: "Vencidas" };
const statusColors = { paid: "#167d70", pending: "#e0a43b", overdue: "#c86b62" };

function buildMonths(amount) {
  const now = new Date();
  return Array.from({ length: amount }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - amount + index + 1, 1);
    return {
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: new Intl.DateTimeFormat("pt-BR", { month: "short" })
        .format(date)
        .replace(".", ""),
    };
  });
}

export const Reports = () => {
  const { headers } = useMyContext();
  const [charges, setCharges] = useState([]);
  const [period, setPeriod] = useState(6);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;
    const loadCharges = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/charges", { headers });
        if (active) setCharges(Array.isArray(data) ? data : []);
      } catch {
        if (active) setError("Não foi possível carregar os relatórios. Tente novamente.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadCharges();
    return () => {
      active = false;
    };
  }, [headers, reload]);

  const months = useMemo(() => buildMonths(period), [period]);
  const monthKeys = useMemo(() => new Set(months.map((month) => month.key)), [months]);

  const periodCharges = useMemo(
    () =>
      charges.filter((charge) => {
        const date = parseLocalDate(charge.expired_date);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        return !Number.isNaN(date.getTime()) && monthKeys.has(key);
      }),
    [charges, monthKeys]
  );

  const filteredCharges = useMemo(
    () =>
      periodCharges.filter((charge) =>
        statusFilter === "all" ? true : statusFor(charge) === statusFilter
      ),
    [periodCharges, statusFilter]
  );

  const monthlyData = useMemo(
    () =>
      months.map((month) => {
        const monthCharges = filteredCharges.filter((charge) => {
          const date = parseLocalDate(charge.expired_date);
          return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}` === month.key;
        });
        return {
          ...month,
          paid: monthCharges
            .filter((charge) => statusFor(charge) === "paid")
            .reduce((sum, charge) => sum + Number(charge.value || 0), 0),
          open: monthCharges
            .filter((charge) => statusFor(charge) !== "paid")
            .reduce((sum, charge) => sum + Number(charge.value || 0), 0),
        };
      }),
    [filteredCharges, months]
  );

  const summary = useMemo(() => {
    const result = {
      total: filteredCharges.reduce((sum, charge) => sum + Number(charge.value || 0), 0),
      paid: 0,
      pending: 0,
      overdue: 0,
      statusCounts: { paid: 0, pending: 0, overdue: 0 },
    };
    filteredCharges.forEach((charge) => {
      const status = statusFor(charge);
      result[status] += Number(charge.value || 0);
      result.statusCounts[status] += 1;
    });
    return result;
  }, [filteredCharges]);

  const customerBalances = useMemo(() => {
    const totals = new Map();
    filteredCharges
      .filter((charge) => statusFor(charge) !== "paid")
      .forEach((charge) => {
        const name = charge.name || "Cliente sem nome";
        const key = charge.client_id ?? name;
        const balance = totals.get(key) || { key, name, amount: 0 };
        balance.amount += Number(charge.value || 0);
        totals.set(key, balance);
      });
    return [...totals.values()]
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [filteredCharges]);

  const maxMonthly = Math.max(...monthlyData.map((month) => month.paid + month.open), 0);
  const maxCustomerBalance = Math.max(...customerBalances.map((customer) => customer.amount), 0);
  const donutItems = ["paid", "pending", "overdue"].map((key) => ({
    key,
    label: statusLabels[key],
    count: summary.statusCounts[key],
    color: statusColors[key],
  }));
  const donutTotal = donutItems.reduce((sum, item) => sum + item.count, 0);
  const circumference = 2 * Math.PI * 43;
  let donutOffset = 0;

  const exportCsv = () => {
    const rows = [
      ["ID", "Cliente", "Descrição", "Vencimento", "Status", "Valor"],
      ...filteredCharges.map((charge) => [
        charge.id,
        charge.name || "",
        charge.description || "",
        currentDateFormatted(charge.expired_date),
        statusLabels[statusFor(charge)],
        money(charge.value),
      ]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(";"))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `relatorio-cobrancas-${period}m.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="container-reports">
      <Aside page="reports" />
      <div className="reports-right">
        <Header page="reports" />
        <main className="container-main reports-main">
          <section className="reports-heading">
            <div>
              <p className="reports-eyebrow">Visão financeira</p>
              <h1>Relatórios</h1>
              <p className="reports-subtitle">Acompanhe o desempenho das suas cobranças.</p>
            </div>
            <div className="reports-controls">
              <label className="reports-select-label">
                Período
                <select value={period} onChange={(event) => setPeriod(Number(event.target.value))}>
                  <option value={6}>Últimos 6 meses</option>
                  <option value={12}>Últimos 12 meses</option>
                </select>
              </label>
              <label className="reports-select-label">
                Situação
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="all">Todas</option>
                  <option value="paid">Pagas</option>
                  <option value="pending">Pendentes</option>
                  <option value="overdue">Vencidas</option>
                </select>
              </label>
              <button className="reports-export" type="button" onClick={exportCsv} disabled={!filteredCharges.length}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
                </svg>
                Exportar CSV
              </button>
            </div>
          </section>

          {error ? (
            <section className="reports-message" role="alert">
              <p>{error}</p>
              <button type="button" onClick={() => setReload((value) => value + 1)}>Tentar novamente</button>
            </section>
          ) : loading ? (
            <div className="reports-loading" role="status">Carregando seus relatórios…</div>
          ) : (
            <>
              <section className="reports-summary" aria-label="Resumo financeiro">
                <article className="report-stat report-stat--total">
                  <span className="report-stat-icon" aria-hidden="true">R$</span>
                  <div><span>Valor no período</span><strong>{money(summary.total)}</strong><small>{filteredCharges.length} cobranças</small></div>
                </article>
                <article className="report-stat report-stat--paid">
                  <span className="report-stat-icon" aria-hidden="true">✓</span>
                  <div><span>Recebido</span><strong>{money(summary.paid)}</strong><small>{summary.statusCounts.paid} pagas</small></div>
                </article>
                <article className="report-stat report-stat--pending">
                  <span className="report-stat-icon" aria-hidden="true">◷</span>
                  <div><span>Em aberto</span><strong>{money(summary.pending)}</strong><small>{summary.statusCounts.pending} pendentes</small></div>
                </article>
                <article className="report-stat report-stat--overdue">
                  <span className="report-stat-icon" aria-hidden="true">!</span>
                  <div><span>Em atraso</span><strong>{money(summary.overdue)}</strong><small>{summary.statusCounts.overdue} vencidas</small></div>
                </article>
              </section>

              <section className="reports-grid">
                <article className="report-card report-card--monthly">
                  <div className="report-card-heading">
                    <div><h2>Movimento mensal</h2><p>Valores agrupados pela data de vencimento</p></div>
                    <div className="report-legend"><span><i className="legend-paid" />Pagas</span><span><i className="legend-open" />Em aberto</span></div>
                  </div>
                  {filteredCharges.length ? (
                    <div className="monthly-chart" style={{ gridTemplateColumns: `repeat(${months.length}, minmax(0, 1fr))` }} role="img" aria-label={`Gráfico de cobranças dos últimos ${period} meses`}>
                      {monthlyData.map((month) => {
                        const paidHeight = maxMonthly ? (month.paid / maxMonthly) * 100 : 0;
                        const openHeight = maxMonthly ? (month.open / maxMonthly) * 100 : 0;
                        return (
                          <div className="monthly-chart-column" key={month.key}>
                            <div className="monthly-chart-values">
                              <span className="monthly-chart-total">{money(month.paid + month.open)}</span>
                              <div className="monthly-bar-pair">
                                <span className="monthly-bar monthly-bar--paid" style={{ height: `${paidHeight}%` }} title={`Pagas: ${money(month.paid)}`} />
                                <span className="monthly-bar monthly-bar--open" style={{ height: `${openHeight}%` }} title={`Em aberto: ${money(month.open)}`} />
                              </div>
                            </div>
                            <span className="monthly-chart-label">{month.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : <p className="report-empty">Nenhuma cobrança encontrada nesse período e situação.</p>}
                </article>

                <article className="report-card report-card--status">
                  <div className="report-card-heading"><div><h2>Situação das cobranças</h2><p>Distribuição por quantidade</p></div></div>
                  {donutTotal ? (
                    <div className="status-chart-layout">
                      <svg className="status-donut" viewBox="0 0 120 120" role="img" aria-label="Distribuição de cobranças por situação">
                        <circle cx="60" cy="60" r="43" fill="none" stroke="#edf2ef" strokeWidth="14" />
                        {donutItems.map((item) => {
                          const length = (item.count / donutTotal) * circumference;
                          const offset = donutOffset;
                          donutOffset += length;
                          return <circle key={item.key} cx="60" cy="60" r="43" fill="none" stroke={item.color} strokeWidth="14" strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-offset} transform="rotate(-90 60 60)" />;
                        })}
                        <text x="60" y="57" textAnchor="middle" className="donut-count">{donutTotal}</text>
                        <text x="60" y="73" textAnchor="middle" className="donut-caption">cobranças</text>
                      </svg>
                      <ul className="status-legend">
                        {donutItems.map((item) => <li key={item.key}><span><i style={{ backgroundColor: item.color }} />{item.label}</span><strong>{item.count}</strong></li>)}
                      </ul>
                    </div>
                  ) : <p className="report-empty">Sem cobranças para mostrar.</p>}
                </article>

                <article className="report-card report-card--customers">
                  <div className="report-card-heading"><div><h2>Maiores saldos em aberto</h2><p>Clientes com maior valor pendente</p></div></div>
                  {customerBalances.length ? (
                    <ul className="customer-balance-list">
                      {customerBalances.map((customer) => (
                        <li key={customer.key}>
                          <div className="customer-balance-heading"><span title={customer.name}>{customer.name}</span><strong>{money(customer.amount)}</strong></div>
                          <div className="customer-balance-track"><span style={{ width: `${(customer.amount / maxCustomerBalance) * 100}%` }} /></div>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="report-empty">Não há valores em aberto nesse período.</p>}
                </article>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
