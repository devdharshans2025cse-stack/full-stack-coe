"use client";

import React from 'react';
import styles from './Charts.module.css';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const fundingData = [
  { name: 'Jan', total: 12000 },
  { name: 'Feb', total: 19000 },
  { name: 'Mar', total: 15000 },
  { name: 'Apr', total: 28000 },
  { name: 'May', total: 22000 },
  { name: 'Jun', total: 35000 },
  { name: 'Jul', total: 31000 },
];

const categoryData = [
  { name: 'Tech', value: 85 },
  { name: 'Art', value: 45 },
  { name: 'Film', value: 30 },
  { name: 'Games', value: 65 },
];

export default function Charts() {
  return (
    <div className={styles.chartsGrid}>
      <div className={`${styles.chartCard} glass`}>
        <h3 className={styles.chartTitle}>Funding Overview</h3>
        <div className={styles.chartWrapper}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fundingData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--accent-color)' }}
              />
              <Area type="monotone" dataKey="total" stroke="var(--accent-color)" fillOpacity={1} fill="url(#colorTotal)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`${styles.chartCard} glass`}>
        <h3 className={styles.chartTitle}>Top Categories</h3>
        <div className={styles.chartWrapper}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{ fill: 'var(--surface-hover)' }}
                contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              />
              <Bar dataKey="value" fill="var(--accent-color)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
