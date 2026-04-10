import React from 'react';
import styles from './Controls.module.css';
import { Filter, ArrowUpDown, Plus } from 'lucide-react';

interface ControlsProps {
  onOpenModal: () => void;
}

export default function Controls({ onOpenModal }: ControlsProps) {
  return (
    <div className={styles.controlsContainer}>
      <div className={styles.leftGroup}>
        <div className={styles.filterGroup}>
          <Filter size={16} className={styles.icon} />
          <select className={styles.select}>
            <option value="all">All Categories</option>
            <option value="tech">Technology</option>
            <option value="art">Art & Creative</option>
            <option value="community">Community</option>
          </select>
        </div>
        
        <div className={styles.filterGroup}>
          <ArrowUpDown size={16} className={styles.icon} />
          <select className={styles.select}>
            <option value="newest">Newest First</option>
            <option value="ending">Ending Soon</option>
            <option value="funded">Most Funded</option>
          </select>
        </div>
      </div>
      
      <button className={styles.primaryButton} onClick={onOpenModal}>
        <Plus size={18} />
        New Campaign
      </button>
    </div>
  );
}
