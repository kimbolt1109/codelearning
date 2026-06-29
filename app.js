/**
 * Project AETHER Video Hub Core Logic
 */

// Application State
let state = {
  checkedItems: {},      // checklists: p{phaseId}-c{idx}, p{phaseId}-s{idx}, vid-comp-{videoId}
  videoNotes: {},        // video notes: { [videoId]: "notes text" }
  userNotes: {},         // phase notes: { p{phaseId}: "notes text" }
  masterRefChecked: {}   // master reference checked: { ref-1: true }
};

// Currently loaded video state
let activeVideoId = null;
let activeVideoCheckId = null;
let saveVideoNotesTimer = null;
let savePhaseNotesTimer = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initSidebar();
  initRouting();
  initGlobalEventListeners();
  updateGlobalProgress();
});

// Load state from localStorage
function loadState() {
  const savedState = localStorage.getItem('aether_hub_state');
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      state = {
        checkedItems: parsed.checkedItems || {},
        videoNotes: parsed.videoNotes || {},
        userNotes: parsed.userNotes || {},
        masterRefChecked: parsed.masterRefChecked || {}
      };
    } catch (e) {
      console.error("Failed to load local storage state:", e);
    }
  }
}

// Save state to localStorage
function saveState() {
  localStorage.setItem('aether_hub_state', JSON.stringify(state));
  updateGlobalProgress();
}

// Key Generators
function getConceptId(phaseId, index) { return `p${phaseId}-c${index}`; }
function getSkillId(phaseId, index) { return `p${phaseId}-s${index}`; }
function getSecurityId(phaseId, index) { return `p${phaseId}-a${index}`; }
function getSeqId(phaseId, index) { return `p${phaseId}-seq${index}`; }
function getCodePatternId(phaseId, number) { return `p${phaseId}-code-${number}`; }
function getProjectCompId(phaseId) { return `p${phaseId}-proj-complete`; }
function getVideoCheckId(videoId) { return `vid-comp-${videoId}`; }

// Initialize Sidebar Menu
function initSidebar() {
  const menuContainer = document.getElementById('sidebar-menu');
  menuContainer.innerHTML = ''; // Clear

  // 1. Core Path Title
  const pathTitle = document.createElement('span');
  pathTitle.className = 'nav-section-title';
  pathTitle.textContent = 'Core Engine Path';
  menuContainer.appendChild(pathTitle);

  // 2. Load Phases
  CURRICULUM_DATA.phases.forEach(phase => {
    const navItem = document.createElement('a');
    navItem.className = 'nav-item';
    navItem.href = `#phase-${phase.id}`;
    navItem.id = `nav-phase-${phase.id}`;
    
    const titleWrapper = document.createElement('div');
    titleWrapper.className = 'nav-item-title-wrapper';
    
    const icon = document.createElement('i');
    icon.className = phase.id === 0 ? 'fa-solid fa-graduation-cap' : 'fa-solid fa-microchip';
    titleWrapper.appendChild(icon);

    const titleText = document.createElement('span');
    titleText.textContent = phase.id === 0 ? 'Phase 0: Baseline' : `Phase ${phase.id}: ${phase.title.split(': ')[1]}`;
    titleWrapper.appendChild(titleText);
    
    navItem.appendChild(titleWrapper);

    const badge = document.createElement('span');
    badge.className = 'nav-item-badge';
    badge.id = `badge-phase-${phase.id}`;
    badge.textContent = phase.duration;
    navItem.appendChild(badge);

    menuContainer.appendChild(navItem);
  });

  // 3. References Title
  const refTitle = document.createElement('span');
  refTitle.className = 'nav-section-title';
  refTitle.textContent = 'Reference & Video Hubs';
  menuContainer.appendChild(refTitle);

  // 4. Video Lecture Hub Nav
  const coursesNavItem = document.createElement('a');
  coursesNavItem.className = 'nav-item';
  coursesNavItem.href = '#courses';
  coursesNavItem.id = 'nav-courses';
  
  const coursesTitleWrapper = document.createElement('div');
  coursesTitleWrapper.className = 'nav-item-title-wrapper';
  const coursesIcon = document.createElement('i');
  coursesIcon.className = 'fa-solid fa-photo-film';
  coursesTitleWrapper.appendChild(coursesIcon);
  const coursesTitleText = document.createElement('span');
  coursesTitleText.textContent = 'Video Lecture Hub';
  coursesTitleWrapper.appendChild(coursesTitleText);
  coursesNavItem.appendChild(coursesTitleWrapper);
  
  const coursesBadge = document.createElement('span');
  coursesBadge.className = 'nav-item-badge';
  coursesBadge.textContent = `${CURRICULUM_DATA.courses.length} Paths`;
  coursesNavItem.appendChild(coursesBadge);
  menuContainer.appendChild(coursesNavItem);

  // 5. Master Reference Nav
  const masterNavItem = document.createElement('a');
  masterNavItem.className = 'nav-item';
  masterNavItem.href = '#master-ref';
  masterNavItem.id = 'nav-master-ref';
  
  const masterTitleWrapper = document.createElement('div');
  masterTitleWrapper.className = 'nav-item-title-wrapper';
  const masterIcon = document.createElement('i');
  masterIcon.className = 'fa-solid fa-code-fork';
  masterTitleWrapper.appendChild(masterIcon);
  const masterTitleText = document.createElement('span');
  masterTitleText.textContent = '15 Patterns Cold';
  masterTitleWrapper.appendChild(masterTitleText);
  masterNavItem.appendChild(masterTitleWrapper);
  
  const masterBadge = document.createElement('span');
  masterBadge.className = 'nav-item-badge';
  masterBadge.textContent = '15 Code';
  masterNavItem.appendChild(masterBadge);
  menuContainer.appendChild(masterNavItem);
}

