// Admin Dashboard Page
export function renderAdmin() {
  return `
  <div class="admin-page">
    <div class="page-header"><h1 class="page-title">Admin Dashboard</h1><p class="page-description">Platform overview and management</p></div>
    <div class="admin-stat-row" style="margin-bottom:32px">
      <div class="admin-stat animate-fadeInUp stagger-1">
        <div class="stat-icon" style="background:var(--primary-100);color:var(--primary)"><i data-lucide="users" width="20" height="20"></i></div>
        <div class="stat-value">52,847</div><div class="stat-label">Total Users</div>
        <div class="stat-change up">↑ 12% this month</div>
      </div>
      <div class="admin-stat animate-fadeInUp stagger-2">
        <div class="stat-icon" style="background:var(--success-light);color:var(--success)"><i data-lucide="indian-rupee" width="20" height="20"></i></div>
        <div class="stat-value">₹24.5L</div><div class="stat-label">Revenue (MTD)</div>
        <div class="stat-change up">↑ 18% vs last month</div>
      </div>
      <div class="admin-stat animate-fadeInUp stagger-3">
        <div class="stat-icon" style="background:var(--info-light);color:var(--info)"><i data-lucide="play-circle" width="20" height="20"></i></div>
        <div class="stat-value">156</div><div class="stat-label">Active Courses</div>
        <div class="stat-change up">↑ 8 new</div>
      </div>
      <div class="admin-stat animate-fadeInUp stagger-4">
        <div class="stat-icon" style="background:var(--warning-light);color:var(--warning)"><i data-lucide="file-check" width="20" height="20"></i></div>
        <div class="stat-value">2,340</div><div class="stat-label">Mock Tests Taken</div>
        <div class="stat-change up">↑ 340 today</div>
      </div>
    </div>
    <div class="grid grid-2" style="margin-bottom:32px">
      <div class="chart-container">
        <div class="chart-header"><h4>Revenue (Last 7 Days)</h4></div>
        <div class="chart-area"><div class="chart-bars" id="adminChart">
          ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i) => {
            const heights = [60,75,55,85,45,90,70];
            return `<div class="chart-bar-wrap"><div class="chart-bar" style="height:${heights[i]}%;background:var(--gradient-primary)"></div><span class="chart-bar-label">${d}</span></div>`;
          }).join('')}
        </div></div>
      </div>
      <div class="card">
        <h4 style="margin-bottom:16px">Quick Actions</h4>
        <div class="grid grid-2" style="gap:8px">
          ${[{icon:'users',label:'Manage Users'},{icon:'play-circle',label:'Manage Courses'},{icon:'shopping-bag',label:'View Orders'},{icon:'tag',label:'Coupons'},{icon:'file-text',label:'Manage Notes'},{icon:'pen-tool',label:'Manage Blog'}].map(a=>`
            <button class="btn btn-outline btn-sm" style="justify-content:flex-start"><i data-lucide="${a.icon}" width="14" height="14"></i>${a.label}</button>
          `).join('')}
        </div>
      </div>
    </div>
    <section class="section">
      <div class="section-header"><h3>Recent Users</h3></div>
      <div class="data-table">
        <table><thead><tr><th>Name</th><th>Email</th><th>Plan</th><th>Joined</th><th>Status</th></tr></thead><tbody>
          <tr><td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px">RS</div>Rahul Sharma</div></td><td>rahul@email.com</td><td><span class="badge badge-primary">Premium</span></td><td>Jan 15, 2025</td><td><span class="badge badge-success badge-dot">Active</span></td></tr>
          <tr><td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px;background:var(--gradient-cool)">PK</div>Priya Kumar</div></td><td>priya@email.com</td><td><span class="badge badge-info">Pro</span></td><td>Jan 14, 2025</td><td><span class="badge badge-success badge-dot">Active</span></td></tr>
          <tr><td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px;background:var(--gradient-warm)">AM</div>Arun Mehta</div></td><td>arun@email.com</td><td><span class="badge badge-neutral">Free</span></td><td>Jan 13, 2025</td><td><span class="badge badge-success badge-dot">Active</span></td></tr>
          <tr><td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px;background:var(--gradient-success)">SA</div>Sara Ahmed</div></td><td>sara@email.com</td><td><span class="badge badge-primary">Premium</span></td><td>Jan 12, 2025</td><td><span class="badge badge-warning badge-dot">Inactive</span></td></tr>
          <tr><td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px;background:linear-gradient(135deg,#EC4899,#8B5CF6)">VR</div>Vikram Reddy</div></td><td>vikram@email.com</td><td><span class="badge badge-warning">Elite</span></td><td>Jan 11, 2025</td><td><span class="badge badge-success badge-dot">Active</span></td></tr>
        </tbody></table>
      </div>
    </section>
  </div>`;
}
export function initAdmin() {}
