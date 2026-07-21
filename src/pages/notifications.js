// ============================================
// LMSDoors — Notification Center (#/notifications)
// ============================================
import { getState } from '../gamification.js';

let filterNotif = 'All';

export function renderNotifications() {
  const state = getState();
  const alerts = [
    { cat: 'AI', text: 'AI Success Probability updated to 87% (+4% since yesterday)', date: '2h ago', icon: 'sparkles', color: 'var(--primary)' },
    { cat: 'Classes', text: 'Live Class: Rotational Dynamics with Prof. Verma starts at 16:00', date: '3h ago', icon: 'video', color: 'var(--success)' },
    { cat: 'Planner', text: 'Daily task pending: Review Wave Optics notes before test', date: '6h ago', icon: 'calendar', color: 'var(--warning)' },
    { cat: 'System', text: 'Premium Plan subscription renewed successfully', date: '1 day ago', icon: 'check-circle', color: 'var(--info)' },
    { cat: 'AI', text: 'AI detected Magnetism formulas as your primary weakness', date: '2 days ago', icon: 'alert-triangle', color: 'var(--error)' }
  ];

  const categories = ['All', 'AI', 'Classes', 'Planner', 'System'];

  const alertsHtml = alerts.map(a => `
    <div class="cw-card notif-item-card" data-cat="${a.cat}" style="margin-bottom:12px;padding:16px;display:flex;align-items:center;gap:14px;transition:transform 0.2s">
      <div style="width:36px;height:36px;border-radius:50%;background:rgba(91,76,255,0.05);color:${a.color};display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <i data-lucide="${a.icon}" width="16" height="16"></i>
      </div>
      <div style="flex:1">
        <p style="font-size:13px;font-weight:500;margin-bottom:2px">${a.text}</p>
        <span style="font-size:10px;color:var(--text-tertiary)">${a.date} · ${a.cat} Notification</span>
      </div>
    </div>
  `).join('');

  return `<div style="max-width:800px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🔔 Notification Center</h2>
      <p style="color:var(--text-secondary);font-size:14px">Manage your study schedule alerts, AI recommendations, live classes, and milestones.</p>
    </div>

    <!-- Filters -->
    <div class="gm-filter-tabs" id="notifFilters" style="margin-bottom:20px;display:flex;gap:8px">
      ${categories.map(c => `<button class="btn btn-outline btn-sm ${filterNotif === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
    </div>

    <!-- Alerts Container -->
    <div id="alertsListContainer">${alertsHtml}</div>
  </div>`;
}

export function initNotifications() {
  document.querySelectorAll('#notifFilters button').forEach(btn => {
    btn.addEventListener('click', () => {
      filterNotif = btn.getAttribute('data-cat');
      document.querySelectorAll('#notifFilters button').forEach(b => b.classList.toggle('active', b === btn));
      
      document.querySelectorAll('.notif-item-card').forEach(card => {
        const cat = card.getAttribute('data-cat');
        card.style.display = (filterNotif === 'All' || cat === filterNotif) ? 'flex' : 'none';
      });
    });
  });

  if (window.lucide) window.lucide.createIcons();
}
