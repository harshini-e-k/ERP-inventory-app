import { useMemo, useState } from 'react'
import {
  LayoutDashboard, Package, Warehouse, ShoppingCart, Truck, Users,
  ReceiptText, BarChart3, Bell, Settings, Search, ChevronDown,
  ArrowUpRight, ArrowDownRight, MoreHorizontal, Plus, Menu,
  Boxes, CircleDollarSign, ClipboardList, Building2, MapPin,
  AlertTriangle, CheckCircle2, Clock3, Download, Filter, Edit3,
  Trash2, X, RefreshCw, ShieldCheck, UserRound, LogOut,
} from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './App.css'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Products', icon: Package },
  { label: 'Inventory', icon: Warehouse },
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Purchase', icon: Truck },
  { label: 'Customers', icon: Users },
]
const secondaryItems = [
  { label: 'Invoices', icon: ReceiptText },
  { label: 'Reports', icon: BarChart3 },
]

const chartData = [
  { name: 'May 12', sales: 11200 }, { name: 'May 13', sales: 14800 },
  { name: 'May 14', sales: 12600 }, { name: 'May 15', sales: 18900 },
  { name: 'May 16', sales: 16900 }, { name: 'May 17', sales: 22000 },
  { name: 'May 18', sales: 20500 },
]

const seedProducts = [
  { name: 'Wireless Keyboard', sku: 'SKU-1042', category: 'Accessories', stock: 8, price: '$49.99', status: 'Low stock' },
  { name: 'USB-C Hub', sku: 'SKU-2281', category: 'Accessories', stock: 12, price: '$39.50', status: 'Low stock' },
  { name: 'Desk Lamp', sku: 'SKU-3395', category: 'Office', stock: 5, price: '$28.00', status: 'Low stock' },
  { name: 'Ergonomic Chair', sku: 'SKU-4420', category: 'Furniture', stock: 64, price: '$189.00', status: 'In stock' },
  { name: '27-inch Monitor', sku: 'SKU-5581', category: 'Electronics', stock: 31, price: '$329.00', status: 'In stock' },
]
const orders = [
  { id: '#ORD-7842', customer: 'Northstar Retail', date: '18 May 2026', total: '$2,840.00', status: 'Completed', initials: 'NR' },
  { id: '#ORD-7841', customer: 'Apex Supplies', date: '18 May 2026', total: '$1,290.50', status: 'Processing', initials: 'AS' },
  { id: '#ORD-7840', customer: 'Brightstar Co.', date: '17 May 2026', total: '$3,420.00', status: 'Completed', initials: 'BC' },
  { id: '#ORD-7839', customer: 'Crest & Co.', date: '17 May 2026', total: '$860.00', status: 'Pending', initials: 'CC' },
]

function Status({ value }) {
  return <span className={`status ${value.toLowerCase().replaceAll(' ', '-')}`}>{value}</span>
}

function PageHeader({ title, subtitle, action = 'New record' }) {
  return <div className="page-heading"><div><p>BACKOFFICE ERP</p><h1>{title}</h1>{subtitle && <span className="page-subtitle">{subtitle}</span>}</div><button className="primary-button"><Plus size={17} /> {action}</button></div>
}

