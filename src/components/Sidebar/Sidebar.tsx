import React from 'react';
import styles from './Sidebar.module.css';
import { 
  LayoutDashboard, 
  Wallet, 
  Target, 
  Users, 
  Settings, 
  LogOut,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '#dashboard', active: true },
    { icon: <Target size={20} />, label: 'Campaigns', path: '#campaigns' },
    { icon: <Wallet size={20} />, label: 'Donations', path: '#donations' },
    { icon: <Users size={20} />, label: 'Community', path: '#community' },
    { icon: <Settings size={20} />, label: 'Settings', path: '#settings' },
  ];

  return (
    <aside className={`${styles.sidebar} glass`}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>
          <Sparkles size={24} color="#fff" />
        </div>
        <h1 className={styles.logoText}>CrowdFundr</h1>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item, index) => (
          <Link key={index} href={item.path} className={`${styles.navItem} ${item.active ? styles.active : ''}`}>
            <span className={styles.icon}>{item.icon}</span>
            <span className={styles.label}>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <button className={styles.logoutButton}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
