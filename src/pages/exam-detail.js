// ============================================
// LMSDoors — Exam Detail / JEE & NEET Dashboard (Premium)
// ============================================

const examData = {
  jee: {
    name: 'JEE Preparation Hub',
    desc: 'Crack JEE Main & Advanced with India\'s most comprehensive learning platform for NRI students.',
    stats: [
      { val: '50,000+', label: 'Students' },
      { val: '1M+', label: 'Questions' },
      { val: '250+', label: 'Mock Tests' },
      { val: '150+', label: 'Colleges' },
    ],
    subjects: [
      { name: 'Physics', icon: '⚛️', chapters: 30, questions: '4,500+', progress: 75, color: '#5B4CFF', btnColor: 'var(--primary)' },
      { name: 'Chemistry', icon: '🧬', chapters: 28, questions: '3,800+', progress: 62, color: '#10B981', btnColor: '#10B981' },
      { name: 'Mathematics', icon: '📐', chapters: 35, questions: '5,200+', progress: 81, color: '#F59E0B', btnColor: '#F59E0B' },
    ],
    tabs: [
      { id: 'overview', icon: 'home', label: 'Overview' },
      { id: 'syllabus', icon: 'list', label: 'Syllabus' },
      { id: 'notes', icon: 'book-open', label: 'Notes' },
      { id: 'flashcards', icon: 'layers', label: 'Flashcards' },
      { id: 'pyqs', icon: 'clipboard-list', label: 'PYQs' },
      { id: 'mock-tests', icon: 'file-check', label: 'Mock Tests' },
      { id: 'predictor', icon: 'bar-chart-3', label: 'Rank Predictor' }
    ],
    quickAccess: [
      { icon: 'book-open', label: 'Notes', desc: 'Revision notes for every topic', route: '#/notes' },
      { icon: 'layers', label: 'Flashcards', desc: 'Smart flashcards like Quizlet', route: '#/flashcards' },
      { icon: 'clipboard-list', label: 'PYQs', desc: 'Topic-wise previous year papers', route: '#/question-bank' },
      { icon: 'file-check', label: 'Mock Tests', desc: 'Full & topic-wise mock tests', route: '#/mock-tests' },
      { icon: 'bar-chart-3', label: 'Rank Predictor', desc: 'Predict your JEE rank', route: '#/predictors' },
      { icon: 'file-text', label: 'Formula Sheets', desc: 'Important formulas at one place', route: '#/formula-sheets' },
    ],
    popularTopics: [
      { name: 'Kinematics', subj: 'Physics', q: '1200+' },
      { name: 'Chemical Bonding', subj: 'Chemistry', q: '980+' },
      { name: 'Quadratic Equations', subj: 'Mathematics', q: '1100+' },
      { name: 'Thermodynamics', subj: 'Physics', q: '850+' },
      { name: 'Organic Reactions', subj: 'Chemistry', q: '950+' },
    ],
  },
  neet: {
    name: 'NEET Preparation Hub',
    desc: 'Comprehensive NEET UG preparation with biology-focused content for medical aspirants.',
    stats: [
      { val: '30,000+', label: 'Students' },
      { val: '500K+', label: 'Questions' },
      { val: '100+', label: 'Mock Tests' },
      { val: '200+', label: 'Colleges' },
    ],
    subjects: [
      { name: 'Biology', icon: '🧬', chapters: 38, questions: '5,000+', progress: 68, color: '#10B981', btnColor: '#10B981' },
      { name: 'Physics', icon: '⚛️', chapters: 25, questions: '2,500+', progress: 55, color: '#5B4CFF', btnColor: 'var(--primary)' },
      { name: 'Chemistry', icon: '🔬', chapters: 28, questions: '3,000+', progress: 72, color: '#F59E0B', btnColor: '#F59E0B' },
    ],
    tabs: [
      { id: 'overview', icon: 'home', label: 'Overview' },
      { id: 'syllabus', icon: 'list', label: 'Syllabus' },
      { id: 'notes', icon: 'book-open', label: 'Notes' },
      { id: 'pyqs', icon: 'clipboard-list', label: 'PYQs' },
      { id: 'mock-tests', icon: 'file-check', label: 'Mock Tests' }
    ],
    quickAccess: [
      { icon: 'book-open', label: 'Notes', desc: 'Biology & PCM notes', route: '#/notes' },
      { icon: 'clipboard-list', label: 'PYQs', desc: 'Previous year papers', route: '#/question-bank' },
      { icon: 'file-check', label: 'Mock Tests', desc: 'NEET mock tests', route: '#/mock-tests' },
    ],
    popularTopics: [
      { name: 'Genetics', subj: 'Biology', q: '800+' },
      { name: 'Human Physiology', subj: 'Biology', q: '900+' },
      { name: 'Cell Biology', subj: 'Biology', q: '700+' },
    ],
  },
};