// Router Logic
function initRouting() {
  const handleRoute = () => {
    const hash = window.location.hash || '#phase-0';
    
    // Clear global search results
    document.getElementById('global-search').value = '';
    document.getElementById('search-results-panel').style.display = 'none';

    // Clear active classes in sidebar
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
      item.classList.remove('active');
    });

    if (hash.startsWith('#phase-')) {
      const phaseId = parseInt(hash.replace('#phase-', ''));
      const phase = CURRICULUM_DATA.phases.find(p => p.id === phaseId);
      if (phase) {
        document.getElementById('nav-phase-' + phaseId).classList.add('active');
        document.getElementById('courses-panel').style.display = 'none';
        document.getElementById('master-ref-panel').style.display = 'none';
        document.getElementById('phase-content-panel').style.display = 'block';
        renderPhaseView(phase);
      }
    } else if (hash === '#courses') {
      document.getElementById('nav-courses').classList.add('active');
      document.getElementById('phase-content-panel').style.display = 'none';
      document.getElementById('master-ref-panel').style.display = 'none';
      document.getElementById('courses-panel').style.display = 'block';
      renderCoursesListView();
    } else if (hash.startsWith('#courses-')) {
      const courseId = parseInt(hash.replace('#courses-', ''));
      const course = CURRICULUM_DATA.courses.find(c => c.id === courseId);
      if (course) {
        document.getElementById('nav-courses').classList.add('active');
        document.getElementById('phase-content-panel').style.display = 'none';
        document.getElementById('master-ref-panel').style.display = 'none';
        document.getElementById('courses-panel').style.display = 'block';
        renderCourseDetailsView(course);
      }
    } else if (hash === '#master-ref') {
      document.getElementById('nav-master-ref').classList.add('active');
      document.getElementById('phase-content-panel').style.display = 'none';
      document.getElementById('courses-panel').style.display = 'none';
      document.getElementById('master-ref-panel').style.display = 'block';
      renderMasterRefView();
    }
  };

  window.addEventListener('hashchange', handleRoute);
  handleRoute(); // Call initially
}

// Play YouTube Video in Split Screen Pane
function playVideo(videoId, title, markCheckedId = null) {
  activeVideoId = videoId;
  activeVideoCheckId = markCheckedId || getVideoCheckId(videoId);

  // Set titles & video URL
  document.getElementById('active-playing-title').textContent = title;
  const player = document.getElementById('youtube-iframe-player');
  player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1`;

  // Enable split workspace layout
  const workspace = document.getElementById('workspace-wrapper');
  workspace.classList.add('split-mode');

  // Load video notes
  const notesTextarea = document.getElementById('video-notes');
  notesTextarea.value = state.videoNotes[videoId] || '';

  // Setup Mark Complete button in notes panel
  const checkBtn = document.getElementById('btn-check-video-done');
  const isChecked = state.checkedItems[activeVideoCheckId] || false;
  updateVideoCheckButtonState(checkBtn, isChecked);

  // Highlight in playlist if visible
  document.querySelectorAll('.playlist-item').forEach(item => {
    if (item.getAttribute('data-video-id') === videoId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  showToast(`Loading: ${title.split(' — ')[0]}`);
}

// Close Video Split Screen
function closeVideoPlayer() {
  activeVideoId = null;
  activeVideoCheckId = null;

  // Clear iframe source to stop stream
  document.getElementById('youtube-iframe-player').src = '';

  // Remove split workspace layout
  document.getElementById('workspace-wrapper').classList.remove('split-mode');

  // Clear playlist active highlights
  document.querySelectorAll('.playlist-item').forEach(item => {
    item.classList.remove('active');
  });
}

function updateVideoCheckButtonState(btn, isChecked) {
  if (isChecked) {
    btn.innerHTML = `<i class="fa-solid fa-square-check" style="color: var(--color-success);"></i> Completed`;
    btn.style.borderColor = 'var(--color-success)';
  } else {
    btn.innerHTML = `<i class="fa-regular fa-square"></i> Mark Complete`;
    btn.style.borderColor = '';
  }
}

// Render Video Lecture Hub Courses List
function renderCoursesListView() {
  document.getElementById('active-title').textContent = 'Video Lecture Directory';
  document.getElementById('active-duration-text').textContent = 'Open-Source Academic Core Pathways';
  document.getElementById('active-progress-stats').textContent = '';

  // Toggle detail pane off, show cards grid
  document.getElementById('course-detail-view').style.display = 'none';
  document.getElementById('course-cards-wrapper').style.display = 'grid';

  const container = document.getElementById('course-cards-wrapper');
  container.innerHTML = '';

  CURRICULUM_DATA.courses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';

    // Count course lecture stats
    let totalLectures = course.lectures.length;
    let completedLectures = 0;
    course.lectures.forEach(l => {
      const cid = getVideoCheckId(l.videoId);
      if (state.checkedItems[cid]) completedLectures++;
    });

    const completionPercent = totalLectures > 0 ? Math.round(completedLectures / totalLectures * 100) : 0;

    card.innerHTML = `
      <div class="course-info">
        <h3><i class="fa-solid fa-chalkboard-user"></i> ${course.title}</h3>
        <p>${course.why}</p>
      </div>
      <div class="course-actions-footer">
        <span class="course-stats">${completedLectures} of ${totalLectures} watched (${completionPercent}%)</span>
        <a class="action-btn" href="#courses-${course.id}">Enter Pathway <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    `;

    container.appendChild(card);
  });
}

// Render playlist view of single course details
function renderCourseDetailsView(course) {
  document.getElementById('active-title').textContent = course.title;
  document.getElementById('active-duration-text').textContent = 'Learning Pathway Study Area';
  document.getElementById('active-progress-stats').textContent = '';

  // Toggle grid off, show detail pane
  document.getElementById('course-cards-wrapper').style.display = 'none';
  const detailView = document.getElementById('course-detail-view');
  detailView.style.display = 'grid';

  // Set course title in playlist
  document.getElementById('playlist-course-name').textContent = course.title.split(' (')[0];
  document.getElementById('active-course-desc-title').textContent = course.title;
  document.getElementById('active-course-desc').textContent = course.why;

  // Build lecture playlist items
  const playlistContainer = document.getElementById('playlist-items-container');
  playlistContainer.innerHTML = '';

  course.lectures.forEach(lecture => {
    const row = document.createElement('div');
    row.className = 'playlist-item';
    row.setAttribute('data-video-id', lecture.videoId);
    if (activeVideoId === lecture.videoId) {
      row.classList.add('active');
    }

    const checkKey = getVideoCheckId(lecture.videoId);
    const isCompleted = state.checkedItems[checkKey] || false;
    if (isCompleted) {
      row.classList.add('completed');
    }

    row.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
        <i class="fa-regular fa-circle-play" style="font-size: 0.9rem; flex-shrink: 0;"></i>
        <span>${lecture.title}</span>
      </div>
      <span class="playlist-item-check"><i class="${isCompleted ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle'}"></i></span>
    `;

    row.addEventListener('click', () => {
      playVideo(lecture.videoId, `${lecture.title} — ${course.title}`, checkKey);
    });

    playlistContainer.appendChild(row);
  });

  // Wire back to courses list button
  const backBtn = document.getElementById('btn-back-to-courses');
  backBtn.replaceWith(backBtn.cloneNode(true));
  document.getElementById('btn-back-to-courses').addEventListener('click', () => {
    window.location.hash = '#courses';
  });
}

