import { useState } from 'react'

const navigation = [
  { label: 'Overview', icon: 'bi-grid-1x2', active: true },
  { label: 'Audit records', icon: 'bi-journal-text' },
  { label: 'Payslips', icon: 'bi-wallet2' },
  { label: 'Invoices', icon: 'bi-receipt' },
]

const secondaryNavigation = [
  { label: 'Reports', icon: 'bi-bar-chart-line' },
  { label: 'Settings', icon: 'bi-gear' },
]

const sampleRecords = [
  { name: 'John Kamau', reference: 'PAY-2026-041', type: 'Payslip', gross: '48,000.00', expected: '39,420.00', reported: '39,420.00', variance: '0.00', status: 'Balanced', date: '27 Nov 2026' },
  { name: 'Mary Wanjiku', reference: 'PAY-2026-040', type: 'Payslip', gross: '62,000.00', expected: '49,850.00', reported: '50,350.00', variance: '+500.00', status: 'Discrepancy', date: '26 Nov 2026' },
  { name: 'ABC Supplies Ltd', reference: 'INV-2026-018', type: 'Invoice', gross: '95,000.00', expected: '95,000.00', reported: '95,000.00', variance: '0.00', status: 'Reviewed', date: '25 Nov 2026' },
  { name: 'Grace Achieng', reference: 'PAY-2026-039', type: 'Payslip', gross: '55,000.00', expected: '44,100.00', reported: '43,900.00', variance: '-200.00', status: 'Discrepancy', date: '24 Nov 2026' },
]

