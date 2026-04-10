import React from 'react';
import styles from './Header.module.css';
import { Search, Bell, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className={`${styles.header} glass`}>
      <div className={styles.left}>
        <button className={styles.menuButton} onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search campaigns, users, or reports..." 
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.notification}>
          <button className={styles.iconButton}>
            <Bell size={20} />
            <span className={styles.badge}>3</span>
          </button>
        </div>
        
        <div className={styles.profile}>
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
            alt="User profile" 
            className={styles.avatar} 
          />
          <div className={styles.userInfo}>
            <span className={styles.userName}>Alex Morgan</span>
            <span className={styles.userRole}>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