// Render dynamic Phase view
function renderPhaseView(phase) {
  document.getElementById('active-title').textContent = phase.title;
  document.getElementById('active-duration-text').textContent = phase.duration || 'Week 1';
  document.getElementById('phase-intro').innerHTML = formatMarkdownParagraphs(phase.intro);

  const tabHeader = document.getElementById('tabs-header-list');
  const tabPanes = document.getElementById('tabs-content-panes');
  
  // Hide all tab panes
  Array.from(tabPanes.children).forEach(pane => pane.classList.remove('active'));
  tabHeader.innerHTML = '';

  const tabsToCreate = [];

  // Prerequisites
  if (phase.prerequisites) {
    tabsToCreate.push({ id: 'prerequisites', label: 'Prerequisites', icon: 'fa-book-open-reader' });
  }
  // Concepts
  if (phase.concepts && phase.concepts.length > 0) {
    tabsToCreate.push({ id: 'concepts', label: 'Concepts', icon: 'fa-brain' });
  }
  // Code Patterns
  if (phase.code_patterns && phase.code_patterns.length > 0) {
    tabsToCreate.push({ id: 'code', label: 'Code Patterns', icon: 'fa-code' });
  }
  // SWE Skills
  if (phase.swe_skills && phase.swe_skills.length > 0) {
    tabsToCreate.push({ id: 'skills', label: 'SWE Skills', icon: 'fa-screwdriver-wrench' });
  }
  // Security Angle
  if (phase.security_angle && phase.security_angle.length > 0) {
    tabsToCreate.push({ id: 'security', label: 'Security Angle', icon: 'fa-shield-halved' });
  }
  // Integration Sequence
  if (phase.integration_sequence && phase.integration_sequence.length > 0) {
    tabsToCreate.push({ id: 'skills', label: 'Integration Steps', icon: 'fa-route' });
  }
  // Benchmark Targets
  if (phase.benchmark_targets && phase.benchmark_targets.length > 0) {
    tabsToCreate.push({ id: 'concepts', label: 'Benchmark Targets', icon: 'fa-bullseye' });
  }
  // Videos (Playable study resources)
  if (phase.videos && phase.videos.length > 0) {
    tabsToCreate.push({ id: 'resources', label: 'Lectures', icon: 'fa-brands fa-youtube' });
  }
  // Project
  if (phase.project) {
    tabsToCreate.push({ id: 'project', label: 'Mini-Project', icon: 'fa-laptop-code' });
  }

  // Create Tabs
  tabsToCreate.forEach((t, index) => {
    const btn = document.createElement('button');
    btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
    btn.innerHTML = `<i class="fa-solid ${t.icon}"></i> ${t.label}`;
    btn.setAttribute('data-tab-target', `pane-${t.id}`);
    
    btn.addEventListener('click', () => {
      tabHeader.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      Array.from(tabPanes.children).forEach(p => p.classList.remove('active'));
      document.getElementById(`pane-${t.id}`).classList.add('active');
    });

    tabHeader.appendChild(btn);
  });

  // Activate first tab pane
  if (tabsToCreate.length > 0) {
    document.getElementById(`pane-${tabsToCreate[0].id}`).classList.add('active');
  }

  // Load Prerequisites
  if (phase.prerequisites) {
    document.getElementById('prerequisites-content').innerHTML = formatPrereqHtml(phase.prerequisites);
  }

  // Load Concepts / Benchmark Targets
  const conceptsChecklist = document.getElementById('concepts-checklist');
  conceptsChecklist.innerHTML = '';
  if (phase.concepts && phase.concepts.length > 0) {
    phase.concepts.forEach((concept, idx) => {
      const cid = getConceptId(phase.id, idx);
      createChecklistItem(conceptsChecklist, cid, concept);
    });
  } else if (phase.benchmark_targets && phase.benchmark_targets.length > 0) {
    const tableContainer = document.createElement('div');
    tableContainer.style.overflowX = 'auto';
    let tableHtml = `<table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 0.9rem;">
      <thead>
        <tr style="border-bottom: 2px solid var(--border-color); text-align: left;">
          <th style="padding: 12px; color: var(--color-primary);">Metric</th>
          <th style="padding: 12px; color: var(--color-secondary);">Target</th>
        </tr>
      </thead>
      <tbody>`;
    phase.benchmark_targets.forEach(row => {
      tableHtml += `<tr style="border-bottom: 1px solid var(--border-color);">
        <td style="padding: 12px; color: #fff; font-weight: 500;">${row.Metric}</td>
        <td style="padding: 12px; font-family: var(--font-mono); color: var(--color-success);">${row.Target}</td>
      </tr>`;
    });
    tableHtml += `</tbody></table>`;
    tableContainer.innerHTML = tableHtml;
    conceptsChecklist.appendChild(tableContainer);
  }

  // Load Code Patterns
  const codePatternsContainer = document.getElementById('code-patterns-container');
  codePatternsContainer.innerHTML = '';
  if (phase.code_patterns && phase.code_patterns.length > 0) {
    phase.code_patterns.forEach(pattern => {
      const card = document.createElement('div');
      card.className = 'code-pattern-card';
      const cpid = getCodePatternId(phase.id, pattern.number);
      const isPatternChecked = state.checkedItems[cpid] || false;

      card.innerHTML = `
        <div class="code-pattern-header">
          <div class="code-pattern-title">
            <span class="nav-item-badge">Pattern ${pattern.number}</span>
            <span>${pattern.name}</span>
          </div>
          <div class="code-pattern-actions">
            <button class="action-btn" id="btn-check-${cpid}">
              <i class="${isPatternChecked ? 'fa-solid fa-square-check' : 'fa-regular fa-square'}"></i> Memorized
            </button>
            <button class="action-btn" id="btn-quiz-${cpid}"><i class="fa-solid fa-brain"></i> Quiz Me</button>
            <button class="action-btn" id="btn-practice-${cpid}"><i class="fa-solid fa-keyboard"></i> Practice</button>
            <button class="action-btn" id="btn-copy-${cpid}"><i class="fa-solid fa-copy"></i> Copy</button>
          </div>
        </div>
        <div class="code-box-wrapper">
          <pre class="code-editor-box"><code id="code-content-${cpid}">${highlightCpp(pattern.code)}</code></pre>
          <div class="active-recall-overlay" style="display: none;">
            <p>Code is hidden for Active Recall. Reconstruct it in your mind first.</p>
            <button class="recall-btn" id="btn-reveal-${cpid}">Reveal Code</button>
          </div>
        </div>
        <div class="code-practice-panel" id="practice-${cpid}">
          <div class="practice-instructions">Write this structure from memory:</div>
          <textarea class="practice-textarea" placeholder="Start typing code..."></textarea>
          <div class="practice-results">
            <span class="diff-percent" id="practice-score-${cpid}">Accuracy: 0% (0 of 0 lines matching)</span>
          </div>
        </div>
      `;
      codePatternsContainer.appendChild(card);

      // Event Handlers for Code card
      const checkBtn = card.querySelector(`#btn-check-${cpid}`);
      const quizBtn = card.querySelector(`#btn-quiz-${cpid}`);
      const practiceBtn = card.querySelector(`#btn-practice-${cpid}`);
      const copyBtn = card.querySelector(`#btn-copy-${cpid}`);
      const revealBtn = card.querySelector(`#btn-reveal-${cpid}`);
      const preBox = card.querySelector('.code-editor-box');
      const overlayBox = card.querySelector('.active-recall-overlay');
      const practicePanelBox = card.querySelector(`#practice-${cpid}`);
      const pTextarea = card.querySelector('.practice-textarea');
      const pScoreText = card.querySelector(`#practice-score-${cpid}`);

      checkBtn.addEventListener('click', () => {
        const checked = state.checkedItems[cpid] || false;
        state.checkedItems[cpid] = !checked;
        saveState();
        checkBtn.querySelector('i').className = !checked ? 'fa-solid fa-square-check' : 'fa-regular fa-square';
        checkBtn.querySelector('i').style.color = !checked ? 'var(--color-success)' : '';
        checkBtn.style.borderColor = !checked ? 'var(--color-success)' : '';
        updatePhaseProgressBadge(phase.id);
      });

      quizBtn.addEventListener('click', () => {
        const isActive = quizBtn.classList.toggle('active');
        if (isActive) {
          preBox.classList.add('blur-code');
          overlayBox.style.display = 'flex';
        } else {
          preBox.classList.remove('blur-code');
          overlayBox.style.display = 'none';
        }
      });

      revealBtn.addEventListener('click', () => {
        quizBtn.classList.remove('active');
        preBox.classList.remove('blur-code');
        overlayBox.style.display = 'none';
      });

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(pattern.code);
        showToast("Code copied to clipboard!");
      });

      practiceBtn.addEventListener('click', () => {
        const isPrac = practiceBtn.classList.toggle('active');
        if (isPrac) {
          practicePanelBox.classList.add('active');
          pTextarea.focus();
        } else {
          practicePanelBox.classList.remove('active');
        }
      });

      pTextarea.addEventListener('keyup', () => {
        const typedVal = pTextarea.value;
        const score = calculateLineMatchingScore(typedVal, pattern.code);
        pScoreText.textContent = `Accuracy: ${score.percent}% (${score.matched} of ${score.total} lines matching)`;
        if (score.percent === 100) {
          pScoreText.classList.add('perfect');
          showToast(`Pattern matches 100% perfectly!`);
        } else {
          pScoreText.classList.remove('perfect');
        }
      });
    });
  }

  // Load SWE Skills / Integration steps
  const skillsChecklist = document.getElementById('skills-checklist');
  skillsChecklist.innerHTML = '';
  if (phase.swe_skills && phase.swe_skills.length > 0) {
    phase.swe_skills.forEach((skill, idx) => {
      const sid = getSkillId(phase.id, idx);
      createChecklistItem(skillsChecklist, sid, skill);
    });
  } else if (phase.integration_sequence && phase.integration_sequence.length > 0) {
    phase.integration_sequence.forEach((step, idx) => {
      const sid = getSeqId(phase.id, idx);
      createChecklistItem(skillsChecklist, sid, step);
    });
  }

  // Load Security Angle
  const securityChecklist = document.getElementById('security-checklist');
  securityChecklist.innerHTML = '';
  if (phase.security_angle && phase.security_angle.length > 0) {
    phase.security_angle.forEach((secItem, idx) => {
      const laid = getSecurityId(phase.id, idx);
      createChecklistItem(securityChecklist, laid, secItem);
    });
  }

  // Load Study Resources (Embedded Video Cards)
  const resourcesGrid = document.getElementById('resources-grid-container');
  resourcesGrid.innerHTML = '';
  if (phase.videos && phase.videos.length > 0) {
    phase.videos.forEach(vid => {
      const card = document.createElement('div');
      card.className = 'resource-card';
      
      const title = document.createElement('span');
      title.className = 'resource-title';
      title.innerHTML = `<i class="fa-solid fa-circle-play"></i> ${vid.title}`;

      const actions = document.createElement('div');
      actions.className = 'resource-actions';

      const playBtn = document.createElement('button');
      playBtn.className = 'play-inline-btn';
      playBtn.innerHTML = `<i class="fa-solid fa-play"></i> Watch inline`;
      playBtn.addEventListener('click', () => {
        playVideo(vid.videoId, `${vid.title.replace('Search:', '').replace(/"/g, '')} — ${phase.title}`);
      });

      actions.appendChild(playBtn);
      card.appendChild(title);
      card.appendChild(actions);
      resourcesGrid.appendChild(card);
    });
  }

  // Load Mini-project Tab
  const projectDesc = document.getElementById('project-description');
  projectDesc.innerHTML = '';
  if (phase.project) {
    const descText = document.createElement('div');
    descText.innerHTML = formatMarkdownParagraphs(phase.project);
    projectDesc.appendChild(descText);

    // Mini-project completion state
    const projCompId = getProjectCompId(phase.id);
    const isProjComp = state.checkedItems[projCompId] || false;
    
    const checklistDiv = document.createElement('div');
    checklistDiv.className = 'checklist';
    checklistDiv.style.marginTop = '16px';

    const item = document.createElement('div');
    item.className = `checklist-item ${isProjComp ? 'checked' : ''}`;
    item.innerHTML = `
      <div class="cyber-checkbox"></div>
      <div class="checklist-text"><strong>Project Benchmark Completed</strong>: I have completed the mini-project for this phase and verified it locally.</div>
    `;

    item.addEventListener('click', () => {
      const cur = state.checkedItems[projCompId] || false;
      state.checkedItems[projCompId] = !cur;
      saveState();
      item.classList.toggle('checked');
      updatePhaseProgressBadge(phase.id);
    });

    checklistDiv.appendChild(item);
    projectDesc.appendChild(checklistDiv);
  }

  // Notes area setup
  const notesTextarea = document.getElementById('phase-notes');
  notesTextarea.value = state.userNotes[`p${phase.id}`] || '';
  
  notesTextarea.replaceWith(notesTextarea.cloneNode(true)); // reset listeners
  const newNotesTextarea = document.getElementById('phase-notes');
  const notesStatus = document.getElementById('notes-status-indicator');
  notesStatus.textContent = 'Auto-saved locally';

  newNotesTextarea.addEventListener('input', () => {
    notesStatus.textContent = 'Saving...';
    clearTimeout(savePhaseNotesTimer);
    savePhaseNotesTimer = setTimeout(() => {
      state.userNotes[`p${phase.id}`] = newNotesTextarea.value;
      saveState();
      notesStatus.textContent = 'Changes saved locally';
    }, 800);
  });

  updatePhaseProgressBadge(phase.id);
}

