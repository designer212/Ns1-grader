    document.addEventListener('DOMContentLoaded', () => {
      'use strict';

      // ---------- 1. Right-Click Disabler ----------
      document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showToast("Nyasatech1 says, we don't do that here.");
      });

      // ---------- 3. Constants ----------
      let mode = 'secondary';
      const isPrimary = () => mode === 'primary';

      const isLower = () => ['Standard 1', 'Standard 2', 'Standard 3'].includes(meta.formName);
      let editExtraKeys = []; // keeps an edited student's marks visible even if the subject was unticked
      const offeredKeys = (form) => (meta.subjects || {})[form] || SECONDARY_SUBJECTS.map((x) => x.key);
      const activeSubjects = () => {
        if (isPrimary()) return isLower() ? SUBJECTS_STD_1_TO_3 : SUBJECTS_STD_4_TO_8;
        const keys = offeredKeys(meta.formName);
        return SECONDARY_SUBJECTS.filter((x) => keys.includes(x.key) || editExtraKeys.includes(x.key));
      };
      const tieLabel = () => isLower() ? 'English + Mathematics' : 'English + Mathematics + Primary Science';

      // Default minimum marks for Grades 1 through 8 (below g8 is Grade 9 Fail)

      // ---------- 4. State ----------
      let studentsByForm = {};
      let meta = {
        formName: 'Form 4',
        term: 'Term 1',
        year: '2026',
        schoolName: 'My School',
        districtZone: '',
        teacherName: '',
        theme: 'light',
        accentColor: '#0f766e',
        cutoffs: { ...DEFAULT_CUTOFFS },
        seenTutorial: false
      };
      let proPassActive = false;
      let tutorialStep = 0;
      let modalConfirmCallback = null;
      let toastTimer = null;

      // ---------- 5. DOM Helpers ----------
      const el = (id) => document.getElementById(id);
      const els = {
        landingScreen: el('landingScreen'),
        chooseSecondaryBtn: el('chooseSecondaryBtn'),
        choosePrimaryBtn: el('choosePrimaryBtn'),
        landingWhatsappBtn: el('landingWhatsappBtn'),
        landingFacebookBtn: el('landingFacebookBtn'),
        landingEmailBtn: el('landingEmailBtn'),
        landingPrivacyLink: el('landingPrivacyLink'),
        landingTermsLink: el('landingTermsLink'),
        appShell: el('appShell'),
        headerSchoolName: el('headerSchoolName'),
        headerFormBadge: el('headerFormBadge'),
        headerProBadge: el('headerProBadge'),
        headerSubtitle: el('headerSubtitle'),
        quickEditSchoolBtn: el('quickEditSchoolBtn'),
        openMenuBtn: el('openMenuBtn'),
        closeMenuBtn: el('closeMenuBtn'),
        menuBackdrop: el('menuBackdrop'),
        menuDrawer: el('menuDrawer'),
        drawerSchoolName: el('drawerSchoolName'),
        drawerTeacherLabel: el('drawerTeacherLabel'),
        drawerProStatus: el('drawerProStatus'),
        drawerStudentCount: el('drawerStudentCount'),
        menuUnlockProBtn: el('menuUnlockProBtn'),
        menuSwitchSchoolBtn: el('menuSwitchSchoolBtn'),
        menuHomeBtn: el('menuHomeBtn'),
        menuStudentsBtn: el('menuStudentsBtn'),
        menuProfileBtn: el('menuProfileBtn'),
        menuExportPdfBtn: el('menuExportPdfBtn'),
        menuExportExcelBtn: el('menuExportExcelBtn'),
        menuExportWordBtn: el('menuExportWordBtn'),
        excelProTag: el('excelProTag'),
        wordProTag: el('wordProTag'),
        installBtn: el('installBtn'),
        menuTutorialBtn: el('menuTutorialBtn'),
        menuPrivacyBtn: el('menuPrivacyBtn'),
        menuTermsBtn: el('menuTermsBtn'),
        drawerEmailBtn: el('drawerEmailBtn'),
        drawerWhatsappBtn: el('drawerWhatsappBtn'),
        drawerFacebookBtn: el('drawerFacebookBtn'),
        formHint: el('formHint'), formSelectLabel: el('formSelectLabel'), markColumnLabel: el('markColumnLabel'),
        previewTitle: el('previewTitle'), previewScoreLabel: el('previewScoreLabel'), previewMax: el('previewMax'),
        previewBadgeLabel: el('previewBadgeLabel'), stat2Label: el('stat2Label'), stat3Label: el('stat3Label'),
        stat4Label: el('stat4Label'), rankNote: el('rankNote'), resultsTableHead: el('resultsTableHead'),
        previewDocBadge: el('previewDocBadge'), cutoffsSection: el('cutoffsSection'),
        ns1Watermark: el('ns1Watermark'),
        viewEnter: el('viewEnter'),
        viewStudents: el('viewStudents'),
        viewProfile: el('viewProfile'),
        formHeading: el('formHeading'),
        formSelect: el('formSelect'),
        gradeForm: el('gradeForm'),
        editingStudentId: el('editingStudentId'),
        firstName: el('firstName'),
        surname: el('surname'),
        subjectsContainer: el('subjectsContainer'),
        previewPoints: el('previewPoints'),
        previewStatusLine: el('previewStatusLine'),
        previewStatusBadge: el('previewStatusBadge'),
        previewBest6Chips: el('previewBest6Chips'),
        saveBtnText: el('saveBtnText'),
        clearFormBtn: el('clearFormBtn'),
        statTotalStudents: el('statTotalStudents'),
        statPassingCount: el('statPassingCount'),
        statBestPoints: el('statBestPoints'),
        statAvgPoints: el('statAvgPoints'),
        resultsFormLabel: el('resultsFormLabel'),
        searchInput: el('searchInput'),
        clearAllBtn: el('clearAllBtn'),
        resultsTableBody: el('resultsTableBody'),
        emptyState: el('emptyState'),
        studentsPageFormLabel: el('studentsPageFormLabel'),
        studentsSearchInput: el('studentsSearchInput'),
        studentsCardsGrid: el('studentsCardsGrid'),
        studentsEmptyState: el('studentsEmptyState'),
        backToEntryFromStudentsBtn: el('backToEntryFromStudentsBtn'),
        backToEntryFromProfileBtn: el('backToEntryFromProfileBtn'),
        profileSchoolName: el('profileSchoolName'),
        profileDistrictZone: el('profileDistrictZone'),
        profileTeacherName: el('profileTeacherName'),
        profileTermSelect: el('profileTermSelect'),
        profileYearInput: el('profileYearInput'),
        saveProfileBtn: el('saveProfileBtn'),
        previewDocSchoolName: el('previewDocSchoolName'),
        previewDocMeta: el('previewDocMeta'),
        themeToggleBtn: el('themeToggleBtn'),
        themeToggleKnob: el('themeToggleKnob'),
        cutoffsGrid: el('cutoffsGrid'),
        resetCutoffsBtn: el('resetCutoffsBtn'),
        customColorPicker: el('customColorPicker'),
        applyCustomColorBtn: el('applyCustomColorBtn'),
        customColorProBadge: el('customColorProBadge'),
        modalOverlay: el('modalOverlay'),
        modalTitle: el('modalTitle'),
        modalMessage: el('modalMessage'),
        modalCancelBtn: el('modalCancelBtn'),
        modalConfirmBtn: el('modalConfirmBtn'),
        proModalOverlay: el('proModalOverlay'),
        closeProModalBtn: el('closeProModalBtn'),
        privacyModalOverlay: el('privacyModalOverlay'),
        closePrivacyModalBtn: el('closePrivacyModalBtn'),
        privacyOkBtn: el('privacyOkBtn'),
        termsModalOverlay: el('termsModalOverlay'),
        closeTermsModalBtn: el('closeTermsModalBtn'),
        termsOkBtn: el('termsOkBtn'),
        tutorialModalOverlay: el('tutorialModalOverlay'),
        tutorialStepBadge: el('tutorialStepBadge'),
        tutorialTitle: el('tutorialTitle'),
        tutorialBody: el('tutorialBody'),
        tutorialPrevBtn: el('tutorialPrevBtn'),
        tutorialNextBtn: el('tutorialNextBtn'),
        closeTutorialBtn: el('closeTutorialBtn'),
        toast: el('toast'),
        toastText: el('toastText')
      };

      // ---------- 6. Utility & Storage ----------
      function showToast(message) {
        els.toastText.textContent = message;
        els.toast.classList.remove('hidden', 'toast-enter');
        void els.toast.offsetWidth;
        els.toast.classList.add('toast-enter');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2800);
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function cryptoId() {
        return 'sec_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
      }

      function openSocialPlaceholder(label, url) {
        showToast(label);
        try {
          if (url) window.open(url, '_blank', 'noopener,noreferrer');
        } catch (err) {
          console.warn('Could not open window:', err);
        }
      }

      function getCurrentStudents() {
        if (!Array.isArray(studentsByForm[meta.formName])) {
          studentsByForm[meta.formName] = [];
        }
        return studentsByForm[meta.formName];
      }

      function freshMeta() {
        return { formName: isPrimary() ? 'Standard 8' : 'Form 4', term: 'Term 1', year: '2026', schoolName: 'My School',
          districtZone: '', teacherName: '', logo: null, logoPos: 'left', subjects: {}, orientation: isPrimary() ? 'portrait' : 'landscape', theme: 'light', accentColor: '#0f766e',
          cutoffs: { ...DEFAULT_CUTOFFS }, seenTutorial: false };
      }

      function loadData() {
        studentsByForm = {};
        meta = freshMeta();
        try {
          const students = JSON.parse(localStorage.getItem(STORAGE[mode].students));
          if (students && typeof students === 'object') studentsByForm = students;
          const saved = JSON.parse(localStorage.getItem(STORAGE[mode].meta));
          if (saved && typeof saved === 'object') {
            meta = { ...meta, ...saved, cutoffs: { ...DEFAULT_CUTOFFS, ...(saved.cutoffs || {}) } };
            if (isPrimary() && saved.className) meta.formName = saved.className;
            if (/^NS1 (Primary|Secondary) School$/.test(meta.schoolName)) meta.schoolName = 'My School';
          }
        } catch (err) {
          console.warn('localStorage load failed:', err);
        }

        const classes = isPrimary() ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `Standard ${n}`) : [1, 2, 3, 4].map((n) => `Form ${n}`);
        els.formSelect.innerHTML = classes.map((c) => `<option value="${c}">${c}</option>`).join('');
        els.formSelect.value = meta.formName;
        els.profileSchoolName.value = meta.schoolName;
        els.profileDistrictZone.value = meta.districtZone || '';
        els.profileTeacherName.value = meta.teacherName || '';
        els.profileTermSelect.value = meta.term;
        els.profileYearInput.value = meta.year;
        const palettes = Array.from(document.querySelectorAll('.palette-btn'), (b) => b.dataset.palette);
        if (!palettes.includes(meta.accentColor)) meta.accentColor = '#0f766e';
        els.customColorPicker.value = meta.accentColor;
        applyTheme();
        applyAccentColor(meta.accentColor, false);
        renderCutoffsEditor();
        applyModeUI();
        renderLogo();
        syncUIState();
      }

      function renderOrientation() {
        document.querySelectorAll('.orient-btn').forEach((b) => {
          const on = b.dataset.orient === meta.orientation;
          b.classList.toggle('accent-bg', on);
          b.setAttribute('aria-pressed', String(on));
        });
      }

      function renderChecklist(form) {
        const keys = offeredKeys(form);
        el('subjectsChecklist').innerHTML = SECONDARY_SUBJECTS.map((x) => `
          <label class="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-800 cursor-pointer">
            <input type="checkbox" value="${x.key}" ${x.compulsory || keys.includes(x.key) ? 'checked' : ''} ${x.compulsory ? 'disabled' : ''} class="w-4 h-4" />
            ${x.label}${x.compulsory ? ' (compulsory)' : ''}
          </label>`).join('');
      }

      function openSubjects() {
        closeMenu();
        el('subjectsFormSelect').value = meta.formName;
        renderChecklist(meta.formName);
        el('subjectsModal').classList.remove('hidden');
      }

      function saveSubjects() {
        const form = el('subjectsFormSelect').value;
        const keys = Array.from(document.querySelectorAll('#subjectsChecklist input:checked'), (i) => i.value);
        if (keys.length < 6) { showToast('Tick at least 6 subjects, including English.'); return; }
        const typed = readFormMarks();
        meta.subjects = { ...meta.subjects, [form]: keys };
        saveMeta();
        renderSubjectsForm();
        Object.entries(typed).forEach(([key, value]) => {
          const input = el(`mark_${key}`);
          if (input) input.value = value;
        });
        updateLivePreview();
        el('subjectsModal').classList.add('hidden');
        showToast(`Subjects saved for ${form}.`);
      }

      function applyModeUI() {
        const p = isPrimary();
        els.formHeading.textContent = p ? 'Enter Student Grades' : 'Enter Student Marks (MSCE)';
        els.formHint.textContent = p ? 'All 6 subjects, marks 0–100.' : 'Leave blank any subject a student does not take. Best 6 = English + 5 lowest-point subjects.';
        els.formSelectLabel.textContent = p ? 'Standard:' : 'Form:';
        els.markColumnLabel.textContent = p ? 'Mark (0–100)' : 'Mark (0–100) & Grade';
        els.previewTitle.textContent = p ? 'Live Score Preview' : 'Live MSCE Best 6 Preview';
        els.previewScoreLabel.textContent = p ? 'Total' : 'Points';
        els.previewMax.textContent = p ? '/600' : '/54';
        els.previewBadgeLabel.textContent = p ? 'Average' : 'Status';
        els.stat2Label.textContent = p ? 'Class Average' : 'Passing Students';
        els.stat3Label.textContent = p ? 'Highest Score' : 'Best Points';
        els.stat4Label.textContent = p ? 'Lowest Score' : 'Average Points';
        els.previewDocBadge.textContent = p ? 'Report' : 'MSCE';
        els.cutoffsSection.classList.toggle('hidden', p);
        el('menuSubjectsBtn').classList.toggle('hidden', p);
        renderOrientation();
      }

      function saveStudents() {
        try {
          localStorage.setItem(STORAGE[mode].students, JSON.stringify(studentsByForm));
        } catch (err) {
          showToast('Storage error: could not save student.');
        }
      }

      function saveMeta() {
        try {
          localStorage.setItem(STORAGE[mode].meta, JSON.stringify(isPrimary() ? { ...meta, className: meta.formName } : meta));
        } catch (err) {
          console.warn('Could not save settings:', err);
        }
      }

      function renderLogo() {
        const has = Boolean(meta.logo);
        el('logoPreviewBox').classList.toggle('hidden', !has);
        if (has) el('logoPreview').src = meta.logo.data;
        el('logoPreviewRow').style.justifyContent = { left: 'flex-start', center: 'center', right: 'flex-end' }[meta.logoPos];
        document.querySelectorAll('.logo-pos-btn').forEach((b) => {
          const on = b.dataset.logoPos === meta.logoPos;
          b.classList.toggle('accent-bg', on);
          b.classList.toggle('border-slate-300', !on);
          b.setAttribute('aria-pressed', String(on));
        });
      }

      // Shrinks the picture first so it fits easily in localStorage.
      function loadLogo(file) {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, 300 / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          const previous = meta.logo;
          meta.logo = { data: canvas.toDataURL('image/png'), w: canvas.width, h: canvas.height };
          try {
            localStorage.setItem(STORAGE[mode].meta, JSON.stringify(isPrimary() ? { ...meta, className: meta.formName } : meta));
            showToast('Logo saved.');
          } catch (err) {
            meta.logo = previous;
            showToast('Not enough storage for this logo.');
          }
          renderLogo();
        };
        img.onerror = () => { URL.revokeObjectURL(url); showToast('That file is not a readable picture.'); };
        img.src = url;
      }

      function applyTheme() {
        const isDark = meta.theme === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        els.themeToggleBtn.setAttribute('aria-checked', String(isDark));
        els.themeToggleBtn.className = isDark
          ? 'w-12 h-7 rounded-full accent-bg p-1 transition flex items-center cursor-pointer'
          : 'w-12 h-7 rounded-full bg-slate-300 p-1 transition flex items-center cursor-pointer';
        els.themeToggleKnob.style.transform = isDark ? 'translateX(20px)' : 'translateX(0px)';
      }

      function applyAccentColor(hex, shouldSave = true) {
        if (!hex) return;
        document.documentElement.style.setProperty('--accent', hex);
        meta.accentColor = hex;
        if (shouldSave) saveMeta();
      }

      function syncUIState() {
        const school = (meta.schoolName || '').trim() || 'My School';
        const isPro = proPassActive && navigator.onLine;
        const zonePart = meta.districtZone ? ` • ${meta.districtZone}` : '';
        const teacherPart = meta.teacherName ? ` • ${meta.teacherName}` : '';

        els.headerSchoolName.textContent = school;
        els.drawerSchoolName.textContent = school;
        els.drawerTeacherLabel.textContent = meta.teacherName ? `Teacher: ${meta.teacherName}` : (isPrimary() ? 'Menu & Settings' : 'MSCE Points Menu');
        els.headerFormBadge.textContent = meta.formName;
        els.headerSubtitle.textContent = `${meta.term} • ${meta.year}${zonePart} • ${navigator.onLine ? 'Online' : 'Offline Ready'}`;
        els.previewDocSchoolName.textContent = school;
        els.previewDocMeta.textContent = `${meta.formName} • ${meta.term} • ${meta.year}${zonePart}${teacherPart}`;
        els.resultsFormLabel.textContent = meta.formName;
        els.studentsPageFormLabel.textContent = meta.formName;
        els.rankNote.textContent = isPrimary()
          ? `Highest total first. Equal totals broken by ${tieLabel()}.`
          : 'Passing students first, then lowest points (6 = best). Equal points broken by highest Best 6 raw total.';

        els.ns1Watermark.classList.toggle('hidden', isPro);
        els.headerProBadge.classList.toggle('hidden', !isPro);
        els.drawerProStatus.textContent = isPro ? 'Active' : 'Soon';
        els.excelProTag.textContent = isPro ? 'Unlocked' : 'Soon';
        els.wordProTag.textContent = isPro ? 'Unlocked' : 'Soon';
        els.customColorProBadge.textContent = isPro ? 'Unlocked' : 'Soon';
      }

      function consumeSingleDocPass(message) {
        if (!proPassActive) return;
        proPassActive = false;
        syncUIState();
        showToast(message || 'Single-document K500 Pro Pass completed.');
      }

      // ---------- 7. MSCE 1–9 Grading & Best 6 Engine ----------
      function markToGrade(mark) {
        const c = meta.cutoffs || DEFAULT_CUTOFFS;
        const m = Number(mark);
        if (m >= Number(c[1])) return 1;
        if (m >= Number(c[2])) return 2;
        if (m >= Number(c[3])) return 3;
        if (m >= Number(c[4])) return 4;
        if (m >= Number(c[5])) return 5;
        if (m >= Number(c[6])) return 6;
        if (m >= Number(c[7])) return 7;
        if (m >= Number(c[8])) return 8;
        return 9;
      }

      function gradeBadgeClasses(grade) {
        if (grade <= 2) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
        if (grade <= 6) return 'bg-teal-100 text-teal-800 border-teal-200';
        if (grade <= 8) return 'bg-amber-100 text-amber-800 border-amber-200';
        return 'bg-rose-100 text-rose-800 border-rose-200';
      }

      function evaluateStudent(marksObj) {
        const entered = [];
        SECONDARY_SUBJECTS.forEach((subj) => {
          const rawVal = marksObj[subj.key];
          if (rawVal === '' || rawVal === null || rawVal === undefined) return;
          const num = Number(rawVal);
          if (!Number.isFinite(num)) return;
          const clean = Math.min(100, Math.max(0, Math.round(num)));
          entered.push({
            key: subj.key,
            label: subj.label,
            short: subj.short,
            mark: clean,
            grade: markToGrade(clean),
            compulsory: Boolean(subj.compulsory)
          });
        });

        const englishEntry = entered.find((e) => e.key === 'english') || null;
        const others = entered
          .filter((e) => e.key !== 'english')
          .sort((a, b) => {
            if (a.grade !== b.grade) return a.grade - b.grade; // lowest grade point first
            return b.mark - a.mark; // higher raw mark first
          });

        const bestOthers = others.slice(0, 5);
        const best6 = englishEntry ? [englishEntry, ...bestOthers] : bestOthers;
        const hasEnoughSubjects = Boolean(englishEntry && best6.length === 6);
        // Award rule: English passed, and either 6 passes with 1+ credit, or 5 passes with 3+ credits.
        const passes = best6.filter((x) => x.grade <= 8).length;
        const credits = best6.filter((x) => x.grade <= 6).length;
        const awarded = Boolean(englishEntry && englishEntry.grade <= 8 && ((passes === 6 && credits >= 1) || (passes >= 5 && credits >= 3)));
        const totalPoints = best6.reduce((sum, s) => sum + s.grade, 0);
        const best6RawTotal = best6.reduce((sum, s) => sum + s.mark, 0);

        let status = 'Incomplete';
        let isPassing = false;
        let statusClass = 'bg-slate-200 text-slate-700';

        if (!englishEntry || best6.length < 6) {
          status = !englishEntry ? 'No English' : 'Incomplete';
          statusClass = 'bg-slate-200 text-slate-700';
        } else if (!awarded) {
          status = 'Fail';
          statusClass = 'bg-rose-100 text-rose-800 border border-rose-200';
        } else if (totalPoints <= 12) {
          status = 'Distinction';
          isPassing = true;
          statusClass = 'bg-emerald-100 text-emerald-800 border border-emerald-200';
        } else if (totalPoints <= 36) {
          status = 'Credit';
          isPassing = true;
          statusClass = 'bg-teal-100 text-teal-800 border border-teal-200';
        } else {
          status = 'Pass';
          isPassing = true;
          statusClass = 'bg-amber-100 text-amber-800 border border-amber-200';
        }

        return {
          entered,
          best6,
          best6Keys: new Set(best6.map((s) => s.key)),
          totalPoints: hasEnoughSubjects ? totalPoints : null,
          best6RawTotal,
          status,
          statusClass,
          isPassing,
          hasEnoughSubjects
        };
      }

      function computeMetrics(student) {
        const subjects = activeSubjects();
        let total = 0;
        let tieBreaker = 0;
        subjects.forEach((subj) => {
          const val = Number((student.marks || {})[subj.key]) || 0;
          total += val;
          if (subj.tieBreaker) tieBreaker += val;
        });
        return { ...student, total, average: total / subjects.length, tieBreaker };
      }

      function rankPrimary() {
        const list = getCurrentStudents().map(computeMetrics).sort((a, b) =>
          b.total - a.total || b.tieBreaker - a.tieBreaker ||
          `${a.firstName} ${a.surname}`.localeCompare(`${b.firstName} ${b.surname}`));
        list.forEach((x, i) => {
          const prev = list[i - 1];
          x.position = prev && prev.total === x.total && prev.tieBreaker === x.tieBreaker ? prev.position : i + 1;
          x.isTieBreak = list.filter((o) => o.total === x.total).length > 1;
        });
        return list;
      }

      function getRankedStudents() {
        if (isPrimary()) return rankPrimary();
        const enriched = getCurrentStudents().map((student) => ({
          ...student,
          eval: evaluateStudent(student.marks || {})
        }));

        enriched.sort((a, b) => {
          // 1. Passing students always rank before failing/incomplete students
          if (a.eval.isPassing !== b.eval.isPassing) return a.eval.isPassing ? -1 : 1;

          // 2. Complete records rank before incomplete records
          if (a.eval.hasEnoughSubjects !== b.eval.hasEnoughSubjects) return a.eval.hasEnoughSubjects ? -1 : 1;

          // 3. Lower Total Points ranks higher
          const ap = a.eval.totalPoints ?? 999;
          const bp = b.eval.totalPoints ?? 999;
          if (ap !== bp) return ap - bp;

          // 4. Tie-breaker: higher Best 6 raw total marks ranks higher
          if (b.eval.best6RawTotal !== a.eval.best6RawTotal) return b.eval.best6RawTotal - a.eval.best6RawTotal;

          return `${a.firstName} ${a.surname}`.localeCompare(`${b.firstName} ${b.surname}`);
        });

        const pointsCounts = {};
        enriched.forEach((s) => {
          if (s.eval.totalPoints !== null) {
            const k = `${s.eval.isPassing ? 'P' : 'F'}_${s.eval.totalPoints}`;
            pointsCounts[k] = (pointsCounts[k] || 0) + 1;
          }
        });

        let currentRank = 0;
        for (let i = 0; i < enriched.length; i++) {
          const s = enriched[i];
          const k = `${s.eval.isPassing ? 'P' : 'F'}_${s.eval.totalPoints}`;
          s.isTieBreak = s.eval.totalPoints !== null && pointsCounts[k] > 1;

          if (
            i > 0 &&
            s.eval.isPassing === enriched[i - 1].eval.isPassing &&
            s.eval.totalPoints === enriched[i - 1].eval.totalPoints &&
            s.eval.best6RawTotal === enriched[i - 1].eval.best6RawTotal
          ) {
            s.position = enriched[i - 1].position;
          } else {
            currentRank = i + 1;
            s.position = currentRank;
          }
        }
        return enriched;
      }

      // ---------- 8. UI Renderers ----------
      function renderSubjectsForm() {
        els.subjectsContainer.innerHTML = '';
        activeSubjects().forEach((subj, idx) => {
          const row = document.createElement('div');
          row.className = 'flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-slate-50 transition';
          row.innerHTML = `
            <label for="mark_${subj.key}" class="flex items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer flex-1 min-w-0">
              <span class="text-xs font-bold text-slate-400 w-5 shrink-0">${idx + 1}.</span>
              <span class="truncate">${subj.label}</span>
              ${subj.compulsory ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200 shrink-0">Compulsory</span>' : ''}
            </label>
            <div class="flex items-center gap-2 shrink-0">
              <span id="gradeBadge_${subj.key}" class="${isPrimary() ? 'hidden ' : ''}w-9 h-7 inline-flex items-center justify-center rounded-lg text-xs font-bold bg-slate-100 text-slate-400 border border-slate-200">—</span>
              <input
                id="mark_${subj.key}"
                name="${subj.key}"
                type="number"
                inputmode="numeric"
                min="0"
                max="100"
                step="1"
                placeholder="—"
                class="mark-input w-20 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-right text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          `;
          els.subjectsContainer.appendChild(row);
        });

        document.querySelectorAll('.mark-input').forEach((input) => {
          input.addEventListener('input', () => {
            if (input.value !== '') {
              const num = Number(input.value);
              if (num > 100) input.value = 100;
              if (num < 0) input.value = 0;
            }
            updateLivePreview();
          });
        });

        updateLivePreview();
      }

      function readFormMarks() {
        const marks = {};
        activeSubjects().forEach((subj) => {
          const input = document.getElementById(`mark_${subj.key}`);
          if (input && input.value.trim() !== '') {
            marks[subj.key] = Math.min(100, Math.max(0, Number(input.value) || 0));
          }
        });
        return marks;
      }

      function updateLivePreview() {
        const marks = readFormMarks();
        if (isPrimary()) {
          const m = computeMetrics({ marks });
          els.previewPoints.textContent = m.total;
          els.previewStatusBadge.textContent = `${m.average.toFixed(1)}%`;
          els.previewStatusBadge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-slate-800';
          els.previewStatusLine.textContent = `Tie-breaker (${tieLabel()}): ${m.tieBreaker} / ${isLower() ? 200 : 300}`;
          els.previewBest6Chips.innerHTML = '';
          return;
        }
        const ev = evaluateStudent(marks);

        SECONDARY_SUBJECTS.forEach((subj) => {
          const badge = document.getElementById(`gradeBadge_${subj.key}`);
          if (!badge) return;
          if (marks[subj.key] === undefined) {
            badge.textContent = '—';
            badge.className = 'w-9 h-7 inline-flex items-center justify-center rounded-lg text-xs font-bold bg-slate-100 text-slate-400 border border-slate-200';
          } else {
            const g = markToGrade(marks[subj.key]);
            badge.textContent = g;
            badge.className = `w-9 h-7 inline-flex items-center justify-center rounded-lg text-xs font-extrabold border ${gradeBadgeClasses(g)}`;
          }
        });

        els.previewPoints.textContent = ev.totalPoints !== null ? ev.totalPoints : '—';
        els.previewStatusBadge.textContent = ev.status;
        els.previewStatusBadge.className = `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${ev.statusClass}`;

        if (!ev.hasEnoughSubjects) {
          els.previewStatusLine.textContent = `Entered ${ev.entered.length} subject(s). ${!marks.english && marks.english !== 0 ? 'English is required.' : 'Need at least 6 subjects.'}`;
        } else {
          els.previewStatusLine.textContent = `Best 6 raw total: ${ev.best6RawTotal} / 600 • Lower points = higher rank.`;
        }

        els.previewBest6Chips.innerHTML = ev.best6.map((s) => `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-slate-800 border border-slate-200">
            ${s.short}: <span class="accent-text">${s.grade}</span>
          </span>
        `).join('');
      }

      function resetForm() {
        els.gradeForm.reset();
        els.editingStudentId.value = '';
        if (editExtraKeys.length) { editExtraKeys = []; renderSubjectsForm(); }
        els.formHeading.textContent = isPrimary() ? 'Enter Student Grades' : 'Enter Student Marks (MSCE)';
        els.saveBtnText.textContent = 'Save Student';
        updateLivePreview();
      }

      function tableHead(titles) {
        return `<tr class="bg-slate-50 surface-subtle border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">${titles.map((t) => `<th class="py-3 px-3 whitespace-nowrap">${t}</th>`).join('')}</tr>`;
      }

      function renderPrimaryResults(ranked) {
        const subjects = activeSubjects();
        const n = ranked.length;
        els.drawerStudentCount.textContent = n;
        els.statTotalStudents.textContent = n;
        els.statPassingCount.textContent = n ? (ranked.reduce((a, x) => a + x.average, 0) / n).toFixed(1) + '%' : '—';
        els.statBestPoints.textContent = n ? ranked[0].total : '—';
        els.statAvgPoints.textContent = n ? ranked[n - 1].total : '—';
        els.resultsTableHead.innerHTML = tableHead(['Pos', 'Student Name', ...subjects.map((x) => x.short), 'Total']);
        const query = els.searchInput.value.trim().toLowerCase();
        const filtered = ranked.filter((x) => `${x.firstName} ${x.surname}`.toLowerCase().includes(query));
        els.emptyState.classList.toggle('hidden', filtered.length > 0);
        els.resultsTableBody.innerHTML = filtered.map((x) => `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3 px-3 font-bold">${x.position}</td>
            <td class="py-3 px-3 font-semibold text-slate-900 whitespace-nowrap">${escapeHtml(x.firstName)} ${escapeHtml(x.surname)}${x.isTieBreak ? ` <span class="text-[10px] font-bold text-amber-700">Tie: ${x.tieBreaker}</span>` : ''}</td>
            ${subjects.map((k) => `<td class="py-3 px-3">${Number(x.marks[k.key]) || 0}</td>`).join('')}
            <td class="py-3 px-3 font-extrabold">${x.total}</td>
          </tr>`).join('');
      }

      function renderResults() {
        const ranked = getRankedStudents();
        if (isPrimary()) { renderPrimaryResults(ranked); return; }
        els.resultsTableHead.innerHTML = tableHead(['Pos', 'Student Name', 'Points', 'Best 6 Breakdown', 'Best 6 Raw', 'Status']);
        els.drawerStudentCount.textContent = ranked.length;
        els.statTotalStudents.textContent = ranked.length;

        const passing = ranked.filter((s) => s.eval.isPassing);
        els.statPassingCount.textContent = passing.length;

        const complete = ranked.filter((s) => s.eval.totalPoints !== null);
        if (complete.length === 0) {
          els.statBestPoints.textContent = '—';
          els.statAvgPoints.textContent = '—';
        } else {
          const best = Math.min(...complete.map((s) => s.eval.totalPoints));
          const avg = complete.reduce((sum, s) => sum + s.eval.totalPoints, 0) / complete.length;
          els.statBestPoints.textContent = best;
          els.statAvgPoints.textContent = avg.toFixed(1);
        }

        const query = els.searchInput.value.trim().toLowerCase();
        const filtered = query
          ? ranked.filter((s) => `${s.firstName} ${s.surname}`.toLowerCase().includes(query))
          : ranked;

        els.resultsTableBody.innerHTML = '';
        if (filtered.length === 0) {
          els.emptyState.classList.remove('hidden');
          return;
        }
        els.emptyState.classList.add('hidden');

        filtered.forEach((student) => {
          const ev = student.eval;
          const tr = document.createElement('tr');
          tr.className = 'hover:bg-slate-50 transition';

          let posBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold bg-slate-100 text-slate-700">${student.position}</span>`;
          if (student.position === 1 && ev.isPassing) posBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-300">1</span>`;
          else if (student.position === 2 && ev.isPassing) posBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold bg-slate-200 text-slate-800">2</span>`;
          else if (student.position === 3 && ev.isPassing) posBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold bg-orange-100 text-orange-800 border border-orange-200">3</span>`;

          const tieBadge = student.isTieBreak
            ? `<span class="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200" title="Tied points resolved by Best 6 raw total">Tie-break</span>`
            : '';

          const breakdown = ev.best6.map((s) => `${s.short}:${s.grade}`).join(' • ') || '—';

          tr.innerHTML = `
            <td class="py-3 px-3 text-center">${posBadge}</td>
            <td class="py-3 px-3 font-semibold text-slate-900 whitespace-nowrap">${escapeHtml(student.firstName)} ${escapeHtml(student.surname)}${tieBadge}</td>
            <td class="py-3 px-3 text-center font-extrabold text-slate-900">${ev.totalPoints !== null ? ev.totalPoints : '—'}</td>
            <td class="py-3 px-3 text-xs text-slate-600">${breakdown}</td>
            <td class="py-3 px-3 text-center font-semibold text-slate-700">${ev.best6RawTotal}</td>
            <td class="py-3 px-3 text-center"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${ev.statusClass}">${ev.status}</span></td>
          `;
          els.resultsTableBody.appendChild(tr);
        });
      }

      function renderStudentsPage() {
        const current = getCurrentStudents();
        const query = els.studentsSearchInput.value.trim().toLowerCase();
        const filtered = query
          ? current.filter((s) => `${s.firstName} ${s.surname}`.toLowerCase().includes(query))
          : current;

        els.studentsCardsGrid.innerHTML = '';
        if (filtered.length === 0) {
          els.studentsEmptyState.classList.remove('hidden');
          return;
        }
        els.studentsEmptyState.classList.add('hidden');

        filtered.forEach((student) => {
          const ev = evaluateStudent(student.marks || {});
          const m = computeMetrics(student);
          const summary = isPrimary()
            ? `Total: <strong>${m.total}/600</strong> • Avg: <strong>${m.average.toFixed(1)}%</strong>`
            : `Points: <strong>${ev.totalPoints !== null ? ev.totalPoints : '—'}</strong> • Status: <strong>${ev.status}</strong>`;
          const card = document.createElement('div');
          card.className = 'bg-white surface-card rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center justify-between gap-3';
          card.innerHTML = `
            <div class="min-w-0">
              <h3 class="text-sm font-bold text-slate-900 truncate">${escapeHtml(student.firstName)} ${escapeHtml(student.surname)}</h3>
              <p class="text-xs text-slate-500 mt-0.5">${summary}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button data-edit-id="${student.id}" type="button" class="px-3.5 py-1.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">Edit</button>
              <button data-del-id="${student.id}" type="button" class="px-3.5 py-1.5 rounded-full border border-rose-200 bg-rose-50 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer">Delete</button>
            </div>
          `;
          els.studentsCardsGrid.appendChild(card);
        });

        els.studentsCardsGrid.querySelectorAll('[data-edit-id]').forEach((btn) => {
          btn.addEventListener('click', () => startEditStudent(btn.dataset.editId));
        });
        els.studentsCardsGrid.querySelectorAll('[data-del-id]').forEach((btn) => {
          btn.addEventListener('click', () => confirmDeleteStudent(btn.dataset.delId));
        });
      }

      function renderCutoffsEditor() {
        els.cutoffsGrid.innerHTML = '';
        for (let g = 1; g <= 8; g++) {
          const wrap = document.createElement('div');
          wrap.className = 'bg-white surface-card border border-slate-200 rounded-xl p-2.5 flex items-center justify-between gap-2';
          wrap.innerHTML = `
            <label for="cutoff_${g}" class="text-xs font-bold text-slate-700">
              Grade ${g}
              <span class="block text-[10px] font-normal text-slate-400">${GRADE_LABELS[g]}</span>
            </label>
            <input
              id="cutoff_${g}"
              type="number"
              min="1"
              max="100"
              value="${meta.cutoffs[g]}"
              class="cutoff-input w-14 px-2 py-1 rounded-lg border border-slate-300 text-right text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          `;
          els.cutoffsGrid.appendChild(wrap);
        }

        els.cutoffsGrid.querySelectorAll('.cutoff-input').forEach((input) => {
          input.addEventListener('change', () => {
            const g = Number(input.id.replace('cutoff_', ''));
            const value = Number(input.value);
            const max = g === 1 ? 100 : Number(meta.cutoffs[g - 1]) - 1;
            const min = g === 8 ? 1 : Number(meta.cutoffs[g + 1]) + 1;
            if (!(value >= min && value <= max)) {
              input.value = meta.cutoffs[g];
              showToast(`Grade ${g} must be between ${min} and ${max}.`);
              return;
            }
            meta.cutoffs[g] = value;
            saveMeta();
            updateLivePreview();
            renderResults();
            renderStudentsPage();
            showToast('Updated grade cut-offs');
          });
        });
      }

      // ---------- 9. CRUD Actions ----------
      function startEditStudent(id) {
        const student = getCurrentStudents().find((s) => s.id === id);
        if (!student) return;
        resetForm();
        editExtraKeys = Object.keys(student.marks || {});
        renderSubjectsForm();
        els.editingStudentId.value = student.id;
        els.firstName.value = student.firstName;
        els.surname.value = student.surname;
        activeSubjects().forEach((subj) => {
          const input = document.getElementById(`mark_${subj.key}`);
          if (input && student.marks && student.marks[subj.key] !== undefined) {
            input.value = student.marks[subj.key];
          }
        });
        els.formHeading.textContent = `Edit Student: ${student.firstName} ${student.surname}`;
        els.saveBtnText.textContent = 'Update Student';
        updateLivePreview();
        showView('enter');
        els.firstName.focus();
      }

      function confirmDeleteStudent(id) {
        const current = getCurrentStudents();
        const student = current.find((s) => s.id === id);
        if (!student) return;
        openModal({
          title: 'Delete Student?',
          message: `Remove ${student.firstName} ${student.surname} from ${meta.formName}?`,
          confirmText: 'Delete',
          onConfirm: () => {
            studentsByForm[meta.formName] = current.filter((s) => s.id !== id);
            saveStudents();
            renderResults();
            renderStudentsPage();
            showToast(`Deleted ${student.firstName} ${student.surname}`);
          }
        });
      }

      // ---------- 10. Exports (PDF Free, Excel & Word K500 Pro) ----------
      function getExportTitle() {
        return `${(meta.schoolName || 'My School').trim()} — ${meta.formName} • ${meta.term} • ${meta.year}`;
      }

      function getExportFilename(ext) {
        const slug = meta.formName.toLowerCase().replace(/\s+/g, '_');
        return `ns1_grader_${slug}${isPrimary() ? '' : '_msce'}_${meta.year}.${ext}`;
      }

      function exportTable(ranked) {
        if (isPrimary()) {
          const subjects = activeSubjects();
          return {
            note: `Tie-breaker: ${tieLabel()}`,
            head: ['Pos', 'Student Name', ...subjects.map((x) => x.short), 'Total'],
            body: ranked.map((x) => [x.position, `${x.firstName} ${x.surname}`, ...subjects.map((k) => Number(x.marks[k.key]) || 0), x.total])
          };
        }
        return {
          note: 'MSCE Best 6 Points (Lower is Better)',
          head: ['Pos', 'Student Name', 'Points', 'Best 6 Breakdown', 'Best 6 Raw', 'Status'],
          body: ranked.map((x) => [x.position, `${x.firstName} ${x.surname}`, x.eval.totalPoints ?? '-', x.eval.best6.map((b) => `${b.short}:${b.grade}`).join(', '), x.eval.best6RawTotal, x.eval.status])
        };
      }

      // School name and class, centred. The logo is drawn only once Pro is unlocked.
      function drawPdfHeading(doc, rgb) {
        const width = doc.internal.pageSize.getWidth();
        const logo = proPassActive ? meta.logo : null;
        let top = 30;
        let logoBottom = 0;
        if (logo) {
          const scale = Math.min(90 / logo.w, 54 / logo.h);
          const w = logo.w * scale;
          const h = logo.h * scale;
          const x = { left: 40, center: (width - w) / 2, right: width - 40 - w }[meta.logoPos];
          doc.addImage(logo.data, 'PNG', x, 24, w, h);
          logoBottom = 24 + h;
          if (meta.logoPos === 'center') top = logoBottom + 6;
        }
        doc.setFontSize(18);
        doc.setTextColor(...rgb);
        const name = doc.splitTextToSize((meta.schoolName || '').trim() || 'My School', width - 280);
        doc.text(name, width / 2, top + 16, { align: 'center' });
        const classY = top + 16 + name.length * 21;
        doc.setFontSize(12);
        doc.setTextColor(71, 85, 105);
        doc.text(meta.formName, width / 2, classY, { align: 'center' });
        return Math.max(classY, logoBottom) + 14;
      }

      function exportToPdf() {
        const ranked = getRankedStudents();
        if (ranked.length === 0) { showToast('No student records to export yet.'); return; }
        if (!window.jspdf || !window.jspdf.jsPDF) {
          showToast('PDF library unavailable offline. Connect once to load it.');
          return;
        }
        try {
          const { jsPDF } = window.jspdf;
          const doc = new jsPDF({ orientation: meta.orientation, unit: 'pt', format: 'a4' });
          const t = exportTable(ranked);
          const rgb = [1, 3, 5].map((i) => parseInt(meta.accentColor.slice(i, i + 2), 16));
          const startY = drawPdfHeading(doc, rgb);
          doc.autoTable({
            head: [t.head], body: t.body, startY, theme: 'grid',
            headStyles: { fillColor: rgb, textColor: 255, fontSize: 9, halign: 'center' },
            bodyStyles: { fontSize: 9, halign: 'center' },
            columnStyles: { 1: { halign: 'left', fontStyle: 'bold' } },
            didDrawPage: () => {
              if (proPassActive) return;
              doc.setFontSize(9);
              doc.setTextColor(148, 163, 184);
              doc.text('NS1 grader', doc.internal.pageSize.getWidth() - 95, doc.internal.pageSize.getHeight() - 18);
            }
          });
          doc.save(getExportFilename('pdf'));
          showToast('PDF downloaded!');
        } catch (err) {
          showToast('Could not generate PDF.');
        }
      }

      // Coming soon: locked. proPassActive is never set until real, server-verified payment exists.
      function lockedOrEmpty(ranked) {
        if (!proPassActive) { openProModal(); showToast('Coming soon.'); return true; }
        if (ranked.length === 0) { showToast('No student records to export yet.'); return true; }
        return false;
      }

      function exportToExcel() {
        const ranked = getRankedStudents();
        if (lockedOrEmpty(ranked)) return;
        if (typeof XLSX === 'undefined') { showToast('Excel library unavailable offline.'); return; }
        const t = exportTable(ranked);
        const ws = XLSX.utils.aoa_to_sheet([[meta.schoolName], [meta.formName], [], t.head, ...t.body]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, meta.formName);
        XLSX.writeFile(wb, getExportFilename('xlsx'));
      }

      function exportToWord() {
        const ranked = getRankedStudents();
        if (lockedOrEmpty(ranked)) return;
        const t = exportTable(ranked);
        const size = meta.orientation === 'portrait' ? '595pt 842pt' : '842pt 595pt';
        const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${escapeHtml(c)}</${tag}>`).join('')}</tr>`;
        const html = `<html><head><meta charset="utf-8"><style>@page Page{size:${size};mso-page-orientation:${meta.orientation};}div.Page{page:Page;}body{font-family:Calibri,Arial,sans-serif;text-align:center;}h1{color:${meta.accentColor};}table{width:100%;border-collapse:collapse;}th{background:${meta.accentColor};color:#fff;}th,td{padding:5px;border:1px solid #ccc;}</style></head><body><div class="Page"><h1>${escapeHtml(meta.schoolName)}</h1><p>${escapeHtml(meta.formName)}</p><table>${row(t.head, 'th')}${t.body.map((r) => row(r, 'td')).join('')}</table></div></body></html>`;
        const url = URL.createObjectURL(new Blob(['\ufeff', html], { type: 'application/msword' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = getExportFilename('doc');
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      // ---------- 11. Views, Drawer & Modals ----------
      function openSchool(choice) {
        mode = choice;
        els.searchInput.value = '';
        els.studentsSearchInput.value = '';
        loadData();
        renderSubjectsForm();
        resetForm();
        els.landingScreen.classList.add('hidden');
        els.appShell.classList.remove('hidden');
        showView('enter');
        if (!meta.seenTutorial) openTutorial(0);
      }

      function openLandingScreen() {
        closeMenu();
        els.appShell.classList.add('hidden');
        els.landingScreen.classList.remove('hidden');
      }

      function showView(view) {
        els.viewEnter.classList.toggle('hidden', view !== 'enter');
        els.viewStudents.classList.toggle('hidden', view !== 'students');
        els.viewProfile.classList.toggle('hidden', view !== 'profile');
        if (view === 'enter') renderResults();
        if (view === 'students') renderStudentsPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function openSchoolProfileEditor() {
        showView('profile');
        setTimeout(() => {
          els.profileSchoolName.focus();
          els.profileSchoolName.select();
        }, 60);
      }

      function openMenu() {
        els.menuBackdrop.classList.remove('hidden');
        els.menuDrawer.classList.remove('-translate-x-full');
      }

      function closeMenu() {
        els.menuBackdrop.classList.add('hidden');
        els.menuDrawer.classList.add('-translate-x-full');
      }

      function openModal({ title, message, confirmText = 'Confirm', onConfirm = null, infoOnly = false }) {
        els.modalTitle.textContent = title;
        els.modalMessage.textContent = message;
        els.modalConfirmBtn.textContent = confirmText;
        modalConfirmCallback = onConfirm;
        els.modalCancelBtn.classList.toggle('hidden', infoOnly);
        els.modalConfirmBtn.className = infoOnly
          ? 'px-4 py-2 rounded-xl accent-bg text-xs sm:text-sm font-semibold cursor-pointer'
          : 'px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold cursor-pointer';
        els.modalOverlay.classList.remove('hidden');
      }

      function closeModal() {
        els.modalOverlay.classList.add('hidden');
        modalConfirmCallback = null;
      }

      function openProModal() {
        closeMenu();
        els.proModalOverlay.classList.remove('hidden');
      }

      function openTutorial(step = 0) {
        closeMenu();
        tutorialStep = step;
        const s = (isPrimary() ? PRIMARY_TUTORIAL : TUTORIAL_STEPS)[tutorialStep];
        els.tutorialStepBadge.textContent = `Step ${tutorialStep + 1} of ${TUTORIAL_STEPS.length}`;
        els.tutorialTitle.textContent = s.title;
        els.tutorialBody.textContent = s.body;
        els.tutorialPrevBtn.disabled = tutorialStep === 0;
        els.tutorialPrevBtn.classList.toggle('opacity-40', tutorialStep === 0);
        els.tutorialNextBtn.textContent = tutorialStep === TUTORIAL_STEPS.length - 1 ? 'Finish' : 'Next';
        els.tutorialModalOverlay.classList.remove('hidden');
      }

      // ---------- 12. Event Listeners ----------
      // Landing
      els.chooseSecondaryBtn.addEventListener('click', () => openSchool('secondary'));
      els.choosePrimaryBtn.addEventListener('click', () => openSchool('primary'));

      els.landingWhatsappBtn.addEventListener('click', () => openSocialPlaceholder('Opening WhatsApp', 'https://wa.me/265881199024'));
      els.landingFacebookBtn.addEventListener('click', () => openSocialPlaceholder('Opening Facebook', 'https://www.facebook.com/share/1FopF9fezW/'));
      els.landingEmailBtn.addEventListener('click', () => openSocialPlaceholder(CONTACT_EMAIL ? `Email: ${CONTACT_EMAIL}` : 'Email is coming soon', CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : ''));
      els.landingPrivacyLink.addEventListener('click', () => els.privacyModalOverlay.classList.remove('hidden'));
      els.landingTermsLink.addEventListener('click', () => els.termsModalOverlay.classList.remove('hidden'));

      // Header & Drawer
      els.quickEditSchoolBtn.addEventListener('click', openSchoolProfileEditor);
      els.openMenuBtn.addEventListener('click', openMenu);
      els.closeMenuBtn.addEventListener('click', closeMenu);
      els.menuBackdrop.addEventListener('click', closeMenu);
      els.menuSwitchSchoolBtn.addEventListener('click', openLandingScreen);
      els.menuHomeBtn.addEventListener('click', () => { closeMenu(); showView('enter'); });
      els.menuStudentsBtn.addEventListener('click', () => { closeMenu(); showView('students'); });
      els.menuProfileBtn.addEventListener('click', () => { closeMenu(); openSchoolProfileEditor(); });
      els.backToEntryFromStudentsBtn.addEventListener('click', () => showView('enter'));
      els.backToEntryFromProfileBtn.addEventListener('click', () => showView('enter'));
      els.menuUnlockProBtn.addEventListener('click', openProModal);
      els.menuExportPdfBtn.addEventListener('click', () => { closeMenu(); exportToPdf(); });
      els.menuExportExcelBtn.addEventListener('click', () => { closeMenu(); exportToExcel(); });
      els.menuExportWordBtn.addEventListener('click', () => { closeMenu(); exportToWord(); });
      els.menuTutorialBtn.addEventListener('click', () => openTutorial(0));
      els.menuPrivacyBtn.addEventListener('click', () => { closeMenu(); els.privacyModalOverlay.classList.remove('hidden'); });
      els.menuTermsBtn.addEventListener('click', () => { closeMenu(); els.termsModalOverlay.classList.remove('hidden'); });
      els.drawerEmailBtn.addEventListener('click', () => openSocialPlaceholder(CONTACT_EMAIL ? `Email: ${CONTACT_EMAIL}` : 'Email is coming soon', CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : ''));
      els.drawerWhatsappBtn.addEventListener('click', () => openSocialPlaceholder('Opening WhatsApp', 'https://wa.me/265881199024'));
      els.drawerFacebookBtn.addEventListener('click', () => openSocialPlaceholder('Opening Facebook', 'https://www.facebook.com/share/1FopF9fezW/'));

      // Form Switching & Saving
      els.formSelect.addEventListener('change', () => {
        meta.formName = els.formSelect.value;
        saveMeta();
        syncUIState();
        renderSubjectsForm();
        resetForm();
        renderResults();
        renderStudentsPage();
        showToast(`Switched to ${meta.formName}`);
      });

      els.gradeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const firstName = els.firstName.value.trim();
        const surname = els.surname.value.trim();
        if (!firstName || !surname) {
          showToast('Please enter both First Name and Surname.');
          return;
        }
        const marks = readFormMarks();
        if (Object.keys(marks).length === 0) {
          showToast('Enter at least one subject mark.');
          return;
        }

        const current = getCurrentStudents();
        const editId = els.editingStudentId.value;
        if (editId) {
          const idx = current.findIndex((s) => s.id === editId);
          if (idx !== -1) {
            current[idx] = { ...current[idx], firstName, surname, marks };
            saveStudents();
            renderResults();
            resetForm();
            showToast(`Updated ${firstName} ${surname}`);
            return;
          }
        }

        current.push({ id: cryptoId(), firstName, surname, marks });
        saveStudents();
        renderResults();
        resetForm();
        showToast(`Saved ${firstName} ${surname}!`);
      });

      els.clearFormBtn.addEventListener('click', resetForm);
      els.searchInput.addEventListener('input', renderResults);
      els.studentsSearchInput.addEventListener('input', renderStudentsPage);

      els.clearAllBtn.addEventListener('click', () => {
        const current = getCurrentStudents();
        if (current.length === 0) { showToast('No records to clear.'); return; }
        openModal({
          title: `Clear ${meta.formName}?`,
          message: `Delete all ${current.length} saved student records for ${meta.formName}?`,
          confirmText: 'Clear All',
          onConfirm: () => {
            studentsByForm[meta.formName] = [];
            saveStudents();
            renderResults();
            renderStudentsPage();
            showToast(`Cleared ${meta.formName} data.`);
          }
        });
      });

      // Profile & Settings
      els.profileSchoolName.addEventListener('input', () => { meta.schoolName = els.profileSchoolName.value; saveMeta(); syncUIState(); });
      els.profileDistrictZone.addEventListener('input', () => { meta.districtZone = els.profileDistrictZone.value; saveMeta(); syncUIState(); });
      els.profileTeacherName.addEventListener('input', () => { meta.teacherName = els.profileTeacherName.value; saveMeta(); syncUIState(); });
      els.profileTermSelect.addEventListener('change', () => { meta.term = els.profileTermSelect.value; saveMeta(); syncUIState(); });
      els.profileYearInput.addEventListener('input', () => { meta.year = els.profileYearInput.value; saveMeta(); syncUIState(); });
      els.saveProfileBtn.addEventListener('click', () => {
        meta.schoolName = (els.profileSchoolName.value || '').trim() || 'My School';
        meta.districtZone = (els.profileDistrictZone.value || '').trim();
        meta.teacherName = (els.profileTeacherName.value || '').trim();
        meta.term = els.profileTermSelect.value;
        meta.year = els.profileYearInput.value || '2026';
        els.profileSchoolName.value = meta.schoolName;
        saveMeta();
        syncUIState();
        showToast('School profile saved!');
      });

      els.themeToggleBtn.addEventListener('click', () => {
        meta.theme = meta.theme === 'dark' ? 'light' : 'dark';
        saveMeta();
        applyTheme();
      });

      els.resetCutoffsBtn.addEventListener('click', () => {
        meta.cutoffs = { ...DEFAULT_CUTOFFS };
        saveMeta();
        renderCutoffsEditor();
        updateLivePreview();
        renderResults();
        renderStudentsPage();
        showToast('Reset grade cut-offs to MSCE defaults.');
      });

      document.querySelectorAll('.palette-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyAccentColor(btn.dataset.palette);
          showToast('Document color palette updated!');
        });
      });

      els.applyCustomColorBtn.addEventListener('click', () => {
        if (!proPassActive) { openProModal(); showToast('Coming soon.'); return; }
        applyAccentColor(els.customColorPicker.value, false); // TODO: limit to one document when payment is added
      });

      // Logo
      el('logoInput').addEventListener('change', (e) => {
        if (e.target.files[0]) loadLogo(e.target.files[0]);
        e.target.value = '';
      });
      document.querySelectorAll('.logo-pos-btn').forEach((b) => {
        b.addEventListener('click', () => { meta.logoPos = b.dataset.logoPos; saveMeta(); renderLogo(); });
      });
      el('removeLogoBtn').addEventListener('click', () => { meta.logo = null; saveMeta(); renderLogo(); showToast('Logo removed.'); });

      // Subjects & orientation
      el('menuSubjectsBtn').addEventListener('click', openSubjects);
      el('subjectsFormSelect').addEventListener('change', (e) => renderChecklist(e.target.value));
      el('subjectsCancelBtn').addEventListener('click', () => el('subjectsModal').classList.add('hidden'));
      el('subjectsSaveBtn').addEventListener('click', saveSubjects);
      document.querySelectorAll('.orient-btn').forEach((b) => {
        b.addEventListener('click', () => { meta.orientation = b.dataset.orient; saveMeta(); renderOrientation(); });
      });

      // Modals
      els.modalCancelBtn.addEventListener('click', closeModal);
      els.modalConfirmBtn.addEventListener('click', () => {
        const cb = modalConfirmCallback;
        closeModal();
        if (typeof cb === 'function') cb();
      });
      els.closeProModalBtn.addEventListener('click', () => els.proModalOverlay.classList.add('hidden'));
      els.closePrivacyModalBtn.addEventListener('click', () => els.privacyModalOverlay.classList.add('hidden'));
      els.privacyOkBtn.addEventListener('click', () => els.privacyModalOverlay.classList.add('hidden'));
      els.closeTermsModalBtn.addEventListener('click', () => els.termsModalOverlay.classList.add('hidden'));
      els.termsOkBtn.addEventListener('click', () => els.termsModalOverlay.classList.add('hidden'));

      els.closeTutorialBtn.addEventListener('click', () => { meta.seenTutorial = true; saveMeta(); els.tutorialModalOverlay.classList.add('hidden'); });
      els.tutorialPrevBtn.addEventListener('click', () => { if (tutorialStep > 0) openTutorial(tutorialStep - 1); });
      els.tutorialNextBtn.addEventListener('click', () => {
        if (tutorialStep < TUTORIAL_STEPS.length - 1) openTutorial(tutorialStep + 1);
        else { meta.seenTutorial = true; saveMeta(); els.tutorialModalOverlay.classList.add('hidden'); }
      });

      // PWA Install
      els.installBtn.addEventListener('click', async () => {
        closeMenu();
        const install = window.ns1Install;
        if (window.matchMedia('(display-mode: standalone)').matches) {
          showToast('The app is already installed.');
        } else if (install.prompt) {
          install.prompt.prompt();
          await install.prompt.userChoice;
          install.prompt = null;
        } else {
          openModal({
            title: 'Install NS1 grader',
            message: 'On Android, open this site in Chrome, tap menu (⋮) and choose "Install app". On iPhone Safari: tap Share and choose "Add to Home Screen". On Desktop Chrome/Edge: click the install icon in the address bar.',
            confirmText: 'Got it',
            infoOnly: true
          });
        }
      });

      window.addEventListener('online', syncUIState);
      window.addEventListener('offline', syncUIState);

      // ---------- 13. Init ----------
      // Nothing loads until a school type is chosen on the landing screen.
    });
  
