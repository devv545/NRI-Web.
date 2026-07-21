// College Detail Page
export function renderCollegeDetail(id) {
  return `
  <div class="college-detail-page">
    <div style="display:flex;align-items:center;gap:20px;margin-bottom:32px">
      <div style="width:80px;height:80px;border-radius:20px;background:var(--gradient-card);display:flex;align-items:center;justify-content:center;font-size:40px">🏛️</div>
      <div>
        <h1 class="page-title" style="margin-bottom:4px">NIT Tiruchirappalli</h1>
        <p style="color:var(--text-tertiary);display:flex;align-items:center;gap:4px"><i data-lucide="map-pin" width="14" height="14"></i> Tiruchirappalli, Tamil Nadu</p>
        <div style="display:flex;gap:8px;margin-top:8px">
          <span class="badge badge-primary">NIRF #9</span><span class="badge badge-success">NAAC A++</span><span class="badge badge-info">NIT</span>
        </div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:32px">
      <div class="dash-stat"><p>Founded</p><h3 style="font-size:var(--text-xl)">1964</h3></div>
      <div class="dash-stat"><p>NIRF Rank</p><h3 style="font-size:var(--text-xl);color:var(--primary)">#9</h3></div>
      <div class="dash-stat"><p>Avg Package</p><h3 style="font-size:var(--text-xl);color:var(--success)">₹12 LPA</h3></div>
      <div class="dash-stat"><p>Placement</p><h3 style="font-size:var(--text-xl)">95%</h3></div>
    </div>
    <div class="admission-tabs" id="collegeTabs">
      <div class="admission-tab active" data-tab="col-overview">Overview</div>
      <div class="admission-tab" data-tab="col-courses">Courses</div>
      <div class="admission-tab" data-tab="col-dasa">DASA Fees</div>
      <div class="admission-tab" data-tab="col-cutoffs">Cutoffs</div>
      <div class="admission-tab" data-tab="col-placements">Placements</div>
      <div class="admission-tab" data-tab="col-reviews">Reviews</div>
    </div>
    <div id="collegeContent">
      <div class="col-tab" data-content="col-overview">
        <h2 style="margin:24px 0 16px">About NIT Tiruchirappalli</h2>
        <p>National Institute of Technology, Tiruchirappalli (NIT Trichy) is one of the premier technical institutions in India. Established in 1964, it is consistently ranked among the top 10 engineering colleges in the country. The institute offers B.Tech, M.Tech, and Ph.D. programs across multiple disciplines.</p>
        <div class="grid grid-3" style="gap:16px;margin-top:24px">
          <div class="card card-flat" style="text-align:center"><h3 style="color:var(--primary)">6,000+</h3><p style="font-size:var(--text-xs)">Students</p></div>
          <div class="card card-flat" style="text-align:center"><h3 style="color:var(--success)">300+</h3><p style="font-size:var(--text-xs)">Faculty</p></div>
          <div class="card card-flat" style="text-align:center"><h3 style="color:var(--warning)">700</h3><p style="font-size:var(--text-xs)">Acres Campus</p></div>
        </div>
      </div>
      <div class="col-tab" data-content="col-courses" style="display:none">
        <h2 style="margin:24px 0 16px">B.Tech Programs</h2>
        <div class="data-table"><table><thead><tr><th>Branch</th><th>Seats</th><th>Duration</th></tr></thead><tbody>
          <tr><td>Computer Science & Engineering</td><td>120</td><td>4 years</td></tr>
          <tr><td>Electronics & Communication</td><td>90</td><td>4 years</td></tr>
          <tr><td>Electrical & Electronics</td><td>90</td><td>4 years</td></tr>
          <tr><td>Mechanical Engineering</td><td>120</td><td>4 years</td></tr>
          <tr><td>Civil Engineering</td><td>60</td><td>4 years</td></tr>
          <tr><td>Chemical Engineering</td><td>60</td><td>4 years</td></tr>
          <tr><td>Metallurgical Engineering</td><td>45</td><td>4 years</td></tr>
          <tr><td>Production Engineering</td><td>45</td><td>4 years</td></tr>
        </tbody></table></div>
      </div>
      <div class="col-tab" data-content="col-dasa" style="display:none">
        <h2 style="margin:24px 0 16px">DASA Fee Structure</h2>
        <div class="data-table"><table><thead><tr><th>Component</th><th>DASA (USD/yr)</th><th>CIWG (INR/yr)</th></tr></thead><tbody>
          <tr><td>Tuition Fee</td><td>$5,500</td><td>₹1,25,000</td></tr>
          <tr><td>Hostel Fee</td><td>$600</td><td>₹15,000</td></tr>
          <tr><td>Mess Charges</td><td>$800</td><td>₹30,000</td></tr>
          <tr style="font-weight:700"><td>Total per Year</td><td>$6,900</td><td>₹1,70,000</td></tr>
        </tbody></table></div>
      </div>
      <div class="col-tab" data-content="col-cutoffs" style="display:none">
        <h2 style="margin:24px 0 16px">JEE Main Cutoff Ranks (2024)</h2>
        <div class="data-table"><table><thead><tr><th>Branch</th><th>Opening</th><th>Closing</th><th>Category</th></tr></thead><tbody>
          <tr><td>CSE</td><td>2,850</td><td>5,200</td><td>General</td></tr>
          <tr><td>ECE</td><td>5,400</td><td>8,900</td><td>General</td></tr>
          <tr><td>EEE</td><td>7,200</td><td>12,000</td><td>General</td></tr>
          <tr><td>Mechanical</td><td>10,500</td><td>18,000</td><td>General</td></tr>
        </tbody></table></div>
      </div>
      <div class="col-tab" data-content="col-placements" style="display:none">
        <h2 style="margin:24px 0 16px">Placement Statistics 2024</h2>
        <div class="grid grid-3" style="gap:16px;margin-bottom:24px">
          <div class="card" style="text-align:center;background:var(--gradient-card)"><h3 style="color:var(--primary)">₹12 LPA</h3><p style="font-size:var(--text-xs)">Average Package</p></div>
          <div class="card" style="text-align:center;background:var(--gradient-card)"><h3 style="color:var(--success)">₹45 LPA</h3><p style="font-size:var(--text-xs)">Highest Package</p></div>
          <div class="card" style="text-align:center;background:var(--gradient-card)"><h3 style="color:var(--warning)">95%</h3><p style="font-size:var(--text-xs)">Placement Rate</p></div>
        </div>
        <h4 style="margin-bottom:12px">Top Recruiters</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${['Google','Microsoft','Amazon','Goldman Sachs','Qualcomm','Samsung','TCS','Infosys'].map(r=>`<span class="badge badge-neutral">${r}</span>`).join('')}</div>
      </div>
      <div class="col-tab" data-content="col-reviews" style="display:none">
        <h2 style="margin:24px 0 16px">Student Reviews</h2>
        ${[{name:'Ankit R.',year:'CSE 2024',stars:5,text:'Amazing campus and faculty. The placement cell is very active. Got placed in Google with a great package.'},{name:'Priya M.',year:'ECE 2023',stars:4,text:'Good college overall. Academics are rigorous. Hostel could be better but the learning environment is top-notch.'},{name:'Rohit K.',year:'ME 2024',stars:4,text:'Great exposure to research and industry. Lots of clubs and technical festivals. Would recommend for engineering.'}].map(r=>`
          <div class="card" style="margin-bottom:12px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
              <div class="user-avatar" style="width:40px;height:40px">${r.name[0]}${r.name.split(' ')[1][0]}</div>
              <div><strong>${r.name}</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">${r.year}</p></div>
              <div style="margin-left:auto;color:var(--warning)">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
            </div>
            <p style="font-size:var(--text-sm)">${r.text}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </div>`;
}
export function initCollegeDetail() {
  document.querySelectorAll('#collegeTabs .admission-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#collegeTabs .admission-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.col-tab').forEach(c => c.style.display = 'none');
      const t = document.querySelector(`[data-content="${tab.getAttribute('data-tab')}"]`);
      if(t) t.style.display = 'block';
    });
  });
}