// Generate Checklist Item
function createChecklistItem(container, itemId, labelText) {
  const isChecked = state.checkedItems[itemId] || false;
  const item = document.createElement('div');
  item.className = `checklist-item ${isChecked ? 'checked' : ''}`;
  
  const box = document.createElement('div');
  box.className = 'cyber-checkbox';
  item.appendChild(box);

  const text = document.createElement('div');
  text.className = 'checklist-text';
  text.innerHTML = formatMarkdownText(labelText);
  item.appendChild(text);

  item.addEventListener('click', () => {
    const cur = state.checkedItems[itemId] || false;
    state.checkedItems[itemId] = !cur;
    saveState();
    item.classList.toggle('checked');
    
    const phaseMatch = itemId.match(/^p(\d+)-/);
    if (phaseMatch) {
      updatePhaseProgressBadge(parseInt(phaseMatch[1]));
    }
  });

  container.appendChild(item);
}

// Render Master Reference page
function renderMasterRefView() {
  document.getElementById('active-title').textContent = 'Master Reference Directory';
  document.getElementById('active-duration-text').textContent = '15 Core Structures to Memorize Cold';
  document.getElementById('active-progress-stats').textContent = '';

  const container = document.getElementById('master-ref-container');
  container.innerHTML = '';

  CURRICULUM_DATA.master_reference.forEach(pattern => {
    const card = document.createElement('div');
    card.className = 'code-pattern-card';
    const isChecked = state.masterRefChecked[`ref-${pattern.id}`] || false;

    card.innerHTML = `
      <div class="code-pattern-header">
        <div class="code-pattern-title">
          <span class="nav-item-badge">${pattern.id}</span>
          <span>${pattern.title}</span>
        </div>
        <div class="code-pattern-actions">
          <button class="action-btn" id="btn-ref-check-${pattern.id}">
            <i class="${isChecked ? 'fa-solid fa-square-check' : 'fa-regular fa-square'}"></i> Memorized
          </button>
          <button class="action-btn" id="btn-ref-quiz-${pattern.id}"><i class="fa-solid fa-brain"></i> Quiz</button>
          <button class="action-btn" id="btn-ref-practice-${pattern.id}"><i class="fa-solid fa-keyboard"></i> Practice</button>
          <button class="action-btn" id="btn-ref-copy-${pattern.id}"><i class="fa-solid fa-copy"></i> Copy</button>
        </div>
      </div>
      <div class="code-box-wrapper">
        <pre class="code-editor-box"><code>${highlightCpp(pattern.code || '// Pattern missing')}</code></pre>
        <div class="active-recall-overlay" style="display: none;">
          <p>Reconstruct this pattern in your mind first.</p>
          <button class="recall-btn" id="btn-ref-reveal-${pattern.id}">Reveal Pattern</button>
        </div>
      </div>
      <div class="code-practice-panel" id="practice-ref-${pattern.id}">
        <div class="practice-instructions">Recreate this structure from memory:</div>
        <textarea class="practice-textarea" placeholder="Start typing code..."></textarea>
        <div class="practice-results">
          <span class="diff-percent" id="practice-score-ref-${pattern.id}">Accuracy: 0% (0 of 0 lines matching)</span>
        </div>
      </div>
    `;
    container.appendChild(card);

    const quizBtn = card.querySelector(`#btn-ref-quiz-${pattern.id}`);
    const practiceBtn = card.querySelector(`#btn-ref-practice-${pattern.id}`);
    const copyBtn = card.querySelector(`#btn-ref-copy-${pattern.id}`);
    const checkBtn = card.querySelector(`#btn-ref-check-${pattern.id}`);
    const revealBtn = card.querySelector(`#btn-ref-reveal-${pattern.id}`);
    const pre = card.querySelector('.code-editor-box');
    const overlay = card.querySelector('.active-recall-overlay');
    const practicePanel = card.querySelector(`#practice-ref-${pattern.id}`);
    const practiceArea = card.querySelector('.practice-textarea');
    const practiceScore = card.querySelector(`#practice-score-ref-${pattern.id}`);

    if (state.masterRefChecked[`ref-${pattern.id}`]) {
      checkBtn.querySelector('i').style.color = 'var(--color-success)';
      checkBtn.style.borderColor = 'var(--color-success)';
    }

    quizBtn.addEventListener('click', () => {
      const active = quizBtn.classList.toggle('active');
      if (active) {
        pre.classList.add('blur-code');
        overlay.style.display = 'flex';
      } else {
        pre.classList.remove('blur-code');
        overlay.style.display = 'none';
      }
    });

    revealBtn.addEventListener('click', () => {
      quizBtn.classList.remove('active');
      pre.classList.remove('blur-code');
      overlay.style.display = 'none';
    });

    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(pattern.code || '');
      showToast("Pattern copied to clipboard!");
    });

    checkBtn.addEventListener('click', () => {
      const current = state.masterRefChecked[`ref-${pattern.id}`] || false;
      state.masterRefChecked[`ref-${pattern.id}`] = !current;
      saveState();
      
      const icon = checkBtn.querySelector('i');
      if (state.masterRefChecked[`ref-${pattern.id}`]) {
        icon.className = 'fa-solid fa-square-check';
        icon.style.color = 'var(--color-success)';
        checkBtn.style.borderColor = 'var(--color-success)';
      } else {
        icon.className = 'fa-regular fa-square';
        icon.style.color = '';
        checkBtn.style.borderColor = '';
      }
    });

    practiceBtn.addEventListener('click', () => {
      const act = practiceBtn.classList.toggle('active');
      if (act) {
        practicePanel.classList.add('active');
        practiceArea.focus();
      } else {
        practicePanel.classList.remove('active');
      }
    });

    practiceArea.addEventListener('keyup', () => {
      const typed = practiceArea.value;
      const score = calculateLineMatchingScore(typed, pattern.code || '');
      practiceScore.textContent = `Accuracy: ${score.percent}% (${score.matched} of ${score.total} lines matching)`;
      if (score.percent === 100) {
        practiceScore.classList.add('perfect');
        showToast(`Pattern ${pattern.id} matches 100%!`);
      } else {
        practiceScore.classList.remove('perfect');
      }
    });
  });
}