function Dashboard() {
  return <>
    <PageHeader title="Good morning, Harshini" action="New sale" />
    <div className="stats-grid">
      <article className="stat-card"><div className="stat-icon purple"><CircleDollarSign size={20}/></div><div className="stat-main"><span>Total revenue</span><strong>$84,289.50</strong><small className="positive"><ArrowUpRight size={13}/>12.5% <em>vs last month</em></small></div></article>
      <article className="stat-card"><div className="stat-icon teal"><ShoppingCart size={20}/></div><div className="stat-main"><span>Total orders</span><strong>1,429</strong><small className="positive"><ArrowUpRight size={13}/>8.2% <em>vs last month</em></small></div></article>
      <article className="stat-card"><div className="stat-icon blue"><Package size={20}/></div><div className="stat-main"><span>Products sold</span><strong>3,842</strong><small className="positive"><ArrowUpRight size={13}/>5.7% <em>vs last month</em></small></div></article>
      <article className="stat-card"><div className="stat-icon orange"><ClipboardList size={20}/></div><div className="stat-main"><span>Purchase cost</span><strong>$32,190.20</strong><small className="negative"><ArrowDownRight size={13}/>2.1% <em>vs last month</em></small></div></article>
    </div>
    <div className="analytics-grid">
      <article className="panel chart-panel"><div className="panel-header"><div><h2>Sales overview</h2><p>Revenue performance over time</p></div><button className="period-button">Last 7 days <ChevronDown size={14}/></button></div><div className="chart-summary"><strong>$84,289</strong><span className="positive"><ArrowUpRight size={13}/>12.5%</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:10,right:4,bottom:0,left:-20}}><defs><linearGradient id="sales" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={.22}/><stop offset="100%" stopColor="#6366f1" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#eef0f4" vertical={false}/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:'#9298a4',fontSize:11}}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#9298a4',fontSize:11}} tickFormatter={v=>`$${v/1000}k`}/><Tooltip/><Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2.5} fill="url(#sales)"/></AreaChart></ResponsiveContainer></div></article>
      <article className="panel stock-panel"><div className="panel-header"><div><h2>Low stock alert</h2><p>Items requiring attention</p></div><button className="text-button">View all</button></div><div className="stock-list">{seedProducts.slice(0,3).map((item,i)=><div className="stock-item" key={item.sku}><div className="product-thumb"><Package size={18}/></div><div className="stock-info"><strong>{item.name}</strong><span>{item.sku}</span><div className="progress"><i style={{width:`${item.stock}%`}}/></div></div><div className="stock-count"><strong>{item.stock}</strong><span>left</span></div></div>)}</div><button className="restock-button"><Truck size={16}/>Create purchase order</button></article>
    </div>
    <OrdersTable compact />
  </>
}

