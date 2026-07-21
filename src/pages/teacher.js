// ============================================
// LMSDoors — Teacher Dashboard
// ============================================
import { playSound } from '../gamification.js';

export function renderTeacher() {
  return `
    <div style="max-width:1200px;margin:0 auto;padding:12px">
      <!-- Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;background:linear-gradient(135deg, var(--primary-50), var(--bg-secondary));padding:20px;border-radius:var(--radius-lg);border:1px solid var(--border-light)">
        <div>
          <h2 style="font-size:24px;font-weight:800">👨‍🏫 Teacher Dashboard: JEE/NEET Advanced Batch A</h2>
          <p style="font-size:13px;color:var(--text-secondary);margin-top:4px">
            Track student activity, push new assignments, schedule live webinars, and resolve student doubts.
          </p>
        </div>
        <div style="display:flex;gap:10px">
          <button class="btn btn-primary" id="btnNewAssignment" style="display:flex;align-items:center;gap:6px">
            <i data-lucide="plus-circle" width="16" height="16"></i> Push Assignment
          </button>
        </div>
      </div>

      <!-- Quick Metrics -->
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px">
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">Total Students</div>
          <strong style="font-size:24px;font-weight:800">45 Active</strong>
          <span style="font-size:11px;color:var(--success);display:block;margin-top:4px">🔥 96% Daily active rate</span>
        </div>
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">Avg Batch Accuracy</div>
          <strong style="font-size:24px;font-weight:800">76.2%</strong>
          <span style="font-size:11px;color:var(--primary);display:block;margin-top:4px">📈 +3.4% this week</span>
        </div>
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">Pending Doubts</div>
          <strong style="font-size:24px;font-weight:800" style="color:var(--error)">8 Unresolved</strong>
          <span style="font-size:11px;color:var(--text-secondary);display:block;margin-top:4px">Avg response time: 24m</span>
        </div>
        <div class="cw-card" style="padding:16px">
          <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:6px">Mock Exams Completed</div>
          <strong style="font-size:24px;font-weight:800">12 Tests</strong>
          <span style="font-size:11px;color:var(--text-secondary);display:block;margin-top:4px">Next schedule: JEE Test 6</span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 340px;gap:24px">
        <!-- Main Panel -->
        <div>
          <!-- Student Performance Grid -->
          <div class="cw-card" style="padding:20px;margin-bottom:24px">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:14px">👨‍🎓 Student Roster & Tracking</h3>
            <table style="width:100%;font-size:13px;text-align:left">
              <thead>
                <tr style="border-bottom:2px solid var(--border-light)">
                  <th style="padding:8px">Student</th>
                  <th style="padding:8px">Exam</th>
                  <th style="padding:8px">Study Hours</th>
                  <th style="padding:8px">Mock Score</th>
                  <th style="padding:8px">Action Recommend</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid var(--border-light)">
                  <td style="padding:10px 8px"><strong>Karan Mehta</strong></td>
                  <td style="padding:10px 8px">JEE Main</td>
                  <td style="padding:10px 8px">47.5h</td>
                  <td style="padding:10px 8px;color:var(--success)">234/300</td>
                  <td style="padding:10px 8px"><span style="font-size:11px;color:var(--success);font-weight:700">None</span></td>
                </tr>
                <tr style="border-bottom:1px solid var(--border-light)">
                  <td style="padding:10px 8px"><strong>Rahul Sharma</strong></td>
                  <td style="padding:10px 8px">JEE Main</td>
                  <td style="padding:10px 8px">32.1h</td>
                  <td style="padding:10px 8px;color:var(--warning-dark)">190/300</td>
                  <td style="padding:10px 8px"><span style="font-size:11px;color:var(--warning-dark);font-weight:700">Recommend Revision</span></td>
                </tr>
                <tr style="border-bottom:1px solid var(--border-light)">
                  <td style="padding:10px 8px"><strong>Sneha Patel</strong></td>
                  <td style="padding:10px 8px">NEET UG</td>
                  <td style="padding:10px 8px">55.0h</td>
                  <td style="padding:10px 8px;color:var(--success)">610/720</td>
                  <td style="padding:10px 8px"><span style="font-size:11px;color:var(--success);font-weight:700">None</span></td>
                </tr>
                <tr>
                  <td style="padding:10px 8px"><strong>Amit Roy</strong></td>
                  <td style="padding:10px 8px">JEE Main</td>
                  <td style="padding:10px 8px">12.4h</td>
                  <td style="padding:10px 8px;color:var(--error)">110/300</td>
                  <td style="padding:10px 8px"><span style="font-size:11px;color:var(--error);font-weight:700">Risk Flag: Low Activity</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Assignment Creator Simulator -->
          <div class="cw-card" id="assignmentBuilderCard" style="padding:20px;display:none;margin-bottom:24px;border:2px dashed var(--primary)">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:14px">✍️ Push Dynamic MCQ Assignment</h3>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <label style="display:block;font-size:11px;font-weight:600;margin-bottom:4px">Target Subject</label>
                <select id="assignSubject" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:8px">
                  <option value="Physics">Physics — Electrostatics</option>
                  <option value="Chemistry">Chemistry — Organic</option>
                  <option value="Math">Math — Calculus</option>
                </select>
              </div>
              <div>
                <label style="display:block;font-size:11px;font-weight:600;margin-bottom:4px">Number of Questions</label>
                <input type="number" id="assignCount" value="10" min="5" max="50" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:8px" />
              </div>
              <div style="display:flex;gap:10px;justify-content:end;margin-top:10px">
                <button class="btn btn-outline btn-sm" id="btnCancelAssignment">Cancel</button>
                <button class="btn btn-primary btn-sm" id="btnPushSubmit">Publish & Notify Students</button>
              </div>
            </div>
          </div>

          <!-- Doubts Queue -->
          <div class="cw-card" style="padding:20px">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:12px">🙋 Unresolved Student Doubts</h3>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div style="padding:14px;border:1px solid var(--border-light);border-radius:10px;background:var(--bg);position:relative">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                  <span style="font-size:12px;font-weight:700">Karan Mehta</span>
                  <span style="font-size:11px;color:var(--text-tertiary)">12 min ago</span>
                </div>
                <p style="font-size:12px;color:var(--text-secondary);margin-bottom:8px">
                  "I'm confused about the direction of the electric field in a hollow conducting sphere. Does it depend on the surface charge density?"
                </p>
                <button class="btn btn-sm btn-outline" style="padding:4px 10px;font-size:11px" onclick="alert('Doubt response submitted to student!')">Answer Doubt</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div style="display:flex;flex-direction:column;gap:20px">
          <!-- Calendar -->
          <div class="cw-card">
            <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">📅 Live Sessions Scheduler</h3>
            <div style="display:flex;flex-direction:column;gap:10px">
              <div style="padding:10px;background:var(--bg);border:1px solid var(--border-light);border-radius:8px">
                <span style="font-size:11px;background:var(--primary-100);color:var(--primary);padding:2px 6px;border-radius:4px;font-weight:700">TODAY 4:00 PM</span>
                <strong style="font-size:12px;display:block;margin-top:4px">Rotational Mechanics Advanced Q&A</strong>
                <span style="font-size:11px;color:var(--text-tertiary)">Batch A & B invited</span>
              </div>
              <div style="padding:10px;background:var(--bg);border:1px solid var(--border-light);border-radius:8px">
                <span style="font-size:11px;background:var(--gray-200);color:var(--gray-700);padding:2px 6px;border-radius:4px;font-weight:700">TOMORROW 2:00 PM</span>
                <strong style="font-size:12px;display:block;margin-top:4px">Organic Chemistry Hydrocarbons</strong>
                <span style="font-size:11px;color:var(--text-tertiary)">Doubt solving hour</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initTeacher() {
  const btnNewAssignment = document.getElementById('btnNewAssignment');
  const btnCancelAssignment = document.getElementById('btnCancelAssignment');
  const btnPushSubmit = document.getElementById('btnPushSubmit');
  const assignmentBuilderCard = document.getElementById('assignmentBuilderCard');

  if (btnNewAssignment && assignmentBuilderCard) {
    btnNewAssignment.addEventListener('click', () => {
      assignmentBuilderCard.style.display = 'block';
    });
  }

  if (btnCancelAssignment && assignmentBuilderCard) {
    btnCancelAssignment.addEventListener('click', () => {
      assignmentBuilderCard.style.display = 'none';
    });
  }

  if (btnPushSubmit && assignmentBuilderCard) {
    btnPushSubmit.addEventListener('click', () => {
      if (typeof playSound !== 'undefined') playSound('levelup');
      alert('Assignment published successfully!');
      assignmentBuilderCard.style.display = 'none';
    });
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