// Update badges on sidebar links
function updatePhaseProgressBadge(phaseId) {
  const phase = CURRICULUM_DATA.phases.find(p => p.id === phaseId);
  if (!phase) return;

  let totalItems = 0;
  let completedItems = 0;

  if (phase.concepts) {
    phase.concepts.forEach((_, i) => {
      totalItems++;
      if (state.checkedItems[getConceptId(phaseId, i)]) completedItems++;
    });
  }
  if (phase.swe_skills) {
    phase.swe_skills.forEach((_, i) => {
      totalItems++;
      if (state.checkedItems[getSkillId(phaseId, i)]) completedItems++;
    });
  }
  if (phase.security_angle) {
    phase.security_angle.forEach((_, i) => {
      totalItems++;
      if (state.checkedItems[getSecurityId(phaseId, i)]) completedItems++;
    });
  }
  if (phase.code_patterns) {
    phase.code_patterns.forEach(p => {
      totalItems++;
      if (state.checkedItems[getCodePatternId(phaseId, p.number)]) completedItems++;
    });
  }
  if (phase.integration_sequence) {
    phase.integration_sequence.forEach((_, i) => {
      totalItems++;
      if (state.checkedItems[getSeqId(phaseId, i)]) completedItems++;
    });
  }
  if (phase.project) {
    totalItems++;
    if (state.checkedItems[getProjectCompId(phaseId)]) completedItems++;
  }

  const navItem = document.getElementById(`nav-phase-${phaseId}`);
  if (navItem) {
    if (totalItems > 0 && completedItems === totalItems) {
      navItem.classList.add('completed');
    } else {
      navItem.classList.remove('completed');
    }
  }

  const activeHash = window.location.hash || '#phase-0';
  if (activeHash === `#phase-${phaseId}`) {
    document.getElementById('active-progress-stats').textContent = 
      `${completedItems} of ${totalItems} tasks completed (${totalItems > 0 ? Math.round(completedItems / totalItems * 100) : 0}%)`;
  }
}