function OrdersTable({compact=false}) {
  const data = compact ? orders.slice(0,4) : orders
  return <article className="panel orders-panel"><div className="panel-header"><div><h2>{compact?'Recent orders':'Sales orders'}</h2><p>{compact?'Latest customer transactions':'All customer sales orders'}</p></div><button className="text-button">View all <ArrowUpRight size={14}/></button></div><div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th/></tr></thead><tbody>{data.map(order=><tr key={order.id}><td><strong>{order.id}</strong></td><td><div className="customer"><span>{order.initials}</span><strong>{order.customer}</strong></div></td><td>{order.date}</td><td><strong>{order.total}</strong></td><td><Status value={order.status}/></td><td><button className="more-button"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div></article>
}

function DataTable({type='products'}) {
  const [query,setQuery] = useState('')
  const [items,setItems] = useState(seedProducts)
  const filtered = useMemo(()=>items.filter(p=>`${p.name} ${p.sku}`.toLowerCase().includes(query.toLowerCase()) ),[items,query])
  return <><div className="toolbar"><div className="table-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${type}...`}/></div><button className="secondary-button"><Filter size={15}/>Filters</button><button className="secondary-button"><Download size={15}/>Export</button></div><article className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Stock</th><th>Price</th><th>Status</th><th/></tr></thead><tbody>{filtered.map(p=><tr key={p.sku}><td><div className="customer"><span className="product-avatar"><Package size={15}/></span><strong>{p.name}</strong></div></td><td>{p.sku}</td><td>{p.category}</td><td><strong>{p.stock}</strong></td><td><strong>{p.price}</strong></td><td><Status value={p.status}/></td><td><div className="row-actions"><button><Edit3 size={15}/></button><button onClick={()=>setItems(items.filter(i=>i.sku!==p.sku))}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div></article></>
}

function InventoryPage(){
  const warehouses=[['Headquarters','24,840','38 products', '98%'],['West Branch','18,260','31 products','94%'],['North Warehouse','12,480','24 products','91%']]
  return <><PageHeader title="Inventory" subtitle="Monitor stock levels across all locations" action="Stock adjustment"/><div className="warehouse-grid">{warehouses.map((w,i)=><article className="panel warehouse-card" key={w[0]}><div className="warehouse-icon"><Warehouse size={21}/></div><div><h3>{w[0]}</h3><p><MapPin size={12}/> {i===0?'New York':i===1?'Los Angeles':'Chicago'}</p></div><strong>{w[1]} <small>units</small></strong><div className="warehouse-meta"><span>{w[2]}</span><b>{w[3]} capacity</b></div></article>)}</div><DataTable /></>
}

function PurchasePage(){
  const po=[['PO-1048','GlobalTech Supply','18 May 2026','$8,420','Pending'],['PO-1047','Office Systems Ltd','17 May 2026','$4,290','Approved'],['PO-1046','Bright Components','15 May 2026','$6,710','Received'],['PO-1045','Prime Logistics','12 May 2026','$2,940','Rejected']]
  return <><PageHeader title="Purchase orders" subtitle="Manage supplier purchases and approvals" action="Create purchase order"/><article className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>PO Number</th><th>Supplier</th><th>Date</th><th>Total</th><th>Status</th><th/></tr></thead><tbody>{po.map(row=><tr key={row[0]}><td><strong>{row[0]}</strong></td><td>{row[1]}</td><td>{row[2]}</td><td><strong>{row[3]}</strong></td><td><Status value={row[4]}/></td><td><button className="more-button"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div></article></>
}

function CustomersPage(){
  const people=[['NR','Northstar Retail','Retail','$18,240','Completed'],['AS','Apex Supplies','Wholesale','$12,680','Active'],['BC','Brightstar Co.','Corporate','$9,420','Active'],['CC','Crest & Co.','Retail','$7,860','Inactive']]
  return <><PageHeader title="Customers" subtitle="Manage customer accounts and credit" action="Add customer"/><div className="toolbar"><div className="table-search"><Search size={16}/><input placeholder="Search customers..."/></div><button className="secondary-button"><Filter size={15}/>Filters</button></div><article className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Customer</th><th>Type</th><th>Total purchases</th><th>Orders</th><th>Status</th><th/></tr></thead><tbody>{people.map(p=><tr key={p[1]}><td><div className="customer"><span>{p[0]}</span><strong>{p[1]}</strong></div></td><td>{p[2]}</td><td><strong>{p[3]}</strong></td><td>{p[4]}</td><td><Status value={p[4]==='Inactive'?'Inactive':'Active'}/></td><td><button className="more-button"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div></article></>
}

function InvoicesPage(){
  const invoices=[['INV-8842','Northstar Retail','$2,840','Paid','18 May'],['INV-8841','Apex Supplies','$1,290','Partially paid','18 May'],['INV-8840','Brightstar Co.','$3,420','Paid','17 May'],['INV-8839','Crest & Co.','$860','Overdue','15 May']]
  return <><PageHeader title="Invoices" subtitle="Billing, taxes, payments, and refunds" action="Create invoice"/><article className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Amount</th><th>Status</th><th>Due date</th><th/></tr></thead><tbody>{invoices.map(i=><tr key={i[0]}><td><strong>{i[0]}</strong></td><td>{i[1]}</td><td><strong>{i[2]}</strong></td><td><Status value={i[3]}/></td><td>{i[4]}</td><td><button className="more-button"><Download size={16}/></button></td></tr>)}</tbody></table></div></article></>
}

function ReportsPage(){
  return <><PageHeader title="Analytics & reports" subtitle="Sales, purchases, inventory, and branch performance" action="Export report"/><div className="stats-grid"><article className="stat-card"><div className="stat-icon purple"><BarChart3 size={20}/></div><div className="stat-main"><span>Gross profit</span><strong>$52,099</strong><small className="positive"><ArrowUpRight size={13}/>18.4%</small></div></article><article className="stat-card"><div className="stat-icon teal"><Building2 size={20}/></div><div className="stat-main"><span>Top branch</span><strong>Headquarters</strong><small>$38,620 revenue</small></div></article><article className="stat-card"><div className="stat-icon blue"><Package size={20}/></div><div className="stat-main"><span>Best seller</span><strong>Monitors</strong><small>842 units sold</small></div></article><article className="stat-card"><div className="stat-icon orange"><AlertTriangle size={20}/></div><div className="stat-main"><span>Low stock</span><strong>18 items</strong><small className="negative">Needs attention</small></div></article></div><article className="panel chart-panel reports-chart"><div className="panel-header"><div><h2>Revenue report</h2><p>Branch-wise sales performance</p></div></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><CartesianGrid stroke="#eef0f4" vertical={false}/><XAxis dataKey="name" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fill="#6366f1" fillOpacity={.1}/></AreaChart></ResponsiveContainer></div></article></>
}

function NotificationsPage(){
  const notices=[['Low stock','Wireless Keyboard is below minimum stock','5 minutes ago',AlertTriangle],['Purchase approved','PO-1047 was approved by Finance','32 minutes ago',CheckCircle2],['Order processing','#ORD-7841 is ready for fulfillment','1 hour ago',ShoppingCart],['Payment received','INV-8840 was paid in full','2 hours ago',CircleDollarSign]]
  return <><PageHeader title="Notifications" subtitle="Low stock, approvals, orders, and payments" action="Mark all as read"/><article className="panel notification-list">{notices.map(([title,text,time,Icon])=><button className="notice" key={title}><div className="notice-icon"><Icon size={18}/></div><div><strong>{title}</strong><p>{text}</p></div><time>{time}</time></button>)}</article></>
}

function SettingsPage(){
  return <><PageHeader title="System administration" subtitle="Organization, security, integrations, and configuration" action="Save changes"/><div className="settings-grid"><article className="panel settings-card"><div className="settings-icon"><Building2 size={20}/></div><div><h3>Organization profile</h3><p>Company details, branches, and tax settings</p></div><ChevronDown size={16}/></article><article className="panel settings-card"><div className="settings-icon"><ShieldCheck size={20}/></div><div><h3>Security & permissions</h3><p>Roles, login history, and access policies</p></div><ChevronDown size={16}/></article><article className="panel settings-card"><div className="settings-icon"><UserRound size={20}/></div><div><h3>Employees</h3><p>Invite users and manage employee access</p></div><ChevronDown size={16}/></article><article className="panel settings-card"><div className="settings-icon"><RefreshCw size={20}/></div><div><h3>Backups & integrations</h3><p>Database backups and API integrations</p></div><ChevronDown size={16}/></article></div></>
}

function App() {
  const [active,setActive]=useState('Dashboard')
  const [mobileOpen,setMobileOpen]=useState(false)
  const SidebarItem=({item})=> <button className={`nav-item ${active===item.label?'active':''}`} onClick={()=>{setActive(item.label);setMobileOpen(false)}}><item.icon size={18} strokeWidth={1.9}/><span>{item.label}</span>{item.label==='Orders'&&<b className="nav-count">8</b>}</button>

  const pages={Dashboard:<Dashboard/>,Products:<><PageHeader title="Products" subtitle="Catalog, pricing, SKU, and minimum stock levels" action="Add product"/><DataTable/></>,Inventory:<InventoryPage/>,Orders:<><PageHeader title="Customer orders" subtitle="Sales order lifecycle and fulfillment" action="Create order"/><OrdersTable/></>,Purchase:<PurchasePage/>,Customers:<CustomersPage/>,Invoices:<InvoicesPage/>,Reports:<ReportsPage/>,Notifications:<NotificationsPage/>,Settings:<SettingsPage/>}

  return <div className="app-shell"><aside className={`sidebar ${mobileOpen?'open':''}`}><div className="brand"><div className="brand-mark"><Boxes size={21}/></div><span>BackOffice</span></div><nav><p className="nav-heading">WORKSPACE</p>{navItems.map(item=><SidebarItem key={item.label} item={item}/>)}<p className="nav-heading manage">MANAGEMENT</p>{secondaryItems.map(item=><SidebarItem key={item.label} item={item}/>)}<SidebarItem item={{label:'Notifications',icon:Bell}}/><SidebarItem item={{label:'Settings',icon:Settings}}/></nav><div className="profile-card"><div className="avatar">HD</div><div><strong>Harshini</strong><span>Administrator</span></div><ChevronDown size={15}/></div></aside>{mobileOpen&&<button className="overlay" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}<main className="main"><header className="topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div className="search"><Search size={17}/><input placeholder="Search products, orders, customers..."/></div><div className="top-actions"><button className="icon-button" onClick={()=>setActive('Notifications')}><Bell size={19}/><span className="notification-dot"/></button><button className="branch-button"><span className="branch-icon">HQ</span><span><small>Branch</small><strong>Headquarters</strong></span><ChevronDown size={14}/></button></div></header><section className="content">{pages[active]}</section></main></div>
}
export default App