function Sidebar({ activePage, setActivePage, onClose }) {
  return (
    <aside className="sidebar">
      <div className="brand-lockup">
        <div className="brand-mark"><i className="bi bi-activity" /></div>
        <div>
          <div className="brand-name">PayPulse</div>
          <div className="brand-caption">FINANCIAL OPERATIONS</div>
        </div>
        <button className="icon-button sidebar-close d-lg-none ms-auto" onClick={onClose} aria-label="Close navigation">
          <i className="bi bi-x-lg" />
        </button>
      </div>

      <div className="nav-group-label">WORKSPACE</div>
      <nav className="app-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            key={item.label}
            className={`nav-link-custom ${activePage === item.label ? 'active' : ''}`}
            onClick={() => { setActivePage(item.label); onClose?.() }}
          >
            <i className={`bi ${item.icon}`} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="nav-group-label nav-group-spaced">ANALYSIS</div>
      <nav className="app-nav" aria-label="Analysis navigation">
        {secondaryNavigation.map((item) => (
          <button
            key={item.label}
            className={`nav-link-custom ${activePage === item.label ? 'active' : ''}`}
            onClick={() => { setActivePage(item.label); onClose?.() }}
          >
            <i className={`bi ${item.icon}`} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="workspace-note">
          <div className="workspace-note-label">CURRENT WORKSPACE</div>
          <div className="workspace-note-name">Operations team</div>
          <div className="workspace-note-meta">Kenya · KES</div>
        </div>
        <div className="profile-row">
          <div className="avatar">SM</div>
          <div className="profile-copy">
            <div className="profile-name">Workspace admin</div>
            <div className="profile-role">Administrator</div>
          </div>
          <i className="bi bi-three-dots profile-menu" />
        </div>
      </div>
    </aside>
  )
}

function Metric({ label, value, note, tone = 'default' }) {
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className={`metric-value ${tone}`}>{value}</div>
      <div className="metric-note">{note}</div>
    </div>
  )
}

function Status({ value }) {
  const statusClass = value.toLowerCase()
  return <span className={`status status-${statusClass}`}><span className="status-dot" />{value}</span>
}

function RecordsTable({ records }) {
  return (
    <div className="table-responsive records-table-wrap">
      <table className="table records-table align-middle mb-0">
        <thead>
          <tr>
            <th>NAME / REFERENCE</th>
            <th>TYPE</th>
            <th className="text-end">GROSS</th>
            <th className="text-end">EXPECTED NET</th>
            <th className="text-end">REPORTED NET</th>
            <th className="text-end">VARIANCE</th>
            <th>STATUS</th>
            <th>DATE</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.reference}>
              <td>
                <div className="record-name">{record.name}</div>
                <div className="record-reference">{record.reference}</div>
              </td>
              <td><span className="type-label">{record.type}</span></td>
              <td className="text-end amount">{record.gross}</td>
              <td className="text-end amount">{record.expected}</td>
              <td className="text-end amount">{record.reported}</td>
              <td className={`text-end amount ${record.variance === '0.00' ? '' : 'variance-alert'}`}>{record.variance}</td>
              <td><Status value={record.status} /></td>
              <td className="date-cell">{record.date}</td>
              <td><button className="icon-button row-action" aria-label={`More actions for ${record.name}`}><i className="bi bi-three-dots" /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Dashboard() {
  const [filter, setFilter] = useState('All records')
  const [search, setSearch] = useState('')
  const filters = ['All records', 'Payslips', 'Invoices', 'Discrepancies']

  const filteredRecords = sampleRecords.filter((record) => {
    const matchesSearch = `${record.name} ${record.reference}`.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      filter === 'All records' ||
      (filter === 'Payslips' && record.type === 'Payslip') ||
      (filter === 'Invoices' && record.type === 'Invoice') ||
      (filter === 'Discrepancies' && record.status === 'Discrepancy')
    return matchesSearch && matchesFilter
  })

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">FRIDAY, 27 NOVEMBER 2026</div>
          <h1>Overview</h1>
          <p className="page-description">A working view of your financial records and audit activity.</p>
        </div>
        <button className="btn btn-primary add-record-button" disabled title="Record creation will be enabled in a later phase">
          <i className="bi bi-plus-lg me-2" />Add record
        </button>
      </div>

      <section className="overview-section" aria-labelledby="financial-position-heading">
        <div className="section-heading">
          <div>
            <div className="eyebrow">FINANCIAL POSITION</div>
            <h2 id="financial-position-heading">November at a glance</h2>
          </div>
          <button className="period-button" disabled><i className="bi bi-calendar3 me-2" />This month</button>
        </div>
        <div className="metrics-grid">
          <Metric label="Total gross" value="KES 842,500.00" note="Across 12 records" />
          <Metric label="Reported net" value="KES 717,500.00" note="Submitted amounts" />
          <Metric label="Expected net" value="KES 713,250.00" note="Calculated amounts" />
          <Metric label="Net variance" value="+4,250.00" note="KES · Across all records" tone="metric-warning" />
        </div>
        <div className="overview-foot">
          <div className="foot-stat"><span className="foot-dot dot-danger" /><strong>3</strong> open discrepancies</div>
          <div className="foot-stat"><span className="foot-dot dot-success" /><strong>9</strong> balanced or reviewed</div>
          <div className="foot-stat"><strong>12</strong> records in total</div>
        </div>
      </section>

      <section className="records-section" aria-labelledby="records-heading">
        <div className="section-heading records-heading">
          <div>
            <div className="eyebrow">AUDIT REGISTER</div>
            <h2 id="records-heading">Recent records</h2>
          </div>
          <button className="text-action" disabled>View all records <i className="bi bi-arrow-right ms-1" /></button>
        </div>

        <div className="records-toolbar">
          <div className="filter-tabs" role="group" aria-label="Filter records">
            {filters.map((item) => (
              <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
          <div className="search-control">
            <i className="bi bi-search" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records" aria-label="Search records" />
            <kbd>⌘ K</kbd>
          </div>
        </div>

        <RecordsTable records={filteredRecords} />
        <div className="table-footer">
          <span>Showing {filteredRecords.length} of 12 records <span className="demo-note">· Illustrative data</span></span>
          <div className="pagination-note">Pagination will be connected to the API in a later phase.</div>
        </div>
      </section>
    </>
  )
}

function PlaceholderPage({ title }) {
  return (
    <div className="placeholder-page">
      <div className="eyebrow">PAYPULSE WORKSPACE</div>
      <h1>{title}</h1>
      <p>This workspace is part of the planned application. Its functionality will be implemented in the next development phases.</p>
    </div>
  )
}

export default function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [theme, setTheme] = useState('light')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

  return (
    <div className="app-shell" data-theme={theme}>
      <div className={`sidebar-backdrop ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} />
      <div className={`sidebar-container ${sidebarOpen ? 'open' : ''}`}>
        <Sidebar activePage={activePage} setActivePage={setActivePage} onClose={() => setSidebarOpen(false)} />
      </div>

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu-button d-lg-none" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            <i className="bi bi-list" />
          </button>
          <div className="breadcrumb-label">Workspace <i className="bi bi-chevron-right" /> <strong>{activePage}</strong></div>
          <div className="topbar-actions">
            <span className="environment-label"><span className="environment-dot" />Development</span>
            <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title="Toggle colour theme">
              <i className={`bi ${theme === 'light' ? 'bi-moon' : 'bi-sun'}`} />
            </button>
            <div className="topbar-avatar">SM</div>
          </div>
        </header>

        <div className="page-content">
          {activePage === 'Overview' ? <Dashboard /> : <PlaceholderPage title={activePage} />}
          <footer className="app-footer">
            <span>PayPulse <span className="footer-divider">/</span> Financial operations</span>
            <span>Phase 1 · Foundation</span>
          </footer>
        </div>
      </main>
    </div>
  )
}