// Calculate total global progress bar percent
function updateGlobalProgress() {
  let totalPoints = 0;
  let completedPoints = 0;

  // 1. Phases
  CURRICULUM_DATA.phases.forEach(phase => {
    const phaseId = phase.id;
    if (phase.concepts) {
      phase.concepts.forEach((_, i) => {
        totalPoints++;
        if (state.checkedItems[getConceptId(phaseId, i)]) completedPoints++;
      });
    }
    if (phase.swe_skills) {
      phase.swe_skills.forEach((_, i) => {
        totalPoints++;
        if (state.checkedItems[getSkillId(phaseId, i)]) completedPoints++;
      });
    }
    if (phase.security_angle) {
      phase.security_angle.forEach((_, i) => {
        totalPoints++;
        if (state.checkedItems[getSecurityId(phaseId, i)]) completedPoints++;
      });
    }
    if (phase.code_patterns) {
      phase.code_patterns.forEach(p => {
        totalPoints++;
        if (state.checkedItems[getCodePatternId(phaseId, p.number)]) completedPoints++;
      });
    }
    if (phase.integration_sequence) {
      phase.integration_sequence.forEach((_, i) => {
        totalPoints++;
        if (state.checkedItems[getSeqId(phaseId, i)]) completedPoints++;
      });
    }
    if (phase.project) {
      totalPoints++;
      if (state.checkedItems[getProjectCompId(phaseId)]) completedPoints++;
    }
    updatePhaseProgressBadge(phaseId);
  });

  // 2. Video course lectures
  CURRICULUM_DATA.courses.forEach(course => {
    course.lectures.forEach(l => {
      totalPoints++;
      if (state.checkedItems[getVideoCheckId(l.videoId)]) completedPoints++;
    });
  });

  // 3. Master Reference
  CURRICULUM_DATA.master_reference.forEach(pattern => {
    totalPoints++;
    if (state.masterRefChecked[`ref-${pattern.id}`]) completedPoints++;
  });

  const percent = totalPoints > 0 ? Math.round((completedPoints / totalPoints) * 100) : 0;
  
  document.getElementById('global-progress-percent').textContent = `${percent}%`;
  document.getElementById('global-progress-bar').style.width = `${percent}%`;
}

