
import { useState } from "react";
import {
  Activity,
  HeartPulse,
  LayoutDashboard,
  ClipboardList,
  ChartLine,
  History,
  Settings,
  HelpCircle,
  Bell,
  Search,
  ArrowUpRight,
  Users,
  TrendingUp,
  ShieldCheck,
  CalendarDays,
  Plus,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Prediction from "./components/Prediction";
import "./App.css";

const chartData = [
  { month: "Jan", patients: 42 },
  { month: "Feb", patients: 55 },
  { month: "Mar", patients: 48 },
  { month: "Apr", patients: 70 },
  { month: "May", patients: 62 },
  { month: "Jun", patients: 85 },
  { month: "Jul", patients: 74 },
  { month: "Aug", patients: 96 },
  { month: "Sep", patients: 82 },
  { month: "Oct", patients: 105 },
  { month: "Nov", patients: 92 },
  { month: "Dec", patients: 118 },
];

const recentPatients = [
  {
    name: "Patient #001",
    id: "HD-2026-001",
    age: 45,
    date: "Dec 28, 2026",
    status: "Low Risk",
    color: "green",
  },
  {
    name: "Patient #002",
    id: "HD-2026-002",
    age: 58,
    date: "Dec 27, 2026",
    status: "High Risk",
    color: "red",
  },
  {
    name: "Patient #003",
    id: "HD-2026-003",
    age: 51,
    date: "Dec 26, 2026",
    status: "Low Risk",
    color: "green",
  },
];

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "New Prediction", icon: ClipboardList },
  { name: "Analytics", icon: ChartLine },
  { name: "History", icon: History },
];

