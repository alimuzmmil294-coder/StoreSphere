import { Link, Outlet } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
const currentYear = new Date().getFullYear();
export default function Layout(){return <div className="app-shell"><header className="site-header"><nav className="nav"><Link className="brand" to="/"><ShoppingBag size={20}/>Shop<span>Sphere</span></Link><div className="nav-links"><Link to="/">Home</Link><Link to="/shop">Shop</Link><Link to="/account">Account</Link></div></nav></header><main className="main-content"><Outlet/></main><footer className="site-footer">© {currentYear} ShopSphere. All rights reserved.</footer></div>}
