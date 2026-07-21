// Colleges Directory Page
const collegesData = [
  { id:'nit-trichy', name:'NIT Tiruchirappalli', loc:'Tamil Nadu', rank:9, fees:'₹1.5L/yr', placement:'95%', type:'NIT', emoji:'🏛️' },
  { id:'nit-surathkal', name:'NIT Karnataka (Surathkal)', loc:'Karnataka', rank:12, fees:'₹1.4L/yr', placement:'93%', type:'NIT', emoji:'🏛️' },
  { id:'nit-warangal', name:'NIT Warangal', loc:'Telangana', rank:15, fees:'₹1.3L/yr', placement:'92%', type:'NIT', emoji:'🏛️' },
  { id:'bits-pilani', name:'BITS Pilani', loc:'Rajasthan', rank:25, fees:'₹4.5L/yr', placement:'96%', type:'Private', emoji:'🎓' },
  { id:'dtu', name:'Delhi Technological University', loc:'Delhi', rank:35, fees:'₹1.8L/yr', placement:'91%', type:'State', emoji:'🏫' },
  { id:'nsut', name:'Netaji Subhas University of Technology', loc:'Delhi', rank:42, fees:'₹1.6L/yr', placement:'89%', type:'State', emoji:'🏫' },
  { id:'iiit-hyd', name:'IIIT Hyderabad', loc:'Telangana', rank:20, fees:'₹2.5L/yr', placement:'97%', type:'IIIT', emoji:'💻' },
  { id:'iiit-delhi', name:'IIIT Delhi', loc:'Delhi', rank:28, fees:'₹3.2L/yr', placement:'95%', type:'IIIT', emoji:'💻' },
  { id:'nit-rourkela', name:'NIT Rourkela', loc:'Odisha', rank:18, fees:'₹1.2L/yr', placement:'88%', type:'NIT', emoji:'🏛️' },
  { id:'nit-nagpur', name:'VNIT Nagpur', loc:'Maharashtra', rank:30, fees:'₹1.4L/yr', placement:'86%', type:'NIT', emoji:'🏛️' },
  { id:'pec', name:'PEC Chandigarh', loc:'Chandigarh', rank:48, fees:'₹1.1L/yr', placement:'85%', type:'State', emoji:'🏫' },
  { id:'iiit-allahabad', name:'IIIT Allahabad', loc:'Uttar Pradesh', rank:55, fees:'₹2.0L/yr', placement:'88%', type:'IIIT', emoji:'💻' },
];

export function renderColleges() {
  return `
  <div class="colleges-page">
    <div class="page-header"><h1 class="page-title">Top Engineering Colleges in India</h1><p class="page-description">Explore 150+ colleges with rankings, fees, placements, and cutoff data</p></div>
    <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap;align-items:center">
      <span class="chip active" data-filter="All">All</span>
      <span class="chip" data-filter="NIT">NITs</span>
      <span class="chip" data-filter="IIIT">IIITs</span>
      <span class="chip" data-filter="State">State Govt</span>
      <span class="chip" data-filter="Private">Private</span>
      <div style="margin-left:auto"><select class="input select" style="width:auto"><option>Sort: Ranking</option><option>Fees (Low-High)</option><option>Placement %</option></select></div>
    </div>
    <div class="grid grid-3" id="collegeGrid">
      ${collegesData.map((c, i) => `
        <a href="#/colleges/${c.id}" class="college-card animate-fadeInUp stagger-${(i%12)+1}" data-type="${c.type}">
          <div class="college-card-img" style="background:var(--gradient-card)"><span style="font-size:48px">${c.emoji}</span></div>
          <div class="college-card-body">
            <h4>${c.name}</h4>
            <div class="college-card-location"><i data-lucide="map-pin" width="12" height="12"></i> ${c.loc}</div>
            <div class="college-card-stats">
              <div class="college-stat"><div class="label">NIRF</div><div class="value">#${c.rank}</div></div>
              <div class="college-stat"><div class="label">Fees</div><div class="value">${c.fees}</div></div>
              <div class="college-stat"><div class="label">Placement</div><div class="value">${c.placement}</div></div>
            </div>
          </div>
        </a>
      `).join('')}
    </div>
  </div>`;
}

export function initColleges() {
  document.querySelectorAll('.colleges-page .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.colleges-page .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.getAttribute('data-filter');
      document.querySelectorAll('.college-card').forEach(card => {
        card.style.display = (filter === 'All' || card.getAttribute('data-type') === filter) ? '' : 'none';
      });
    });
  });
}
