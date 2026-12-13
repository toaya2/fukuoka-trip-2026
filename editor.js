/* ==========================================================================
   Visual Page Editor (?edit=1) — Click-to-Edit Text & Click-to-Delete Blocks
   Only activates when URL contains ?edit=1 (normal visitors see zero UI).
   ========================================================================== */

(function () {
  const params = new URLSearchParams(window.location.search);
  if (params.get('edit') !== '1') return;

  const EDITOR_ATTR = 'data-ve-ui';
  const DYNAMIC_CONTAINERS = [
    'calendarGrid',
    'timelineList',
    'restaurantGrid',
    'todoStageList',
    'checklistItems'
  ];

  let currentMode = 'text'; // 'text' | 'delete'
  let activeTextEl = null;
  let activeTextBefore = '';
  let selectedDeleteEl = null;
  const undoStack = [];
  const changeLog = [];

  function injectEditorStyles() {
    const style = document.createElement('style');
    style.id = 'visual-editor-styles';
    style.setAttribute(EDITOR_ATTR, '1');
    style.textContent = `
      body.ve-active {
        padding-top: 62px !important;
      }
      .ve-toolbar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 9999;
        background: #0F172A;
        color: #F8FAFC;
        border-bottom: 2px solid #C85A32;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
        padding: 8px 12px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-family: 'Noto Sans KR', -apple-system, sans-serif;
      }
      .ve-toolbar-group {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .ve-badge {
        font-size: 0.72rem;
        font-weight: 800;
        padding: 4px 9px;
        border-radius: 999px;
        background: #C85A32;
        color: #FFFFFF;
        letter-spacing: 0.02em;
      }
      .ve-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 7px 12px;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.09);
        color: #FFFFFF;
        font-family: inherit;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.16s ease;
      }
      .ve-btn:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      .ve-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .ve-btn.active-text {
        background: #2563EB;
        border-color: #60A5FA;
      }
      .ve-btn.active-delete {
        background: #DC2626;
        border-color: #FCA5A5;
      }
      .ve-btn.ve-primary {
        background: #0D9488;
        border-color: #5EEAD4;
      }
      .ve-btn.ve-save {
        background: #D97706;
        border-color: #FCD34D;
      }
      .ve-btn.ve-exit {
        background: transparent;
        color: #CBD5E1;
      }
      body.ve-active .site-nav {
        top: 56px;
      }
      body.ve-mode-text *:not([data-ve-ui]):not([data-ve-ui] *).ve-hover-text {
        outline: 2px dashed #2563EB !important;
        outline-offset: 2px;
        cursor: text !important;
        border-radius: 4px;
      }
      .ve-editing-now {
        outline: 2.5px solid #2563EB !important;
        outline-offset: 3px;
        background: rgba(37, 99, 235, 0.09) !important;
        border-radius: 6px;
      }
      .ve-hover-delete {
        outline: 2px dashed #EF4444 !important;
        outline-offset: 2px;
        cursor: pointer !important;
      }
      .ve-selected-delete {
        outline: 3px solid #DC2626 !important;
        outline-offset: 3px;
        box-shadow: 0 0 0 6px rgba(220, 38, 38, 0.18) !important;
        position: relative;
      }
      .ve-delete-popover {
        position: fixed;
        z-index: 10000;
        background: #1E293B;
        color: #FFFFFF;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        padding: 8px 10px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38);
        display: none;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        font-family: 'Noto Sans KR', sans-serif;
        max-width: calc(100vw - 20px);
      }
      .ve-delete-popover.open {
        display: flex;
      }
      .ve-pop-label {
        font-size: 0.72rem;
        font-weight: 800;
        color: #FCD34D;
        margin-right: 4px;
      }
      .ve-pop-btn {
        border: none;
        border-radius: 8px;
        padding: 6px 10px;
        font-family: inherit;
        font-size: 0.74rem;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }
      .ve-pop-del {
        background: #DC2626;
        color: #FFFFFF;
      }
      .ve-pop-parent {
        background: #334155;
        color: #F8FAFC;
      }
      .ve-pop-cancel {
        background: transparent;
        color: #CBD5E1;
      }
      .ve-help-banner {
        position: fixed;
        bottom: 14px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9998;
        background: rgba(15, 23, 42, 0.92);
        color: #E2E8F0;
        font-size: 0.74rem;
        font-weight: 600;
        padding: 7px 14px;
        border-radius: 999px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        pointer-events: none;
        white-space: nowrap;
        max-width: calc(100vw - 24px);
        overflow: hidden;
        text-overflow: ellipsis;
      }
      @media (max-width: 768px) {
        body.ve-active {
          padding-top: 94px !important;
        }
        body.ve-active .site-nav {
          top: 88px;
        }
        .ve-toolbar {
          padding: 7px 10px;
          gap: 6px;
        }
        .ve-btn {
          padding: 6px 9px;
          font-size: 0.72rem;
        }
        .ve-help-banner {
          bottom: calc(74px + env(safe-area-inset-bottom, 0px));
        }
      }
    `;
    document.head.appendChild(style);
  }

  function isEditorUI(el) {
    return Boolean(el && el.closest && el.closest(`[${EDITOR_ATTR}]`));
  }

  function getSectionName(el) {
    const sec = el.closest('section[id], header[id], nav, footer');
    if (!sec) return '페이지';
    if (sec.tagName === 'HEADER') return '상단 히어로';
    if (sec.tagName === 'NAV') return sec.classList.contains('mobile-bottom-nav') ? '모바일 하단 메뉴' : '상단 메뉴';
    if (sec.tagName === 'FOOTER') return '하단 푸터';
    const h2 = sec.querySelector('h2.section-title');
    if (h2) return h2.textContent.trim();
    return sec.getAttribute('aria-label') || sec.id || '섹션';
  }

  function getFriendlyTagName(el) {
    if (!el) return '요소';
    if (el.matches('section')) return '전체 섹션';
    if (el.matches('article.card, .card')) return '카드 박스';
    if (el.matches('.advisory-box')) return '유의사항 박스';
    if (el.matches('.flight-leg-card')) return '항공 구간 카드';
    if (el.matches('.highlight-card')) return '일차 코스 카드';
    if (el.matches('.quick-action-btn')) return '퀵 액션 버튼';
    if (el.matches('.phrase-card')) return '일본어 회화 카드';
    if (el.matches('.transit-card')) return '대중교통 카드';
    if (el.matches('.tagless-rule-box')) return '주의사항 박스';
    if (el.matches('.route-option-card')) return '이동 경로 카드';
    if (el.matches('.ohori-spot-card')) return '추천 장소 카드';
    if (el.matches('.restaurant-card')) return '음식점 카드';
    if (el.matches('.weather-day-card')) return '날씨 카드';
    if (el.matches('.outfit-box')) return '옷차림 안내 박스';
    if (el.matches('.timeline-item')) return '타임라인 일정';
    if (el.matches('.todo-stage-group')) return 'To-Do 단계 묶음';
    if (el.matches('li')) return '목록 항목';
    if (el.matches('a, button')) return '버튼 / 링크';
    if (el.matches('h1, h2, h3, h4')) return '제목';
    if (el.matches('p')) return '설명 문구';
    if (el.matches('.hero-meta-row')) return '요약 줄';
    if (el.matches('.pill')) return '배지';
    return '영역';
  }

  function summarizeText(el) {
    const txt = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
    return txt.length > 42 ? txt.slice(0, 42) + '…' : txt || getFriendlyTagName(el);
  }

  function findEditableTextTarget(rawEl) {
    if (!rawEl || isEditorUI(rawEl)) return null;
    if (rawEl.matches('input, textarea, select')) return null;
    const selector = 'h1, h2, h3, h4, p, .card-desc, .section-subtitle, .section-kicker, .hero-date-pill, .dday-label, .airport-code, .airport-sub, .flight-leg-time, .taxi-stat-label, .taxi-stat-val, .driver-show-jp, .driver-show-addr, .phrase-jp, .phrase-pron, .phrase-ko, .timeline-time, .timeline-title, .timeline-desc, .rest-name, .rest-menu, .rest-note, .rest-price, .ohori-spot-title, .ohori-spot-desc, .todo-item-title, .todo-item-detail, .check-text, .advisory-title, .advisory-list li, .hotel-info-list li > span:last-child, .taxi-step > span:last-child, .transit-steps li, .tagless-rule-box, .outfit-box, .pill, .btn-secondary, .btn-primary, .quick-action-btn span, .nav-link, .bottom-nav-item span, .hero-meta-row span, .hero-meta-row strong, .cal-legend-item > span:last-child';
    const match = rawEl.closest(selector);
    if (match && !isEditorUI(match)) return match;
    return null;
  }

  function findDeletableTarget(rawEl) {
    if (!rawEl || isEditorUI(rawEl)) return null;
    const selector = [
      'a.btn-secondary',
      'button.btn-secondary',
      'button.btn-primary',
      '.quick-action-btn',
      '.nav-link',
      '.bottom-nav-item',
      '.hero-meta-row',
      '.hero-eyebrow',
      '.advisory-box',
      '.pnr-box',
      '.flight-leg-card',
      '.highlight-card',
      '.taxi-stat-box',
      '.driver-show-card',
      '.phrase-card',
      '.tagless-hero-strip',
      '.transit-card',
      '.tagless-rule-box',
      '.route-option-card',
      '.stopover-tip-banner',
      '.ohori-route-bar',
      '.ohori-spot-card',
      '.restaurant-card',
      '.weather-day-card',
      '.outfit-box',
      '.timeline-item',
      '.todo-stage-group',
      'li',
      'p',
      'h1, h2, h3, h4',
      '.card',
      'section.section-block'
    ].join(', ');
    const match = rawEl.closest(selector);
    if (match && !isEditorUI(match) && match !== document.body) return match;
    return null;
  }

  function findNextDeletableParent(el) {
    if (!el || !el.parentElement) return null;
    let cur = el.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (
        !isEditorUI(cur) &&
        cur.matches('.card, article, section, .advisory-box, .flight-legs-stack, .taxi-stats-row, .hotel-info-list, .map-links-wrap, .quick-actions-wrap, .highlights-strip, .hero-card, .ohori-spot-card, .restaurant-card, .weather-day-card, .phrase-card, .transit-card, .route-option-card, .todo-stage-group, .timeline-item, div.two-col-grid > *')
      ) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function createToolbarAndPopover() {
    const bar = document.createElement('div');
    bar.id = 'visual-editor-toolbar';
    bar.className = 've-toolbar';
    bar.setAttribute(EDITOR_ATTR, '1');
    bar.innerHTML = `
      <div class="ve-toolbar-group">
        <span class="ve-badge">편집 모드</span>
        <button id="veModeTextBtn" type="button" class="ve-btn active-text">✏️ 글자 수정</button>
        <button id="veModeDelBtn" type="button" class="ve-btn">🗑️ 클릭 삭제</button>
        <button id="veUndoBtn" type="button" class="ve-btn" disabled>↩️ 되돌리기 (0)</button>
      </div>
      <div class="ve-toolbar-group">
        <button id="veCopyLogBtn" type="button" class="ve-btn ve-primary">📋 변경 내역 복사</button>
        <button id="veDownloadBtn" type="button" class="ve-btn ve-save">💾 index.html 저장</button>
        <button id="veExitBtn" type="button" class="ve-btn ve-exit">✕ 종료</button>
      </div>
    `;
    document.body.prepend(bar);

    const help = document.createElement('div');
    help.id = 'visual-editor-help';
    help.className = 've-help-banner';
    help.setAttribute(EDITOR_ATTR, '1');
    help.textContent = '✏️ 글자 수정 모드: 바꾸고 싶은 문구를 클릭해 바로 타이핑하세요';
    document.body.appendChild(help);

    const pop = document.createElement('div');
    pop.id = 'visual-editor-popover';
    pop.className = 've-delete-popover';
    pop.setAttribute(EDITOR_ATTR, '1');
    pop.innerHTML = `
      <span id="vePopLabel" class="ve-pop-label">선택됨</span>
      <button id="vePopDeleteBtn" type="button" class="ve-pop-btn ve-pop-del">삭제</button>
      <button id="vePopParentBtn" type="button" class="ve-pop-btn ve-pop-parent">더 넓게 선택 ↗</button>
      <button id="vePopCancelBtn" type="button" class="ve-pop-btn ve-pop-cancel">취소</button>
    `;
    document.body.appendChild(pop);

    document.getElementById('veModeTextBtn').onclick = () => setMode('text');
    document.getElementById('veModeDelBtn').onclick = () => setMode('delete');
    document.getElementById('veUndoBtn').onclick = undoLastChange;
    document.getElementById('veCopyLogBtn').onclick = copyChangeLog;
    document.getElementById('veDownloadBtn').onclick = downloadEditedHtml;
    document.getElementById('veExitBtn').onclick = exitEditorMode;

    document.getElementById('vePopDeleteBtn').onclick = confirmDeleteSelected;
    document.getElementById('vePopParentBtn').onclick = expandDeleteSelection;
    document.getElementById('vePopCancelBtn').onclick = clearDeleteSelection;
  }

  function updateToolbarCounts() {
    const undoBtn = document.getElementById('veUndoBtn');
    if (undoBtn) {
      undoBtn.disabled = undoStack.length === 0;
      undoBtn.textContent = `↩️ 되돌리기 (${undoStack.length})`;
    }
  }

  function setMode(mode) {
    finishActiveTextEdit();
    clearDeleteSelection();
    currentMode = mode;

    document.body.classList.toggle('ve-mode-text', mode === 'text');
    document.body.classList.toggle('ve-mode-delete', mode === 'delete');

    const textBtn = document.getElementById('veModeTextBtn');
    const delBtn = document.getElementById('veModeDelBtn');
    const help = document.getElementById('visual-editor-help');

    textBtn.classList.toggle('active-text', mode === 'text');
    delBtn.classList.toggle('active-delete', mode === 'delete');

    if (help) {
      help.textContent =
        mode === 'text'
          ? '✏️ 글자 수정 모드: 바꾸고 싶은 문구를 클릭해 바로 타이핑하세요'
          : '🗑️ 클릭 삭제 모드: 지울 버튼·박스·카드를 클릭한 뒤 「삭제」를 누르세요';
    }
  }

  function finishActiveTextEdit() {
    if (!activeTextEl) return;
    const el = activeTextEl;
    const before = activeTextBefore;
    const after = el.innerText.trim();

    el.removeAttribute('contenteditable');
    el.classList.remove('ve-editing-now');
    activeTextEl = null;
    activeTextBefore = '';

    if (after !== before) {
      const section = getSectionName(el);
      const dynKey = getDynamicItemKey(el);
      undoStack.push({ type: 'text', el, before, after, dynKey });
      changeLog.push({
        type: 'text',
        section,
        before,
        after,
        dynKey
      });
      updateToolbarCounts();
      if (typeof showToast === 'function') showToast('글자가 수정되었습니다.');
    }
  }

  function getDynamicItemKey(el) {
    for (const cid of DYNAMIC_CONTAINERS) {
      const container = document.getElementById(cid);
      if (container && container.contains(el)) {
        const idx = Array.from(container.children).findIndex(ch => ch === el || ch.contains(el));
        return { containerId: cid, index: idx };
      }
    }
    return null;
  }

  function clearDeleteSelection() {
    if (selectedDeleteEl) {
      selectedDeleteEl.classList.remove('ve-selected-delete');
      selectedDeleteEl = null;
    }
    const pop = document.getElementById('visual-editor-popover');
    if (pop) pop.classList.remove('open');
  }

  function showDeletePopoverFor(el) {
    clearDeleteSelection();
    selectedDeleteEl = el;
    el.classList.add('ve-selected-delete');

    const pop = document.getElementById('visual-editor-popover');
    const label = document.getElementById('vePopLabel');
    const parentBtn = document.getElementById('vePopParentBtn');

    label.textContent = `${getFriendlyTagName(el)}: "${summarizeText(el)}"`;
    parentBtn.disabled = !findNextDeletableParent(el);

    pop.classList.add('open');
    const rect = el.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let top = rect.top - popRect.height - 10;
    if (top < 68) top = Math.min(window.innerHeight - popRect.height - 16, rect.bottom + 10);
    let left = Math.max(10, Math.min(rect.left, window.innerWidth - popRect.width - 10));
    pop.style.top = `${Math.max(66, top)}px`;
    pop.style.left = `${left}px`;
  }

  function expandDeleteSelection() {
    if (!selectedDeleteEl) return;
    const parent = findNextDeletableParent(selectedDeleteEl);
    if (parent) showDeletePopoverFor(parent);
  }

  function confirmDeleteSelected() {
    if (!selectedDeleteEl) return;
    const el = selectedDeleteEl;
    const parent = el.parentNode;
    const nextSibling = el.nextSibling;
    const section = getSectionName(el);
    const label = getFriendlyTagName(el);
    const snippet = summarizeText(el);
    const dynKey = getDynamicItemKey(el);

    clearDeleteSelection();
    el.classList.remove('ve-hover-delete');
    el.remove();

    undoStack.push({ type: 'delete', el, parent, nextSibling, dynKey });
    changeLog.push({ type: 'delete', section, label, snippet, dynKey });
    updateToolbarCounts();
    if (typeof showToast === 'function') showToast(`${label}을(를) 삭제했습니다. (되돌리기 가능)`);
  }

  function undoLastChange() {
    finishActiveTextEdit();
    clearDeleteSelection();
    const action = undoStack.pop();
    if (!action) return;

    if (action.type === 'text') {
      action.el.innerText = action.before;
    } else if (action.type === 'delete') {
      if (action.nextSibling && action.nextSibling.parentNode === action.parent) {
        action.parent.insertBefore(action.el, action.nextSibling);
      } else {
        action.parent.appendChild(action.el);
      }
    }
    changeLog.pop();
    updateToolbarCounts();
    if (typeof showToast === 'function') showToast('마지막 변경을 되돌렸습니다.');
  }

  function copyChangeLog() {
    finishActiveTextEdit();
    if (!changeLog.length) {
      if (typeof showToast === 'function') showToast('아직 수정·삭제한 내용이 없습니다.');
      return;
    }
    const lines = [
      '화면 편집 모드에서 정리한 수정 요청입니다. 아래 내용대로 반영하고 푸시해 줘:',
      ''
    ];
    changeLog.forEach((item, idx) => {
      if (item.type === 'delete') {
        lines.push(`${idx + 1}. [삭제] (${item.section}) ${item.label} — "${item.snippet}"`);
      } else {
        lines.push(`${idx + 1}. [수정] (${item.section}) "${item.before}" → "${item.after}"`);
      }
    });
    const output = lines.join('\n');
    if (typeof copyTextSafe === 'function') {
      copyTextSafe(output, `변경 내역 ${changeLog.length}건을 복사했습니다! 채팅에 붙여넣어 주세요.`);
    }
  }

  function downloadEditedHtml() {
    finishActiveTextEdit();
    clearDeleteSelection();

    // Dynamic areas (schedule, restaurants, checklists…) are re-rendered from
    // app.js data on load, so edits there cannot survive in a saved index.html.
    const dynamicChanges = changeLog.filter(item => item.dynKey);
    if (dynamicChanges.length > 0 && typeof openConfirm === 'function') {
      openConfirm(
        '저장 파일에 빠지는 수정이 있습니다',
        `일정·맛집·체크리스트 등 자동으로 그려지는 영역의 수정 ${dynamicChanges.length}건은 ` +
          'index.html에 저장되지 않고, 파일을 열면 원래 내용으로 돌아갑니다. ' +
          '「확인」을 누르면 파일을 저장하고 전체 변경 내역도 복사합니다. 복사된 내역을 채팅에 붙여넣어 반영을 요청해 주세요.',
        () => {
          saveEditedHtmlFile();
          copyChangeLog();
        }
      );
      return;
    }
    saveEditedHtmlFile();
  }

  function saveEditedHtmlFile() {
    const cloneDoc = document.documentElement.cloneNode(true);
    cloneDoc.querySelectorAll(`[${EDITOR_ATTR}]`).forEach(n => n.remove());
    cloneDoc.querySelectorAll('.ve-hover-text, .ve-hover-delete, .ve-selected-delete, .ve-editing-now').forEach(n => {
      n.classList.remove('ve-hover-text', 've-hover-delete', 've-selected-delete', 've-editing-now');
      n.removeAttribute('contenteditable');
    });
    const cloneBody = cloneDoc.querySelector('body');
    if (cloneBody) {
      cloneBody.classList.remove('ve-active', 've-mode-text', 've-mode-delete');
    }

    // Clear dynamic containers so app.js re-renders cleanly on load
    DYNAMIC_CONTAINERS.forEach(cid => {
      const c = cloneDoc.getElementById(cid);
      if (c) c.innerHTML = '';
    });

    const htmlStr = '<!DOCTYPE html>\n' + cloneDoc.outerHTML;
    const blob = new Blob([htmlStr], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (typeof showToast === 'function') {
      showToast('수정된 index.html 파일을 저장했습니다.');
    }
  }

  function exitEditorMode() {
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete('edit');
    window.location.href = cleanUrl.toString();
  }

  let lastHoverEl = null;

  function clearHoverHighlight() {
    if (lastHoverEl) {
      lastHoverEl.classList.remove('ve-hover-text', 've-hover-delete');
      lastHoverEl = null;
    }
  }

  function attachEvents() {
    document.addEventListener('mouseover', e => {
      if (isEditorUI(e.target)) {
        clearHoverHighlight();
        return;
      }
      clearHoverHighlight();
      if (currentMode === 'text') {
        const target = findEditableTextTarget(e.target);
        if (target && target !== activeTextEl) {
          target.classList.add('ve-hover-text');
          lastHoverEl = target;
        }
      } else if (currentMode === 'delete') {
        const target = findDeletableTarget(e.target);
        if (target && target !== selectedDeleteEl) {
          target.classList.add('ve-hover-delete');
          lastHoverEl = target;
        }
      }
    });

    document.addEventListener(
      'click',
      e => {
        if (isEditorUI(e.target)) return;

        if (currentMode === 'text') {
          const target = findEditableTextTarget(e.target);
          if (!target) {
            finishActiveTextEdit();
            return;
          }
          e.preventDefault();
          e.stopPropagation();

          if (activeTextEl === target) return;
          finishActiveTextEdit();

          activeTextEl = target;
          activeTextBefore = target.innerText.trim();
          target.classList.remove('ve-hover-text');
          target.classList.add('ve-editing-now');
          target.setAttribute('contenteditable', 'true');
          target.focus();
        } else if (currentMode === 'delete') {
          const target = findDeletableTarget(e.target);
          if (!target) return;
          e.preventDefault();
          e.stopPropagation();
          showDeletePopoverFor(target);
        }
      },
      true
    );

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !activeTextEl) {
        e.preventDefault();
        undoLastChange();
      } else if (e.key === 'Escape') {
        finishActiveTextEdit();
        clearDeleteSelection();
      } else if (e.key === 'Enter' && activeTextEl && !e.shiftKey) {
        if (activeTextEl.matches('h1, h2, h3, h4, span, a, button, .pill')) {
          e.preventDefault();
          finishActiveTextEdit();
        }
      }
    });

    document.addEventListener(
      'blur',
      e => {
        if (activeTextEl && e.target === activeTextEl) {
          finishActiveTextEdit();
        }
      },
      true
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectEditorStyles();
    document.body.classList.add('ve-active', 've-mode-text');
    createToolbarAndPopover();
    attachEvents();
  });
})();
