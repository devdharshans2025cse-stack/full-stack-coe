"use client";

import React, { useState } from 'react';
import styles from './page.module.css';
import Controls from '@/components/Controls/Controls';
import Charts from '@/components/Charts/Charts';
import Modal from '@/components/Modal/Modal';

const mockCampaigns = [
  { id: 1, title: 'Eco-Friendly Smart Planter', category: 'Technology', raised: 45000, goal: 50000, daysLeft: 12, author: 'GreenTech Inc.' },
  { id: 2, title: 'Indie Documentary Film', category: 'Art', raised: 12000, goal: 15000, daysLeft: 5, author: 'Sarah Jenkins' },
  { id: 3, title: 'Community Garden Project', category: 'Community', raised: 3400, goal: 5000, daysLeft: 22, author: 'Urban Farmers' },
  { id: 4, title: 'Next-Gen Board Game', category: 'Games', raised: 89000, goal: 20000, daysLeft: 2, author: 'Dice Foundry' },
];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.mainContainer}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>Welcome back, Alex. Here's what's happening today.</p>
        </div>
      </header>

      <Controls onOpenModal={() => setIsModalOpen(true)} />
      
      <Charts />

      <div className={styles.campaignsSection}>
        <h2 className={styles.sectionTitle}>Active Campaigns</h2>
        <div className={styles.campaignGrid}>
          {mockCampaigns.map((campaign) => {
            const percent = Math.min(Math.round((campaign.raised / campaign.goal) * 100), 100);
            return (
              <div key={campaign.id} className={`${styles.campaignCard} glass`}>
                <div className={styles.cardHeader}>
                  <span className={styles.categoryBadge}>{campaign.category}</span>
                  <span className={styles.daysLeft}>{campaign.daysLeft} days left</span>
                </div>
                <h3 className={styles.campaignTitle}>{campaign.title}</h3>
                <p className={styles.campaignAuthor}>by {campaign.author}</p>
                
                <div className={styles.progressSection}>
                  <div className={styles.statsRow}>
                    <span className={styles.raised}>${campaign.raised.toLocaleString()}</span>
                    <span className={styles.goal}>of ${campaign.goal.toLocaleString()}</span>
                  </div>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${percent}%` }}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Campaign">
        <form className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Campaign Title</label>
            <input type="text" className={styles.input} placeholder="e.g., Solar Powered Backpack" />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Goal Amount ($)</label>
            <input type="number" className={styles.input} placeholder="10000" />
          </div>
          <div className={styles.formActions}>
            <button type="button" className={styles.cancelButton} onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className={styles.submitButton}>Create</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
