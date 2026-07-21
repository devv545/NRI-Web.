// Student Portal Page
export function renderStudentPortal() {
  return `
  <div class="student-portal-page">
    <div class="page-header"><h1 class="page-title">My Portal</h1><p class="page-description">Your personalized learning dashboard</p></div>
    <div class="dashboard-stats" style="margin-bottom:32px">
      <div class="dash-stat"><div class="dash-stat-icon" style="background:var(--primary-100);color:var(--primary)"><i data-lucide="play-circle" width="18" height="18"></i></div><h3>3</h3><p>Active Courses</p></div>
      <div class="dash-stat"><div class="dash-stat-icon" style="background:var(--success-light);color:var(--success)"><i data-lucide="bookmark" width="18" height="18"></i></div><h3>24</h3><p>Bookmarks</p></div>
      <div class="dash-stat"><div class="dash-stat-icon" style="background:var(--info-light);color:var(--info)"><i data-lucide="building-2" width="18" height="18"></i></div><h3>12</h3><p>Saved Colleges</p></div>
      <div class="dash-stat"><div class="dash-stat-icon" style="background:var(--warning-light);color:var(--warning)"><i data-lucide="award" width="18" height="18"></i></div><h3>5</h3><p>Certificates</p></div>
    </div>
    <section class="section">
      <div class="section-header"><h2>My Courses</h2><a href="#/courses" class="btn btn-secondary btn-sm">Browse Courses</a></div>
      <div class="grid grid-3">
        ${[{name:'JEE Complete Course 2025',progress:65,lessons:'78/120'},{name:'NEET Biology Masterclass',progress:32,lessons:'27/85'},{name:'DASA Application Guide',progress:100,lessons:'15/15'}].map(c=>`
          <div class="card"><h4 style="margin-bottom:8px;font-size:var(--text-sm)">${c.name}</h4><p style="font-size:var(--text-xs);color:var(--text-tertiary);margin-bottom:8px">${c.lessons} lessons</p><div class="progress progress-sm"><div class="progress-bar" style="width:${c.progress}%"></div></div><p style="font-size:var(--text-xs);color:var(--text-tertiary);margin-top:4px">${c.progress}% complete</p></div>
        `).join('')}
      </div>
    </section>
    <section class="section">
      <div class="section-header"><h2>Bookmarked Resources</h2></div>
      <div class="grid grid-2">
        ${['Newton\'s Laws — Physics Notes','Organic Chemistry Flashcards','JEE Main 2024 PYQ Paper','Thermodynamics Formula Sheet','DASA Eligibility Guide'].map(b=>`
          <div class="card card-flat" style="padding:14px 16px;display:flex;align-items:center;gap:12px">
            <i data-lucide="bookmark" width="16" height="16" style="color:var(--primary)"></i>
            <span style="font-size:var(--text-sm)">${b}</span>
            <span style="margin-left:auto;font-size:var(--text-xs);color:var(--text-tertiary)">Saved</span>
          </div>
        `).join('')}
      </div>
    </section>
    <section class="section">
      <div class="section-header"><h2>Certificates</h2></div>
      <div class="grid grid-3">
        ${[{name:'JEE Physics Foundation',date:'Dec 2024'},{name:'DASA Application Guide',date:'Jan 2025'}].map(c=>`
          <div class="card" style="text-align:center;padding:32px">
            <div style="width:64px;height:64px;border-radius:50%;background:var(--gradient-primary);display:flex;align-items:center;justify-content:center;margin:0 auto 12px"><i data-lucide="award" width="28" height="28" style="color:white"></i></div>
            <h4 style="font-size:var(--text-sm)">${c.name}</h4>
            <p style="font-size:var(--text-xs);color:var(--text-tertiary)">${c.date}</p>
            <button class="btn btn-secondary btn-sm" style="margin-top:12px">Download</button>
          </div>
        `).join('')}
      </div>
    </section>
  </div>`;
}