// Show saving/action toast
function showToast(message) {
  const toast = document.getElementById('app-toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// Setup Event Listeners
function initGlobalEventListeners() {
  // Video player close button
  document.getElementById('btn-close-video-pane').addEventListener('click', closeVideoPlayer);

  // Video notes auto-save
  const videoNotesArea = document.getElementById('video-notes');
  const videoNotesStatus = document.getElementById('video-notes-status');
  
  videoNotesArea.addEventListener('input', () => {
    if (!activeVideoId) return;
    videoNotesStatus.textContent = 'Saving notes...';
    clearTimeout(saveVideoNotesTimer);
    saveVideoNotesTimer = setTimeout(() => {
      state.videoNotes[activeVideoId] = videoNotesArea.value;
      saveState();
      videoNotesStatus.textContent = 'Changes saved locally';
    }, 800);
  });

  // Mark playing video as complete button
  const markDoneBtn = document.getElementById('btn-check-video-done');
  markDoneBtn.addEventListener('click', () => {
    if (!activeVideoId) return;
    const isComp = state.checkedItems[activeVideoCheckId] || false;
    state.checkedItems[activeVideoCheckId] = !isComp;
    saveState();
    
    updateVideoCheckButtonState(markDoneBtn, !isComp);

    // Update playlist sidebar items class
    document.querySelectorAll('.playlist-item').forEach(item => {
      if (item.getAttribute('data-video-id') === activeVideoId) {
        if (!isComp) {
          item.classList.add('completed');
          item.querySelector('.playlist-item-check i').className = 'fa-solid fa-circle-check';
        } else {
          item.classList.remove('completed');
          item.querySelector('.playlist-item-check i').className = 'fa-regular fa-circle';
        }
      }
    });

    // Update course status counts if course view is open
    const currentHash = window.location.hash || '';
    if (currentHash.startsWith('#courses-')) {
      const courseId = parseInt(currentHash.replace('#courses-', ''));
      const course = CURRICULUM_DATA.courses.find(c => c.id === courseId);
      if (course) {
        renderCourseDetailsView(course);
      }
    }

    showToast(!isComp ? "Lecture marked complete!" : "Lecture reset.");
  });

  // Backup modal controls
  const dbBtn = document.getElementById('btn-backup-data');
  const closeDbBtn = document.getElementById('btn-close-backup-modal');
  const dbModal = document.getElementById('backup-modal');
  
  dbBtn.addEventListener('click', () => {
    dbModal.style.display = 'flex';
  });

  closeDbBtn.addEventListener('click', () => {
    dbModal.style.display = 'none';
  });

  // Export JSON File
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `aether_study_progress_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    showToast("Progress exported!");
  });

  // Import JSON File
  document.getElementById('import-file-input').addEventListener('change', (e) => {
    const fileReader = new FileReader();
    if (e.target.files.length > 0) {
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (parsed && typeof parsed === 'object') {
            state = {
              checkedItems: parsed.checkedItems || {},
              videoNotes: parsed.videoNotes || {},
              userNotes: parsed.userNotes || {},
              masterRefChecked: parsed.masterRefChecked || {}
            };
            saveState();
            dbModal.style.display = 'none';
            showToast("Import successful!");
            setTimeout(() => window.location.reload(), 600);
          }
        } catch (err) {
          alert("Error parsing progress file.");
        }
      };
      fileReader.readAsText(e.target.files[0]);
    }
  });

  // Reset Progress Button
  document.getElementById('btn-reset-data').addEventListener('click', () => {
    const c = confirm("Reset all checkboxes, watch stats, and notes? This cannot be undone.");
    if (c) {
      localStorage.removeItem('aether_hub_state');
      state = { checkedItems: {}, videoNotes: {}, userNotes: {}, masterRefChecked: {} };
      saveState();
      showToast("All progress reset.");
      setTimeout(() => window.location.reload(), 600);
    }
  });

  // Global Search bar logic
  const searchInput = document.getElementById('global-search');
  const searchResultsPanel = document.getElementById('search-results-panel');
  const searchList = document.getElementById('search-results-list');
  const phaseContentPanel = document.getElementById('phase-content-panel');
  const coursesPanel = document.getElementById('courses-panel');
  const masterRefPanel = document.getElementById('master-ref-panel');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (query.length < 2) {
      searchResultsPanel.style.display = 'none';
      const hash = window.location.hash || '#phase-0';
      if (hash.startsWith('#phase-')) {
        phaseContentPanel.style.display = 'block';
      } else if (hash.startsWith('#courses')) {
        coursesPanel.style.display = 'block';
      } else if (hash === '#master-ref') {
        masterRefPanel.style.display = 'block';
      }
      return;
    }

    phaseContentPanel.style.display = 'none';
    coursesPanel.style.display = 'none';
    masterRefPanel.style.display = 'none';
    searchResultsPanel.style.display = 'block';
    
    searchList.innerHTML = '';
    let matches = 0;

    // Search phases content
    CURRICULUM_DATA.phases.forEach(phase => {
      const phaseId = phase.id;

      if (phase.concepts) {
        phase.concepts.forEach(concept => {
          if (concept.toLowerCase().includes(query)) {
            matches++;
            createSearchMatchItem(searchList, `Phase ${phaseId}`, `#phase-${phaseId}`, concept);
          }
        });
      }
      if (phase.swe_skills) {
        phase.swe_skills.forEach(skill => {
          if (skill.toLowerCase().includes(query)) {
            matches++;
            createSearchMatchItem(searchList, `Phase ${phaseId} SWE`, `#phase-${phaseId}`, skill);
          }
        });
      }
      if (phase.security_angle) {
        phase.security_angle.forEach(sec => {
          if (sec.toLowerCase().includes(query)) {
            matches++;
            createSearchMatchItem(searchList, `Phase ${phaseId} Sec`, `#phase-${phaseId}`, sec);
          }
        });
      }
      if (phase.code_patterns) {
        phase.code_patterns.forEach(pat => {
          if (pat.name.toLowerCase().includes(query) || pat.code.toLowerCase().includes(query)) {
            matches++;
            createSearchMatchItem(searchList, `Phase ${phaseId} Code`, `#phase-${phaseId}`, `<strong>${pat.name}</strong>`);
          }
        });
      }
    });

    // Search video hub courses and lectures
    CURRICULUM_DATA.courses.forEach(course => {
      course.lectures.forEach(l => {
        if (l.title.toLowerCase().includes(query)) {
          matches++;
          const checkKey = getVideoCheckId(l.videoId);
          const row = document.createElement('div');
          row.className = 'checklist-item';
          row.innerHTML = `
            <span class="nav-item-badge" style="margin-top: 2px; background: rgba(189,0,255,0.1); color: var(--color-secondary);">Lecture</span>
            <div class="checklist-text"><strong>${course.title.split(' (')[0]}</strong>: ${l.title}</div>
            <i class="fa-solid fa-play" style="color: var(--color-primary); margin-top: 4px;"></i>
          `;
          row.addEventListener('click', () => {
            window.location.hash = `#courses-${course.id}`;
            setTimeout(() => playVideo(l.videoId, `${l.title} — ${course.title}`, checkKey), 100);
          });
          searchList.appendChild(row);
        }
      });
    });

    if (matches === 0) {
      searchList.innerHTML = '<div style="color: var(--text-muted); font-size: 0.8rem; padding: 8px;">No matching targets found.</div>';
    }
  });
}