function getExam(id) {
  return examData[id] || examData.jee;
}

function examOverviewHTML(id, exam) {
  return `
    <!-- Explore by Subjects -->
    <div class="cw-card-header"><h3 class="cw-card-title">Explore ${id.toUpperCase()} by Subjects</h3></div>
    <div style="display:grid;grid-template-columns:repeat(${exam.subjects.length},1fr);gap:16px;margin-top:12px;margin-bottom:28px" class="grid-responsive-2">
      ${exam.subjects.map(s => `
      <div class="cw-card" style="position:relative;overflow:hidden;padding-bottom:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:24px">${s.icon}</span>
            <div>
              <strong style="font-size:16px">${s.name}</strong>
              <div style="font-size:11px;color:var(--text-tertiary)">${s.chapters} Chapters · ${s.questions} Questions</div>
            </div>
          </div>
          <div style="width:44px;height:44px;border-radius:50%;border:3px solid ${s.color};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:${s.color}">${s.progress}%</div>
        </div>
        <div style="height:4px;background:var(--gray-200);border-radius:4px;overflow:hidden;margin-bottom:12px">
          <div style="height:100%;width:${s.progress}%;background:${s.color};border-radius:4px"></div>
        </div>
        <a href="#/notes" style="display:block;text-align:center;padding:10px;background:${s.btnColor};color:white;border-radius:var(--radius-full);font-size:13px;font-weight:700;text-decoration:none">Explore ${s.name} →</a>
      </div>`).join('')}
    </div>

    <!-- Quick Access -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Quick Access</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-bottom:28px">
      ${exam.quickAccess.map(q => `
      <a href="${q.route}" class="cw-card" style="text-decoration:none;padding:16px;text-align:center;transition:all .15s">
        <div style="width:40px;height:40px;border-radius:12px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto 8px"><i data-lucide="${q.icon}" width="18" height="18"></i></div>
        <strong style="font-size:13px;display:block">${q.label}</strong>
        <span style="font-size:11px;color:var(--text-tertiary)">${q.desc}</span>
      </a>`).join('')}
    </div>

    <!-- Popular Topics -->
    <div class="cw-card-header"><h3 class="cw-card-title">Popular Topics</h3></div>
    <div style="display:flex;gap:12px;margin-top:12px;flex-wrap:wrap;margin-bottom:28px">
      ${exam.popularTopics.map(t => `
      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border:1px solid var(--border-light);border-radius:var(--radius-full);font-size:13px;background:white">
        <span style="width:8px;height:8px;border-radius:50%;background:var(--primary)"></span>
        <strong>${t.name}</strong>
        <span style="color:var(--text-tertiary);font-size:11px">${t.subj} · ${t.q} Questions</span>
      </div>`).join('')}
    </div>`;
}

function examSyllabusHTML(id, exam) {
  return `<div class="cw-card">
    <h3 class="cw-card-title">Official Syllabus & Topic Weights</h3>
    <p class="cw-subtitle">A detailed breakdown of chapter weightages derived from past papers.</p>
    <div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">
      ${exam.subjects.map(s=>`
      <div style="padding:16px;border:1px solid var(--border-light);border-radius:14px">
        <strong style="font-size:15px;display:block;margin-bottom:8px">${s.name} Syllabus</strong>
        <div style="display:grid;grid-template-columns:1fr 120px;font-size:13px;color:var(--text-secondary);gap:8px">
          <div>Mechanics, Electromagnetism, Modern Physics (High Weightage)</div>
          <strong style="color:var(--primary)">${s.chapters} Chapters</strong>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
}