function Sidebar({ active, setActive, open, setOpen }) {
  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-icon">
          <HeartPulse size={25} />
        </div>

        <div>
          <h2>
            Cardio<span>AI</span>
          </h2>
          <p>HEALTH INTELLIGENCE</p>
        </div>

        <button
          className="mobile-close"
          onClick={() => setOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="nav-menu">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                active === item.name ? "active" : ""
              }`}
              onClick={() => {
                setActive(item.name);
                setOpen(false);
              }}
            >
              <Icon size={19} />

              <span>{item.name}</span>

              {item.name === "New Prediction" && (
                <span className="nav-new">NEW</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-label">PREFERENCES</div>

      <nav className="nav-menu">
        <button className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <button className="nav-item">
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <div className="upgrade-icon">
            <ShieldCheck size={22} />
          </div>

          <h3>AI Powered Health</h3>
          <p>Explore intelligent heart health assessment.</p>
          <span>HEALTHCARE TECHNOLOGY</span>
        </div>

        <div className="sidebar-footer">
          <div className="avatar">VA</div>

          <div className="user-info">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} />
        </div>
      </div>
    </aside>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={21} />
        </div>

        <span className="stat-arrow">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <p className="stat-title">{title}</p>
      <h2>{value}</h2>
      <p className="stat-subtitle">{subtitle}</p>
    </div>
  );
}

function Dashboard({ onNewPrediction }) {
  return (
    <>
      <div className="welcome-section">
        <div>
          <div className="welcome-tag">
            <span className="live-dot" />
            HEALTH OVERVIEW
          </div>

          <h1>
            Welcome back, Admin <span>👋</span>
          </h1>

          <p>
            Here's what's happening with your heart health assessment system.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={onNewPrediction}
        >
          <Plus size={19} />
          New Prediction
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Assessments"
          value="1,284"
          subtitle="Demo dashboard statistic"
          icon={Users}
          color="blue"
        />

        <StatCard
          title="Low Risk Results"
          value="842"
          subtitle="Demo dashboard statistic"
          icon={ShieldCheck}
          color="green"
        />

        <StatCard
          title="High Risk Results"
          value="442"
          subtitle="Demo dashboard statistic"
          icon={HeartPulse}
          color="red"
        />

        <StatCard
          title="Model Accuracy"
          value="--"
          subtitle="Add your actual test accuracy"
          icon={TrendingUp}
          color="purple"
        />
      </div>

      <div className="content-grid">
        <section className="panel analytics-panel">
          <div className="panel-heading">
            <div>
              <h3>Assessment Analytics</h3>
              <p>Illustrative monthly assessment data</p>
            </div>

            <button className="period-button">
              <CalendarDays size={16} />
              2026
              <ChevronDown size={15} />
            </button>
          </div>

          <div className="chart-legend">
            <span className="legend-dot" />
            Assessments
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id="chartGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#3987ff"
                      stopOpacity={0.3}
                    />

                    <stop
                      offset="95%"
                      stopColor="#3987ff"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#263247"
                  strokeDasharray="4 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  stroke="#718096"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  stroke="#718096"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                />

                <Tooltip
                  contentStyle={{
                    background: "#151f30",
                    border: "1px solid #29374b",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="patients"
                  stroke="#3987ff"
                  strokeWidth={3}
                  fill="url(#chartGradient)"
                  activeDot={{
                    r: 5,
                    fill: "#3987ff",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel model-panel">
          <div className="panel-heading">
            <div>
              <h3>AI Model Status</h3>
              <p>Prediction engine overview</p>
            </div>

            <div className="model-icon">
              <Activity size={20} />
            </div>
          </div>

          <div className="model-status">
            <div className="status-indicator" />
            <span>Frontend Preview</span>
          </div>

          <div className="model-details">
            <div>
              <span>Algorithm</span>
              <strong>Logistic Regression</strong>
            </div>

            <div>
              <span>Model Type</span>
              <strong>Binary Classification</strong>
            </div>

            <div>
              <span>Backend Connection</span>
              <strong className="pending-text">
                Not Connected
              </strong>
            </div>
          </div>

          <div className="model-note">
            <ShieldCheck size={18} />
            <p>
              Your trained ML model will be connected in a later step.
            </p>
          </div>
        </section>
      </div>

      <section className="panel history-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Assessments</h3>
            <p>Illustrative sample records for UI preview</p>
          </div>

          <button className="view-all">
            View All <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>PATIENT</th>
                <th>PATIENT ID</th>
                <th>AGE</th>
                <th>DATE</th>
                <th>ASSESSMENT</th>
              </tr>
            </thead>

            <tbody>
              {recentPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="patient-cell">
                      <div className="patient-avatar">
                        {patient.name.slice(-3)}
                      </div>

                      <strong>{patient.name}</strong>
                    </div>
                  </td>

                  <td className="muted-cell">
                    {patient.id}
                  </td>

                  <td>{patient.age}</td>

                  <td className="muted-cell">
                    {patient.date}
                  </td>

                  <td>
                    <span className={`risk-badge ${patient.color}`}>
                      <span />
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>
          © 2026 CardioAI. Heart Health Intelligence.
        </span>

        <span>
          For educational and research purposes only.
        </span>
      </footer>
    </>
  );
}

function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openPrediction = () => {
    setActive("New Prediction");
    setSidebarOpen(false);
  };

  return (
    <div className="app-layout">
      <Sidebar
        active={active}
        setActive={setActive}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <span className="breadcrumb">Workspace /</span>
              <strong>{active}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <span>⌘ K</span>
            </div>

            <button className="notification-button">
              <Bell size={19} />
              <span />
            </button>

            <div className="top-avatar">VA</div>
          </div>
        </header>

        <div className="page-content">
          {active === "Dashboard" && (
            <Dashboard onNewPrediction={openPrediction} />
          )}

          {active === "New Prediction" && (
            <Prediction />
          )}

          {active !== "Dashboard" &&
            active !== "New Prediction" && (
              <div className="panel placeholder-panel">
                <Activity size={30} />

                <h2>{active}</h2>

                <p>
                  This section will be developed in the next steps.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setActive("Dashboard")}
                >
                  Back to Dashboard
                </button>
              </div>
            )}
        </div>
      </main>
    </div>
  );
}

export default App;
   