function createSearchMatchItem(container, categoryTag, hashTarget, textContent) {
  const item = document.createElement('div');
  item.className = 'checklist-item';
  item.innerHTML = `
    <span class="nav-item-badge" style="margin-top: 2px;">${categoryTag}</span>
    <div class="checklist-text">${formatMarkdownText(textContent)}</div>
    <i class="fa-solid fa-chevron-right" style="color: var(--text-muted); margin-top: 4px;"></i>
  `;
  item.addEventListener('click', () => {
    window.location.hash = hashTarget;
  });
  container.appendChild(item);
}

// ----------------- TEXT FORMATTING HELPERS -----------------

function highlightCpp(code) {
  if (!code) return '';
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  
  html = html.replace(/\b(uint8_t|uint16_t|uint32_t|uint64_t|size_t|FILE|errno|NodeId|Session|FileHandle|YamuxHeader|X25519KeyPair|X3DHBundle|X3DHResult|Transaction|UTXOSet|ValidationResult|OutPoint|Coin|Block|BlockIndex|ChainState|MempoolEntry|MempoolIndex|FeeDensityKey|TokenBucket|SubnetCounter|ChainStep|std|asio|rocksdb|std::pmr|std::chrono|std::array|std::vector|std::span|std::deque|std::unordered_set|std::unordered_map|std::atomic|std::shared_ptr|std::unique_ptr)\b/g, '<span class="token type">$1</span>');
  html = html.replace(/\b(class|struct|explicit|public|private|protected|virtual|override|noexcept|const|constexpr|consteval|template|typename|requires|concept|auto|void|int|double|float|bool|char|throw|try|catch|delete|new|return|for|while|if|else|switch|case|default|namespace|using|inline|operator|co_await|co_yield|co_return|static|mutable|extern|reinterpret_cast|const_cast)\b/g, '<span class="token keyword">$1</span>');
  html = html.replace(/\b(\d+ULL|\d+U|\d+L|\d+)\b/g, '<span class="token number">$1</span>');
  html = html.replace(/("(?:\\.|[^"\\])*")/g, '<span class="token string">$1</span>');
  html = html.replace(/(\/\/.*)/g, '<span class="token comment">$1</span>');
  html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="token comment">$1</span>');
  return html;
}

function formatMarkdownParagraphs(text) {
  if (!text) return '';
  return text.split('\n\n')
    .map(p => {
      if (p.trim().startsWith('```')) {
        const clean = p.replace(/```[a-z]*\n/g, '').replace(/```/g, '').trim();
        return `<pre class="code-editor-box" style="margin: 12px 0; border-radius: 6px; border: 1px solid var(--border-color);"><code>${clean}</code></pre>`;
      }
      if (p.trim().startsWith('>')) {
        const clean = p.replace(/^>\s*/gm, '').trim();
        return `<blockquote style="border-left: 3px solid var(--color-primary); padding-left: 12px; margin: 12px 0; color: var(--text-muted); font-style: italic; font-size: 0.9rem;">${formatMarkdownText(clean)}</blockquote>`;
      }
      return `<p class="phase-intro-text">${formatMarkdownText(p)}</p>`;
    })
    .join('');
}

function formatMarkdownText(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: var(--color-primary); text-decoration: none;">$1</a>');
}

function formatPrereqHtml(text) {
  if (!text) return '';
  const sections = text.split('**');
  let html = '';
  sections.forEach(sec => {
    const trimmed = sec.trim();
    if (!trimmed) return;
    
    if (trimmed.startsWith('Books to read') || trimmed.startsWith('Concepts to confirm')) {
      html += `<h4 style="margin: 16px 0 8px; color: #fff; font-size: 0.9rem;">${trimmed}</h4>`;
    } else {
      const items = parseListItemsFromString(trimmed);
      html += '<ul style="list-style-type: square; padding-left: 20px; display: flex; flex-direction: column; gap: 6px;">';
      items.forEach(it => {
        html += `<li style="font-size: 0.85rem; color: #c8cbd0;">${formatMarkdownText(it)}</li>`;
      });
      html += '</ul>';
    }
  });
  return html;
}

function parseListItemsFromString(text) {
  return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.startsWith('-') || line.startsWith('*'))
    .map(line => line.replace(/^[-\*]\s+/, ''));
}

function calculateLineMatchingScore(typed, target) {
  const typedLines = typed.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const targetLines = target.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  if (targetLines.length === 0) return { percent: 0, matched: 0, total: 0 };
  
  let matchCount = 0;
  for (let i = 0; i < Math.min(typedLines.length, targetLines.length); i++) {
    if (typedLines[i].replace(/\s/g, '') === targetLines[i].replace(/\s/g, '')) {
      matchCount++;
    }
  }
  
  const pct = Math.round((matchCount / targetLines.length) * 100);
  return {
    percent: pct,
    matched: matchCount,
    total: targetLines.length
  };
}
