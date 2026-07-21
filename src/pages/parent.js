// ============================================
// LMSDoors — Parent Dashboard (Read-Only)
// ============================================
import { getState } from '../gamification.js';

export function renderParent() {
  const state = getState();
  const childName = state.profile?.name || "Rahul Mehta";
  const targetCollege = state.onboarding?.targetCollege || "IIT Bombay";
  const exam = state.onboarding?.exam?.toUpperCase() || "JEE";
  const weakSubject = state.onboarding?.weakSubjects?.[0] || "Physics";

  return `
    <div style="max-width:1200px;margin:0 auto;padding:12px">
      <!-- Welcome Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;background:linear-gradient(135deg, var(--primary-50), var(--bg-secondary));padding:20px;border-radius:var(--radius-lg);border:1px solid var(--border-light)">
        <div>
          <h2 style="font-size:24px;font-weight:800">👪 Parent Portal: Monitoring ${childName}</h2>
          <p style="font-size:13px;color:var(--text-secondary);margin-top:4px">
            Real-time insights, performance trends, and college admission chances for ${exam} preparation.
          </p>
        </div>
        <div style="text-align:right">
          <span style="font-size:11px;background:var(--success-light);color:var(--success-dark);padding:4px 12px;border-radius:var(--radius-full);font-weight:700">Account Active</span>
          <div style="font-size:11px;color:var(--text-tertiary);margin-top:6px">Last sync: Just now</div>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px">
        <div class="cw-card" style="padding:16px;position:relative;overflow:hidden">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">Child Study Time</div>
          <strong style="font-size:24px;font-weight:800">47.5 Hours</strong>
          <span style="font-size:11px;color:var(--success);display:block;margin-top:4px">🎯 102% of weekly target met</span>
        </div>
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">Average Mock Score</div>
          <strong style="font-size:24px;font-weight:800">234 / 300</strong>
          <span style="font-size:11px;color:var(--primary);display:block;margin-top:4px">📈 Top 8.5% globally</span>
        </div>
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">DASA Quota Status</div>
          <strong style="font-size:24px;font-weight:800">Eligible</strong>
          <span style="font-size:11px;color:var(--text-secondary);display:block;margin-top:4px">Documents: 3/6 verified</span>
        </div>
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">AI Confidence Index</div>
          <strong style="font-size:24px;font-weight:800;color:var(--success-dark)">87%</strong>
          <span style="font-size:11px;color:var(--text-secondary);display:block;margin-top:4px">Target college: ${targetCollege}</span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 340px;gap:24px">
        <!-- Main Panel -->
        <div>
          <!-- Target College Progress -->
          <div class="cw-card" style="padding:20px;margin-bottom:24px">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:6px">
              <i data-lucide="award" width="16" height="16" style="color:var(--primary)"></i> 
              Admission Probability: ${targetCollege}
            </h3>
            <div style="display:flex;align-items:center;gap:24px">
              <div style="position:relative;width:90px;height:90px;display:flex;align-items:center;justify-content:center">
                <svg width="90" height="90" viewBox="0 0 36 36" style="transform:rotate(-90deg)">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="var(--gray-200)" stroke-width="2.5"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="var(--primary)" stroke-dasharray="100" stroke-dashoffset="22" stroke-linecap="round" stroke-width="2.5" style="transition:stroke-dashoffset 1s ease"></circle>
                </svg>
                <div style="position:absolute;font-size:18px;font-weight:800">78%</div>
              </div>
              <div style="flex:1">
                <div style="font-size:13px;margin-bottom:4px">🚀 <strong>High probability</strong> for ${state.onboarding?.class || '12th'} class admission via DASA.</div>
                <p style="font-size:12px;color:var(--text-secondary);line-height:1.5">
                  Based on recent mock evaluations, ${childName}'s Math and Chemistry scores match the admission criteria for NIT Trichy, NIT Warangal, and IIIT Delhi. Physics is currently flagged as a focus subject.
                </p>
              </div>
            </div>
          </div>

          <!-- Academic Heatmap -->
          <div class="cw-card" style="padding:20px;margin-bottom:24px">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:14px">🔥 ${childName}'s Weekly Focus Areas</h3>
            <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:14px">
              <div style="padding:12px;border:1px solid var(--border-light);border-radius:10px;background:var(--bg)">
                <strong style="font-size:12px;color:var(--error);display:block;margin-bottom:4px">🚨 CRITICAL WEAKNESS</strong>
                <strong style="font-size:15px;display:block">${weakSubject}</strong>
                <span style="font-size:11px;color:var(--text-tertiary)">Accuracy: 54% (Goal: 75%)</span>
              </div>
              <div style="padding:12px;border:1px solid var(--border-light);border-radius:10px;background:var(--bg)">
                <strong style="font-size:12px;color:var(--warning);display:block;margin-bottom:4px">⚠️ REVISION OVERDUE</strong>
                <strong style="font-size:15px;display:block">Physical Chemistry</strong>
                <span style="font-size:11px;color:var(--text-tertiary)">Last revised 9 days ago</span>
              </div>
              <div style="padding:12px;border:1px solid var(--border-light);border-radius:10px;background:var(--bg)">
                <strong style="font-size:12px;color:var(--success);display:block;margin-bottom:4px">🌟 EXCELLING</strong>
                <strong style="font-size:15px;display:block">Integral Calculus</strong>
                <span style="font-size:11px;color:var(--text-tertiary)">Accuracy: 92% (Perfect Score!)</span>
              </div>
            </div>
          </div>

          <!-- Direct Messages with Faculty -->
          <div class="cw-card" style="padding:20px">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:12px">💬 Quick Chat with AI Academic Mentor</h3>
            <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--bg);border-radius:12px;border:1px solid var(--border-light)">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--gradient-primary);display:flex;align-items:center;justify-content:center;color:white;font-weight:bold">AI</div>
              <div style="flex:1;font-size:12px;color:var(--text-secondary)">
                "Hello Mr. Mehta, Rahul is doing excellent in Calculus, but I recommend prioritizing 2 hours of Waves practice this weekend to boost his Physics scores."
              </div>
              <button class="btn btn-sm btn-primary" onclick="window.location.hash='#/ai-tutor'">Reply</button>
            </div>
          </div>
        </div>

        <!-- Sidebar Panel -->
        <div style="display:flex;flex-direction:column;gap:20px">
          <!-- Upcoming Milestones -->
          <div class="cw-card">
            <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">📅 Scheduled Events</h3>
            <div style="display:flex;flex-direction:column;gap:10px">
              <div style="display:flex;gap:10px;align-items:start">
                <span style="font-size:11px;background:var(--primary-100);color:var(--primary);padding:2px 8px;border-radius:6px;font-weight:700">JUL 24</span>
                <div>
                  <strong style="font-size:12px;display:block">Full JEE Mock Test #6</strong>
                  <span style="font-size:11px;color:var(--text-tertiary)">3 Hours • Complete syllabus</span>
                </div>
              </div>
              <div style="display:flex;gap:10px;align-items:start">
                <span style="font-size:11px;background:var(--warning-light);color:var(--warning-dark);padding:2px 8px;border-radius:6px;font-weight:700">JUL 27</span>
                <div>
                  <strong style="font-size:12px;display:block">1:1 College Counselling Session</strong>
                  <span style="font-size:11px;color:var(--text-tertiary)">Direct admissions options</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Academic History Log -->
          <div class="cw-card">
            <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">📋 Activity Log</h3>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:12px">
              <div style="display:flex;justify-content:space-between">
                <span>Completed Mock Test 5</span>
                <strong style="color:var(--text-primary)">Score: 234/300</strong>
              </div>
              <div style="display:flex;justify-content:space-between">
                <span>Completed Wave Optics Notes</span>
                <strong style="color:var(--success)">100%</strong>
              </div>
              <div style="display:flex;justify-content:space-between">
                <span>Solved Physics Mechanics</span>
                <strong style="color:var(--warning-dark)">20 MCQs</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initParent() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}