function examNotesHTML(id, exam) {
  return `<div class="cw-card">
    <h3 class="cw-card-title">Revision Note Sheets</h3>
    <p class="cw-subtitle">Quick access notes and formulas built for NRI students.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px" class="grid-responsive-2">
      ${exam.subjects.map(s=>`
      <div style="padding:14px;border:1px solid var(--border-light);border-radius:12px;display:flex;justify-content:space-between;align-items:center">
        <div><strong>${s.name} Revision Sheets</strong><small style="display:block;color:var(--text-tertiary)">35+ detailed concept sheets</small></div>
        <button class="cw-btn-outline" onclick="window.location.hash='#/notes'">View Notes</button>
      </div>`).join('')}
    </div>
  </div>`;
}

function examFlashcardsHTML(id, exam) {
  return `<div class="cw-card">
    <h3 class="cw-card-title">Flashcard Decks</h3>
    <p class="cw-subtitle">Active recall decks to memorize constants, formulas, and diagrams.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px" class="grid-responsive-2">
      ${exam.subjects.map(s=>`
      <div style="padding:14px;border:1px solid var(--border-light);border-radius:12px;display:flex;justify-content:space-between;align-items:center">
        <div><strong>${s.name} Vocabulary & Cards</strong><small style="display:block;color:var(--text-tertiary)">150+ cards active</small></div>
        <button class="cw-btn-outline" onclick="window.location.hash='#/flashcards'">Open Deck</button>
      </div>`).join('')}
    </div>
  </div>`;
}

function examPyqsHTML(id, exam) {
  return `<div class="cw-card">
    <h3 class="cw-card-title">Previous Year Question Papers</h3>
    <p class="cw-subtitle">Download and practice solved papers from 2018 to 2026.</p>
    <table class="cw-table" style="margin-top:16px"><thead><tr><th>Year</th><th>Paper Type</th><th>Download Code</th></tr></thead>
      <tbody>
        <tr><td>2026</td><td>JEE Main Jan Attempt</td><td><a href="#/question-bank" style="color:var(--primary);font-weight:600">Solve Online →</a></td></tr>
        <tr><td>2025</td><td>JEE Main April Attempt</td><td><a href="#/question-bank" style="color:var(--primary);font-weight:600">Solve Online →</a></td></tr>
      </tbody></table>
  </div>`;
}

function examMockTestsHTML(id, exam) {
  return `<div class="cw-card">
    <h3 class="cw-card-title">JEE / NEET Mock Test Schedule</h3>
    <p class="cw-subtitle">Register and take diagnostic tests matching exam environments.</p>
    <table class="cw-table" style="margin-top:16px"><thead><tr><th>Mock Test Code</th><th>Date & Duration</th><th>Action</th></tr></thead>
      <tbody>
        <tr><td>Full Test #15</td><td>Sunday, 3 Hours</td><td><button class="cw-btn-primary" onclick="window.location.hash='#/mock-tests'">Start Test</button></td></tr>
        <tr><td>Physics Chapter-wise</td><td>Daily, 45 Min</td><td><button class="cw-btn-outline" onclick="window.location.hash='#/mock-tests'">Start Test</button></td></tr>
      </tbody></table>
  </div>`;
}

function examPredictorHTML(id, exam) {
  return `<div class="cw-card" style="text-align:center;padding:32px">
    <h3>Check Your Admissions Probability</h3>
    <p style="color:var(--text-secondary);font-size:13px;margin:8px 0 16px">Find matching colleges according to previous cutoff AIR rankings.</p>
    <button class="cw-btn-primary" onclick="window.location.hash='#/predictors/college'">Launch College Predictor</button>
  </div>`;
}

function getExamTabContent(id, exam, sub) {
  switch (sub) {
    case 'overview': return examOverviewHTML(id, exam);
    case 'syllabus': return examSyllabusHTML(id, exam);
    case 'notes': return examNotesHTML(id, exam);
    case 'flashcards': return examFlashcardsHTML(id, exam);
    case 'pyqs': return examPyqsHTML(id, exam);
    case 'mock-tests': return examMockTestsHTML(id, exam);
    case 'predictor': return examPredictorHTML(id, exam);
    default: return examOverviewHTML(id, exam);
  }
}

export function renderExamDetail(param, sub) {
  const id = param || 'jee';
  const exam = getExam(id);
  const activeSub = sub || 'overview';

  return `<div class="ciwg-page" style="max-width:1100px;margin:0 auto;padding:20px">
    <!-- Breadcrumbs -->
    <div class="cw-breadcrumb"><a href="#/">Home</a> <span>›</span> <a href="#/exams">Exams Hub</a> <span>›</span> <span id="examBreadcrumbTab">${exam.name}</span></div>

    <!-- Hero -->
    <div class="ciwg-hero" style="display:flex;align-items:center;gap:40px">
      <div class="ciwg-hero-content" style="flex:1">
        <h1 style="font-size:28px">${exam.name}</h1>
        <p style="font-size:14px;max-width:500px">${exam.desc}</p>
        <div class="ciwg-hero-stats" style="margin-top:20px">
          ${exam.stats.map(s => `<div class="ciwg-stat-pill"><i data-lucide="users" width="14" height="14"></i><div><strong>${s.val}</strong><span>${s.label}</span></div></div>`).join('')}
        </div>
      </div>
    </div>

    <!-- Dynamic Tabs -->
    <div class="ciwg-tabs" id="examDetailTabs" style="margin:24px 0 28px">
      ${exam.tabs.map(t => `
      <div class="ciwg-tab${activeSub===t.id?' active':''}" data-exam-tab="${t.id}">
        <i data-lucide="${t.icon}" width="15" height="15"></i> ${t.label}
      </div>`).join('')}
    </div>

    <!-- Content Layout Grid -->
    <div style="display:grid;grid-template-columns:1fr 320px;gap:24px" class="grid-responsive-2">
      <div id="examDetailContent">
        ${getExamTabContent(id, exam, activeSub)}
      </div>

      <!-- Right Sidebar -->
      <div style="display:flex;flex-direction:column;gap:20px">
        <!-- Study Streak -->
        <div class="cw-card">
          <h3 class="cw-card-title" style="margin-bottom:8px">🔥 Study Streak</h3>
          <div style="font-size:36px;font-weight:800;color:var(--text-primary)">45 <span style="font-size:16px;font-weight:600">Days</span></div>
          <p style="font-size:12px;color:var(--text-tertiary);margin:4px 0 12px">Keep it up! You're doing great.</p>
          <div style="display:flex;gap:6px;justify-content:space-between;margin-bottom:12px">
            ${['M','T','W','T','F','S','S'].map((d,i) => `
            <div style="text-align:center">
              <span style="font-size:11px;color:var(--text-tertiary)">${d}</span>
              <div style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-top:4px;${i<6?'background:var(--primary);color:white':'background:var(--gray-200);color:var(--text-tertiary)'};font-size:10px">${i<6?'✓':'−'}</div>
            </div>`).join('')}
          </div>
        </div>

        <!-- Overall Progress -->
        <div class="cw-card">
          <div class="cw-card-header"><h3 class="cw-card-title">Overall Progress</h3></div>
          <div style="display:flex;align-items:center;gap:20px;margin:12px 0">
            <div style="width:80px;height:80px;border-radius:50%;border:5px solid var(--primary);display:flex;align-items:center;justify-content:center;flex-direction:column;flex-shrink:0">
              <strong style="font-size:20px;color:var(--primary)">72%</strong>
              <span style="font-size:9px;color:var(--text-tertiary)">Mastery</span>
            </div>
            <div style="flex:1;display:flex;flex-direction:column;gap:6px">
              ${[{s:'Physics',p:75,c:'var(--primary)'},{s:'Chemistry',p:62,c:'#10B981'},{s:'Mathematics',p:81,c:'#F59E0B'}].map(s=>`
              <div style="display:flex;align-items:center;gap:6px;font-size:12px">
                <span style="width:8px;height:8px;border-radius:50%;background:${s.c}"></span>
                <span style="flex:1">${s.s}</span>
                <strong>${s.p}%</strong>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

export function initExamDetail(param, sub) {
  const id = param || 'jee';
  const activeSub = sub || 'overview';

  // Sync tab active states in UI
  const activeTabEl = document.querySelector(`#examDetailTabs [data-exam-tab="${activeSub}"]`);
  if (activeTabEl) {
    document.querySelectorAll('#examDetailTabs .ciwg-tab').forEach(t => t.classList.remove('active'));
    activeTabEl.classList.add('active');
  }

  // Bind tab click routing handlers
  document.querySelectorAll('#examDetailTabs .ciwg-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const targetSub = tab.getAttribute('data-exam-tab');
      window.location.hash = `#/exams/${id}/${targetSub}`;
    });
  });

  if (window.lucide) window.lucide.createIcons();
}
