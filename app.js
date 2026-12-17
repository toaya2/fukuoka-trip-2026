const STORAGE_KEY = 'fukuoka_2026_1218_1220_homepage_v5';

const DEFAULT_CHECKLIST = [
  {
    id: 'item-p1',
    text: '여권 (유효기간 확인) 및 항공 e-티켓 (가는 편 KE787 / 오는 편 KE792)',
    cat: '필수품',
    done: false
  },
  {
    id: 'item-p-vjw',
    text: '비짓재팬웹 등록 · 입국·세관 QR 저장 (3명 각각)',
    cat: '필수품',
    done: false
  },
  {
    id: 'item-p2',
    text: '숙소 예약확인서 (더 로얄 파크 캔버스 후쿠오카 나카스)',
    cat: '필수품',
    done: false
  },
  {
    id: 'item-p3',
    text: '폰타나 클리닉 예약내역·신분증 (12/18 · 2명 · 14:15 / 14:45 · 사전 문진)',
    cat: '필수품',
    done: false
  },
  {
    id: 'item-p4',
    text: '엔화 현금 · 태그리스 카드 (1인 1카드 필수) · 도시세 결제 수단',
    cat: '필수품',
    done: false
  },
  {
    id: 'item-w1',
    text: '방풍·발수 외투 (코트 또는 두꺼운 패딩) 및 니트/가디건',
    cat: '의류·방한',
    done: false
  },
  {
    id: 'item-w2',
    text: '보온 내의 (히트텍 등) 및 목도리/머플러',
    cat: '의류·방한',
    done: false
  },
  {
    id: 'item-w3',
    text: '장갑',
    cat: '의류·방한',
    done: false
  },
  {
    id: 'item-w4',
    text: '방수·발수 신발 및 여분 양말 (2켤레 이상)',
    cat: '의류·방한',
    done: false
  },
  {
    id: 'item-w5',
    text: '2박 3일 의류 (잠옷 포함)',
    cat: '의류·방한',
    done: false
  },
  {
    id: 'item-e1',
    text: '일본 110V 어댑터 및 충전 케이블/멀티탭',
    cat: '전자기기',
    done: false
  },
  {
    id: 'item-e2',
    text: '보조배터리 및 로밍/eSIM/유심 준비',
    cat: '전자기기',
    done: false
  },
  {
    id: 'item-o1',
    text: '기내용 접이식 우산 (비 예보에 대비해 기내 휴대 가방에 배치)',
    cat: '기타',
    done: false
  },
  {
    id: 'item-o2',
    text: '보냉백 (현지 구매 · 12/18 클리닉 주변)',
    cat: '기타',
    done: false
  },
  {
    id: 'item-o3',
    text: '아이스젤 (100ml 미만 · 기내 액체류 지퍼백에)',
    cat: '기타',
    done: false
  },
  {
    id: 'item-o4',
    text: '상비약, 립밤, 핸드크림 및 보습용품',
    cat: '기타',
    done: false
  }
];

const DAY3_ADVISORY_NOTE =
  '귀국일(12/20) 호텔 냉장고의 마운자로 펜 + 냉동 보관한 아이스젤(100ml 미만)을 현지에서 산 보냉백에 함께 넣어 기내로';

const DEFAULT_RESTAURANTS = [
  {
    id: 'rest-yabukin',
    route: '1일차 · 나카스/텐진/오호리',
    tag: '1일차 점심 · 11:30~15:00 (L.O. 14:30)',
    name: '테우치 소바 야부킨 (手打ちそばやぶ金)',
    menu: '수타 소바 정식 (다이묘 2-1-16)',
    price: '점심 1,000~1,999엔 내외',
    badges: [
      { text: '현장 대기', tone: 'indoor' },
      { text: '소진 마감', tone: 'warn' }
    ],
    note: '수 휴무(12/18 영업) · 수량 한정이라 12:00 전후 추천 · 클리닉 전 가벼운 식사',
    mapQuery: '手打ちそばやぶ金 大名 福岡'
  },
  {
    id: 'rest-hakko',
    route: '1일차 · 나카스/텐진/오호리',
    tag: '1일차 점심 · 11:30~14:00 (조기 마감 주의)',
    name: '핫코 쇼쿠도 (HAKKO食堂)',
    menu: '고등어·돼지고기·닭날개 누카다키 정식 (오테몬 3-2-26)',
    price: '점심 1,000~1,999엔 내외',
    badges: [
      { text: '현장 대기', tone: 'indoor' },
      { text: '14시 마감', tone: 'warn' }
    ],
    note: '일·월 휴무(12/18 영업) · 점심 14:00 마감이라 12:30 전 추천 · 오호리코엔역 4번 출구 2분',
    mapQuery: 'HAKKO食堂 福岡 大濠公園'
  },
  {
    id: 'rest-yoshida',
    route: '1일차 · 나카스/텐진/오호리',
    tag: '1일차 점심 · 11:30~14:30 (L.O. 14:30)',
    name: '돈카츠 요시다 (とんかつ よしだ)',
    menu: '저온 조리 돈카츠 (게고 2-18-13)',
    price: '점심 2,000~2,999엔 내외',
    badges: [
      { text: '현장 대기', tone: 'indoor' },
      { text: '든든한 식사', tone: 'free' }
    ],
    note: '화·수 휴무(12/18 영업) · 아카사카역 6분 · 든든한 점심용',
    mapQuery: 'とんかつ よしだ 今泉 警固 福岡'
  },
  {
    id: 'rest-dazaifu',
    route: '2일차 · 다자이후/하카타역',
    tag: '2일차 낮 · 텐만구 06:30~18:30',
    name: '다자이후 참배길 간식·명란 요리 (후쿠야 다자이후점·카사노야·테라다야)',
    menu: '우메가에모치, 명란차즈케 등 참배길 간식·정식',
    price: '간식·식사 500~2,000엔 내외',
    badges: [
      { text: '현금 권장', tone: 'cash' },
      { text: '예약 불필요', tone: 'free' }
    ],
    note: '텐만구 06:30~18:30(보물전 16:00 마감) · 참배길 상점 09:30~17:00이라 낮 방문 추천',
    mapQuery: '太宰府天満宮 参道 福岡'
  },
  {
    id: 'rest-hakata-motsu',
    route: '2일차 · 다자이후/하카타역',
    tag: '2일차 저녁 · 토요일 3인 예약 권장',
    name: '하카타 모츠나베 마에다야 하카타점 · 에치고야 · 오오야마',
    menu: '모츠나베(소곱창 전골), 참깨 고등어, 명란 요리',
    price: '저녁 2,000~3,999엔 내외',
    badges: [
      { text: '예약 권장', tone: 'warn' },
      { text: '카드 가능', tone: 'free' }
    ],
    note: '마에다야 17:00~24:00 · 오오야마 데이토스 B1F 11:00~23:00 · 에치고야 17:00~23:00 · 토요일 저녁은 예약 권장',
    mapQuery: '博多もつ鍋 前田屋 博多店'
  }
];

const COUNTDOWN_TODOS = [
  {
    stage: 'D-7',
    dateLabel: '12/11 (금) · 예약·서류·결제 확정',
    minDiff: 6,
    maxDiff: 99,
    items: [
      { id: 'td-7-1', title: '3명 여권 유효기간 & 영문명 대조', detail: '항공 예약(KE787 / KE792) 영문 성함과 3명 여권 철자 일치 확인' },
      { id: 'td-7-2', title: '폰타나 클리닉 텐진(2명 · 14:15 / 14:45) 사전 문진 확인', detail: '클리닉 안내 메일·사전 문진표 작성 여부 및 신분증·예약내역 점검' },
      { id: 'td-7-3', title: '2일차(12/19 토) 저녁 모츠나베 3명 사전 예약', detail: '토요일 저녁 하카타역(마에다야·에치고야·오오야마)은 대기가 길어 미리 3인석 예약 권장' },
      { id: 'td-7-4', title: '태그리스 카드 1인 1카드 확인', detail: '3명 각자 물결 마크가 있는 트래블·신용카드 보유 확인 (없으면 바로 발급하거나 Apple Pay 등록)' },
      { id: 'td-7-5', title: '통신(eSIM / 유심 / 로밍) 3명 준비', detail: '일본 데이터 eSIM 또는 통신사 로밍 사전 신청' }
    ]
  },
  {
    stage: 'D-5',
    dateLabel: '12/13 (일) · 입국 등록·특수 준비물',
    minDiff: 4,
    maxDiff: 5,
    items: [
      { id: 'td-5-1', title: '비짓재팬웹(Visit Japan Web) 3명 각각 등록', detail: '항공편(KE787)·숙소(福岡県福岡市博多区中洲5-6-20) 입력 후 입국·세관 QR코드 생성' },
      { id: 'td-5-2', title: '아이스젤 챙기기 (보냉백은 현지 구매)', detail: '집에 있는 아이스젤(100ml 미만)을 기내 액체류 지퍼백에 · 보냉백은 일본에서 구매' },
      { id: 'td-5-3', title: '환전 및 트래블카드 엔화 충전', detail: '3명 카드 앱 해외결제 켜기 + 엔화 충전, 일반 버스·일본정원·간식·도시세용 소액 현금 준비' },
      { id: 'td-5-4', title: '겨울 의류·방수 신발 & 전자기기 점검', detail: '방풍·발수 외투, 방수 신발, 히트텍·목도리·장갑, 일본 110V 어댑터, 보조배터리, 기내용 우산 확인' }
    ]
  },
  {
    stage: 'D-3',
    dateLabel: '12/15 (화) · 날씨 최종 확인·오프라인 저장',
    minDiff: 2,
    maxDiff: 3,
    items: [
      { id: 'td-3-1', title: '12/18~12/20 후쿠오카 현지 일기예보 확인', detail: '비 예보 강도·최저기온(4~5℃) 확인 후 방한 소품·우산·여분 양말 최종 조정' },
      { id: 'td-3-2', title: '필수 예약·QR코드 모바일 스크린샷 저장', detail: '항공 e-티켓, 숙소·클리닉 예약내역, 3명 비짓재팬 QR캡처 및 홈페이지 홈 화면 추가' },
      { id: 'td-3-3', title: '1일차 공항→숙소 택시 전략 공유', detail: '큰 위탁 캐리어 3개라면 공항 1층 승강장에서 JPN TAXI(검은색 박스형) 또는 대형 택시 탑승 합의' }
    ]
  },
  {
    stage: 'D-1',
    dateLabel: '12/17 (목) · 체크인·패킹 마무리',
    minDiff: 1,
    maxDiff: 1,
    items: [
      { id: 'td-1-1', title: '대한항공 KE787 온라인 체크인 (출발 24시간 전)', detail: '3명 좌석 지정 및 모바일 탑승권 저장' },
      { id: 'td-1-2', title: '기내 vs 위탁 수하물 최종 분리 패킹', detail: '기내: 여권·카드·현금·보조배터리·우산·아이스젤(액체류 지퍼백) / 위탁: 100ml 초과 액체·어댑터' },
      { id: 'td-1-3', title: 'eSIM 설치 및 보조배터리·폰 100% 완충', detail: '출국 전 eSIM 프로파일만 사전 설치 (데이터 로밍 개통은 후쿠오카 도착 후)' },
      { id: 'td-1-4', title: '내일 새벽 공항 이동 알람 최종 확정', detail: 'KE787 07:45 출발이므로 최소 05:30~05:45 공항 도착 역산해 기상·이동 시간 확정' }
    ]
  },
  {
    stage: 'D-Day',
    dateLabel: '12/18 (금) 출발 & 12/20 (일) 귀국 체크',
    minDiff: -99,
    maxDiff: 0,
    items: [
      { id: 'td-0-1', title: '[12/18 출발 직전] 3명 필수 소지품 최종 확인', detail: '여권 · 태그리스 카드(1인 1카드) · 엔화 현금 · 보조배터리 · 클리닉(2명) 예약내역 · 아이스젤' },
      { id: 'td-0-2', title: '[12/18 도착 후] 택시로 호텔 이동 & 캐리어 맡기기', detail: '국제선 1층 택시 승강장에서 탑승 → 기사님께 호텔 주소 보여 주기 → 호텔 프런트에 캐리어 3개 보관 요청 (호텔 일본어 1·3번)' },
      { id: 'td-0-7', title: '[12/18 클리닉 전후] 보냉백 사기', detail: '다이소 미츠코시 9층 → 없으면 드러그 일레븐 이마이즈미·돈키호테 · 펜과 아이스젤이 들어가는 크기로' },
      { id: 'td-0-8', title: '[12/18 저녁 체크인 때] 프런트에 아이스젤 냉동 보관 부탁하기', detail: '호텔 일본어 6번 문장 보여 주기 · 어렵다고 하면 객실 냉장고에 보관' },
      { id: 'td-0-5', title: '[쇼핑할 때] 여권 보여 주고 면세(환급) 처리 요청하기', detail: '결제 후 QR로 J-TaxRefund 가입(한국 주소) → 신용카드 등록 · 세전 ¥5,000 이상 · 영수증 보관' },
      { id: 'td-0-3', title: '[12/19 토 저녁] 귀국편 KE792 온라인 체크인하기', detail: '12/20(일) 13:45 귀국편 좌석 확인 · 객실 냉장고의 마운자로 펜 상태 점검' },
      { id: 'td-0-4', title: '[12/20 체크아웃 직전] 마운자로 펜과 아이스젤을 보냉백에 넣기', detail: '프런트에서 맡긴 아이스젤 찾기(호텔 일본어 7번) → 객실 냉장고의 마운자로 펜과 함께 보냉백에 넣어 기내로' },
      { id: 'td-0-6', title: '[12/20 공항 체크인 전] 세관 키오스크에서 면세 환급 절차 확인하기', detail: '면세품은 손에 들고 3층 J~M 카운터 앞 키오스크에 여권 스캔 → GREEN 확인 후 체크인' }
    ]
  }
];

const DEFAULT_SHOPPING_NOTES = {
  'shop-cezanne': '재이',
  'shop-fino': '우현',
  'shop-dove': '이게 없으면 향은 아무거나 (우현)',
  'shop-kate': 'BR-2 (재이)',
  'shop-suppin': '재고있는 거 아무거나 (재이)',
  'shop-momori': '우현 1, 재이 1',
  'shop-nivea': '엄마 2개',
  'shop-canmake': '재이 진한색',
  'shop-muji-cable': '엄마 1',
  'shop-ebisu-61': '색별로 3개',
  'shop-mintia-mango': '망고, 보이스, 콜드스매쉬'
};

let appState = {
  flight: {
    depFlightNo: 'KE787',
    retFlightNo: 'KE792',
    depTime: '07:45 → 09:15',
    retTime: '13:45 → 15:10'
  },
  selectedDay: 1,
  completedSteps: {},
  activeRoute: '전체',
  favorites: [],
  customRestaurants: [],
  checklist: DEFAULT_CHECKLIST.map(i => ({ ...i })),
  activeCat: '전체',
  todoChecked: {},
  activeTodoStage: '전체',
  shoppingChecked: {},
  shoppingNotes: { ...DEFAULT_SHOPPING_NOTES },
  fx: { rate: 821.88, jpy: 5000, krw: 41094, updatedAt: '' }
};

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function openConfirm(title, desc, onConfirm) {
  const modal = document.getElementById('confirmModal');
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmDesc').textContent = desc;
  modal.classList.add('open');

  const okBtn = document.getElementById('confirmOk');
  const cancelBtn = document.getElementById('confirmCancel');

  const cleanup = () => {
    modal.classList.remove('open');
    okBtn.onclick = null;
    cancelBtn.onclick = null;
  };

  cancelBtn.onclick = cleanup;
  okBtn.onclick = () => {
    cleanup();
    onConfirm();
  };
}

function openPhraseModal(tag, jpText, subText) {
  const modal = document.getElementById('phraseModal');
  document.getElementById('phraseModalTag').textContent = tag;
  document.getElementById('phraseModalTitle').textContent = jpText;
  document.getElementById('phraseModalSub').textContent = subText;
  document.getElementById('phraseModalCopyBtn').onclick = () => {
    copyTextSafe(jpText, '일본어 문장을 복사했습니다.');
  };
  modal.classList.add('open');
}

function closePhraseModal() {
  const modal = document.getElementById('phraseModal');
  if (modal) modal.classList.remove('open');
}

function copyTextSafe(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast('복사에 실패했습니다.');
  }
  document.body.removeChild(ta);
}

function saveAppState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}

function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = {
        ...appState,
        ...parsed,
        flight: { ...appState.flight, ...(parsed.flight || {}) },
        completedSteps: { ...(parsed.completedSteps || {}) },
        todoChecked: { ...(parsed.todoChecked || {}) },
        shoppingChecked: { ...(parsed.shoppingChecked || {}) },
        shoppingNotes: { ...DEFAULT_SHOPPING_NOTES, ...(parsed.shoppingNotes || {}) },
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        customRestaurants: Array.isArray(parsed.customRestaurants) ? parsed.customRestaurants : [],
        fx: { ...appState.fx, ...(parsed.fx || {}) },
        checklist:
          Array.isArray(parsed.checklist) && parsed.checklist.length
            ? parsed.checklist
            : DEFAULT_CHECKLIST.map(i => ({ ...i }))
      };
    }
  } catch (err) {
    console.error('Failed to load state:', err);
  }

  if (!appState.flight.depFlightNo) appState.flight.depFlightNo = 'KE787';
  if (!appState.flight.retFlightNo) appState.flight.retFlightNo = 'KE792';
  if (appState.flight.pnr) delete appState.flight.pnr;
  if (appState.shoppingNotes && appState.shoppingNotes['shop-canmake'] === '재이 메탈룩') {
    appState.shoppingNotes['shop-canmake'] = '재이 진한색';
  }

  // Default items take the latest wording; done/undone state is kept
  const defaultText = new Map(DEFAULT_CHECKLIST.map(i => [i.id, i.text]));
  appState.checklist = appState.checklist.map(item => ({
    ...item,
    text: defaultText.has(item.id)
      ? defaultText.get(item.id)
      : String(item.text || '').replace(/\s*·\s*[A-Z0-9]{6}\b/g, '')
  }));

  const existingIds = new Set(appState.checklist.map(i => i.id));
  DEFAULT_CHECKLIST.forEach(defItem => {
    if (!existingIds.has(defItem.id)) {
      appState.checklist.push({ ...defItem });
    }
  });
}

function updateDDay() {
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const depUtc = Date.UTC(2026, 11, 18);
  const retUtc = Date.UTC(2026, 11, 20);
  const diffDays = Math.round((depUtc - todayUtc) / (1000 * 60 * 60 * 24));
  const el = document.getElementById('ddayValue');
  const mobileChip = document.getElementById('mobileDdayChip');

  let label = '여행 완료';
  if (diffDays > 0) {
    label = `D-${diffDays}`;
  } else if (diffDays === 0) {
    label = 'D-DAY!';
  } else if (todayUtc <= retUtc) {
    label = '여행 중';
  }

  el.textContent = label;
  if (mobileChip) mobileChip.textContent = label;
}

function toggleMobileCalendar() {
  const card = document.getElementById('calendarCard');
  const btn = document.getElementById('calendarToggleBtn');
  if (!card || !btn) return;
  const collapsed = card.classList.toggle('is-collapsed');
  btn.setAttribute('aria-expanded', String(!collapsed));
  btn.innerHTML = collapsed
    ? '<span>달력 열기</span> <i class="fa-solid fa-chevron-down"></i>'
    : '<span>달력 접기</span> <i class="fa-solid fa-chevron-up"></i>';
}

function syncFlightUI() {
  const depNo = (appState.flight.depFlightNo || 'KE787').trim() || 'KE787';
  const retNo = (appState.flight.retFlightNo || 'KE792').trim() || 'KE792';
  const depTime = (appState.flight.depTime || '07:45 → 09:15').trim();
  const retTime = (appState.flight.retTime || '13:45 → 15:10').trim();

  document.getElementById('depFlightBadge').textContent = depNo;
  document.getElementById('retFlightBadge').textContent = retNo;
  document.getElementById('depTimeDisplay').textContent = depTime || '시간 미입력';
  document.getElementById('retTimeDisplay').textContent = retTime || '시간 미입력';
  document.getElementById('legendDepCode').textContent = depNo;
  document.getElementById('legendRetCode').textContent = retNo;
  document.getElementById('heroDepSummary').textContent = depTime ? `${depNo} · ${depTime}` : depNo;
  document.getElementById('heroRetSummary').textContent = retTime ? `${retNo} · ${retTime}` : retNo;
}

function jumpToDay(day) {
  selectDay(day);
  const sec = document.getElementById('sec-schedule');
  if (!sec) return;
  expandSectionFor(sec);
  updateNavHeightVar();
  sec.scrollIntoView({
    behavior: window.innerWidth <= 768 ? 'auto' : 'smooth',
    block: 'start'
  });
}

function renderDecemberCalendar() {
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';

  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  weekdays.forEach((label, idx) => {
    const cell = document.createElement('div');
    let cls = 'cal-weekday';
    if (idx === 0) cls += ' sun';
    else if (idx === 6) cls += ' sat';
    cell.className = cls;
    cell.textContent = label;
    grid.appendChild(cell);
  });

  // Dec 1, 2026 is Tuesday (index 2); December has 31 days
  const startWeekday = 2;
  const daysInDec = 31;
  const tripDayMap = { 18: 1, 19: 2, 20: 3 };

  for (let i = 0; i < startWeekday; i++) {
    const spacer = document.createElement('div');
    spacer.className = 'cal-cell';
    grid.appendChild(spacer);
  }

  for (let d = 1; d <= daysInDec; d++) {
    const dayIdx = tripDayMap[d];
    const isTrip = Boolean(dayIdx);
    const isActive = isTrip && appState.selectedDay === dayIdx;

    const btn = document.createElement('button');
    btn.type = 'button';

    if (isTrip) {
      btn.className = `cal-cell trip-day${isActive ? ' active' : ''}`;
      btn.innerHTML = `<span>${d}</span><span class="cal-dot"></span>`;
      btn.onclick = () => selectDay(dayIdx);
      btn.setAttribute('aria-label', `2026년 12월 ${d}일 (${dayIdx}일차)`);
    } else {
      const dow = (startWeekday + d - 1) % 7;
      let cls = 'cal-cell';
      if (dow === 0) cls += ' sun';
      else if (dow === 6) cls += ' sat';
      btn.className = cls;
      btn.textContent = d;
      btn.disabled = true;
    }

    grid.appendChild(btn);
  }
}

const DAY_META = {
  1: {
    sunCutoff: '12/18 일출 07:17 · 일몰 17:13 (일본정원 16:45 / 미술관 17:00 입장 마감)',
    rainProb: 2,
    rainSteps: [
      { time: '클리닉 이동', text: '텐진 지하상가(실내 연결) 또는 201·203번 버스로 비 피하며 이동' },
      { time: '오후 실내', text: '오호리공원 산책 대신 후쿠오카시 미술관(17:00 마감) · 호수 뷰 스타벅스' },
      { time: '저녁 대안', text: '텐진 파르코·솔라리아·빅카메라 실내 쇼핑 후 지하철로 나카스 복귀' }
    ]
  },
  2: {
    sunCutoff: '12/19 일출 07:18 · 일몰 17:13 (다자이후 06:30~18:30 / 보물전 16:00 마감)',
    rainProb: 95,
    rainSteps: [
      { time: '오전 다자이후', text: '참배길 지붕 상점 위주로 1시간 단축 (본전 참배 + 우메가에모치·스타벅스)' },
      { time: '오후 하카타역', text: '직통 버스 「타비토」로 하카타역 이동 → 아뮤플라자·한큐·KITTE·데이토스 실내 쇼핑' },
      { time: '저녁 캐널시티', text: '실내 캐널시티 하카타(분수 쇼·라멘 스타디움) 또는 데이토스 모츠나베 후 숙소 복귀' }
    ]
  },
  3: {
    sunCutoff: '12/20 KE792 13:45 출발 (최소 11:30~11:45 공항 도착 권장)',
    rainProb: 100,
    rainSteps: [
      { time: '09:30 체크아웃', text: '캐리어 3개 프런트 보관 + 마운자로 펜·아이스젤 보냉백 최종 점검' },
      { time: '10:00 실내 산책', text: '캐널시티 하카타(도보 10~15분) 또는 나카스카와바타 아케이드 짧은 구경' },
      { time: '10:50 공항 택시', text: '비 오는 날 도로 정체 대비 10:50 호텔 복귀 → 프런트 택시 호출로 국제선 직행' }
    ]
  }
};

// Rain chance for a trip day: live forecast cache first, DAY_META as fallback
function getRainProb(day) {
  const date = ['2026-12-18', '2026-12-19', '2026-12-20'][day - 1];
  try {
    const cache = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || 'null');
    const idx = cache && cache.daily ? cache.daily.time.indexOf(date) : -1;
    const p = idx >= 0 ? cache.daily.precipitation_probability_max[idx] : null;
    if (typeof p === 'number') return p;
  } catch (e) {
    // No forecast cached yet
  }
  return DAY_META[day] ? DAY_META[day].rainProb : 0;
}

function updateRainButton() {
  const day = appState.selectedDay || 1;
  const btn = document.getElementById('rainPlanToggleBtn');
  const label = document.getElementById('rainPlanBtnLabel');
  if (!btn) return;
  const prob = getRainProb(day);
  const probTag = prob >= 60 ? ` (비 ${prob}%)` : '';
  if (label) label.textContent = `비 올 때 동선 보기${probTag}`;
  btn.classList.toggle('is-rain-alert', prob >= 60);
}

// The button jumps to the single Plan B box below the timeline
function toggleRainPlanMode() {
  const box = document.getElementById('dayPlanBBox');
  if (!box) return;
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  box.classList.remove('is-flash');
  void box.offsetWidth;
  box.classList.add('is-flash');
}

function renderPlanBSteps(meta) {
  const el = document.getElementById('dayPlanBText');
  if (!el || !meta) return;
  el.innerHTML = `<ol class="rain-quick-list">${(meta.rainSteps || [])
    .map(s => `<li><span class="rain-step-time">${escapeHtml(s.time)}</span><span>${escapeHtml(s.text)}</span></li>`)
    .join('')}</ol>`;
}

function getScheduleItems() {
  const depNo = appState.flight.depFlightNo || 'KE787';
  const retNo = appState.flight.retFlightNo || 'KE792';
  const depT = appState.flight.depTime ? ` (${appState.flight.depTime})` : '';
  const retT = appState.flight.retTime ? ` (${appState.flight.retTime})` : '';

  return {
    1: [
      {
        id: 'd1-1',
        startAt: '2026-12-18T07:45:00+09:00',
        endAt: '2026-12-18T10:20:00+09:00',
        time: `오전 · 대한항공 ${depNo}${depT}`,
        title: `${depNo} 입국 & 공항→호텔 택시 이동`,
        desc: `${depNo} 입국 → 국제선 1층 택시 승강장 · 15~20분 · 약 ¥1,800~2,500 (현금·카드)`,
        mapQuery: 'Fukuoka Airport International Terminal',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=Fukuoka+Airport+International+Terminal&destination=The+Royal+Park+Canvas+Fukuoka+Nakasu&travelmode=driving',
        hopLabel: '공항→숙소 경로',
        highlight: false
      },
      {
        id: 'd1-2',
        startAt: '2026-12-18T10:20:00+09:00',
        endAt: '2026-12-18T11:20:00+09:00',
        time: '숙소 경유 · 캐리어 보관',
        title: '더 로얄 파크 캔버스 후쿠오카 나카스 캐리어 보관',
        desc: '프런트에 「チェックイン前に荷物を預かっていただけますか？」로 캐리어 3개 맡기기',
        mapQuery: 'The Royal Park Canvas Fukuoka Nakasu',
        highlight: false
      },
      {
        id: 'd1-3',
        startAt: '2026-12-18T11:20:00+09:00',
        endAt: '2026-12-18T13:45:00+09:00',
        time: '점심 (11:30~13:30 권장)',
        title: '점심 식사 (나카스 · 텐진 · 오호리 동선)',
        desc: '12/18 모두 영업 · 야부킨(~15:00, 소진 마감) · 핫코 쇼쿠도(~14:00) · 돈카츠 요시다(~14:30)',
        mapQuery: 'Tenjin Fukuoka',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=The+Royal+Park+Canvas+Fukuoka+Nakasu&destination=Tenjin+Fukuoka&travelmode=walking',
        hopLabel: '숙소→텐진 도보',
        highlight: false
      },
      {
        id: 'd1-4',
        startAt: '2026-12-18T13:45:00+09:00',
        endAt: '2026-12-18T15:30:00+09:00',
        time: '14:15 · 14:45 (총 2명 예약)',
        title: '폰타나 클리닉 텐진 (FONTANA CLINIC 天神)',
        desc: '今泉1-18-23 2층 · 도보 15~20분 / 버스 10~15분(「今泉一丁目」) · 14:15 / 14:45 · 여권·예약내역 지참',
        mapQuery: '福岡県福岡市中央区今泉1-18-23 FONTANA CLINIC',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=The+Royal+Park+Canvas+Fukuoka+Nakasu&destination=%E7%A6%8F%E5%B2%A1%E7%9C%8C%E7%A6%8F%E5%B2%A1%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E4%BB%8A%E6%B3%891-18-23&travelmode=walking',
        hopLabel: '숙소→클리닉 길찾기',
        highlight: true
      },
      {
        id: 'd1-5',
        startAt: '2026-12-18T15:30:00+09:00',
        endAt: '2026-12-18T18:00:00+09:00',
        time: '오후 산책 (일몰 17:13 전)',
        title: '오호리공원 산책 · 일본정원(16:45 마감) · 미술관(17:00 마감)',
        desc: '15:30 이동 → 일본정원(16:45 마감) 또는 시 미술관(17:00 마감) → 17:13 일몰 무렵 호수 산책',
        mapQuery: 'Ohori Park Fukuoka',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=%E7%A6%8F%E5%B2%A1%E7%9C%8C%E7%A6%8F%E5%B2%A1%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E4%BB%8A%E6%B3%891-18-23&destination=Ohori+Park+Fukuoka&travelmode=transit',
        hopLabel: '클리닉→오호리 길찾기',
        highlight: false
      },
      {
        id: 'd1-6',
        startAt: '2026-12-18T18:00:00+09:00',
        endAt: '2026-12-18T23:00:00+09:00',
        time: '저녁 · 숙소 복귀',
        title: '숙소 체크인 및 나카스 저녁 시간',
        desc: '지하철 공항선으로 나카스카와바타 복귀 → 체크인·저녁 → 나카스 일루미네이션 → 귀빈관 산타 광장(~22:00) → 텐진 마켓(~23:00)',
        mapQuery: 'Nakasu Fukuoka',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=Ohori+Park+Fukuoka&destination=The+Royal+Park+Canvas+Fukuoka+Nakasu&travelmode=transit',
        hopLabel: '오호리→숙소 길찾기',
        highlight: false
      }
    ],
    2: [
      {
        id: 'd2-1',
        startAt: '2026-12-19T07:30:00+09:00',
        endAt: '2026-12-19T09:00:00+09:00',
        time: '아침 · 호텔 조식',
        title: '호텔 조식',
        desc: '더 로얄 파크 캔버스 후쿠오카 나카스에서 호텔 조식으로 하루를 시작합니다.',
        mapQuery: 'The Royal Park Canvas Fukuoka Nakasu',
        highlight: false
      },
      {
        id: 'd2-2',
        startAt: '2026-12-19T09:00:00+09:00',
        endAt: '2026-12-19T14:30:00+09:00',
        time: '오전~낮 · 다자이후 (06:30~18:30)',
        title: '다자이후 관광 (다자이후 텐만구 & 참배길)',
        desc: '니시테츠 텐진 → 후츠카이치 환승 → 다자이후(중앙 개찰구) · 텐만구 참배와 우메가에모치',
        mapQuery: 'Dazaifu Tenmangu Fukuoka',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=The+Royal+Park+Canvas+Fukuoka+Nakasu&destination=Dazaifu+Tenmangu+Fukuoka&travelmode=transit',
        hopLabel: '숙소→다자이후 길찾기',
        highlight: false
      },
      {
        id: 'd2-3',
        startAt: '2026-12-19T14:30:00+09:00',
        endAt: '2026-12-19T22:00:00+09:00',
        time: '오후~저녁 · 하카타역',
        title: '하카타역 이동 & 쇼핑·모츠나베 저녁',
        desc: '버스 「타비토」나 전철로 하카타역 → 17:00~18:30 크리스마스 마켓 → 쇼핑 → 모츠나베 저녁 → 숙소',
        mapQuery: 'Hakata Station Fukuoka',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=Dazaifu+Tenmangu+Fukuoka&destination=Hakata+Station+Fukuoka&travelmode=transit',
        hopLabel: '다자이후→하카타 길찾기',
        highlight: false
      }
    ],
    3: [
      {
        id: 'd3-1',
        startAt: '2026-12-20T07:30:00+09:00',
        endAt: '2026-12-20T10:50:00+09:00',
        time: '아침 · 호텔 조식 & 체크아웃',
        title: '호텔 조식 & 체크아웃 (마운자로 펜·아이스젤 챙기기)',
        desc: '프런트에서 아이스젤 찾기 · 마운자로 펜과 함께 보냉백에 넣어 기내로',
        mapQuery: 'The Royal Park Canvas Fukuoka Nakasu',
        highlight: true
      },
      {
        id: 'd3-2',
        startAt: '2026-12-20T10:50:00+09:00',
        endAt: '2026-12-20T15:10:00+09:00',
        time: `오전~오후 · 대한항공 ${retNo}${retT}`,
        title: `후쿠오카 공항 이동 & ${retNo} 귀국`,
        desc: `11:30~11:45 국제선 도착 · 면세품 있으면 짐 부치기 전 3층 J~M 앞 세관 키오스크 → 체크인 → ${retNo} 탑승 (마운자로 펜은 기내)`,
        mapQuery: 'Fukuoka Airport International Terminal',
        hopUrl: 'https://www.google.com/maps/dir/?api=1&origin=The+Royal+Park+Canvas+Fukuoka+Nakasu&destination=Fukuoka+Airport+International+Terminal&travelmode=driving',
        hopLabel: '숙소→공항 길찾기',
        highlight: false
      }
    ]
  };
}

function selectDay(day) {
  appState.selectedDay = day;
  saveAppState();

  document.querySelectorAll('.day-tab').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.day) === day);
  });

  const meta = DAY_META[day];
  const sunEl = document.getElementById('daySunCutoff');
  if (meta && sunEl) {
    sunEl.innerHTML = `<i class="fa-solid fa-sun"></i><span>${escapeHtml(meta.sunCutoff)}</span>`;
  }
  renderPlanBSteps(meta);

  const canalBox = document.getElementById('sec-rain-canal');
  if (canalBox) {
    canalBox.hidden = day === 1;
  }

  const advisoryBox = document.getElementById('day3AdvisoryBox');
  if (advisoryBox) {
    advisoryBox.style.display = day === 3 ? 'block' : 'none';
  }

  updateRainButton();
  renderDecemberCalendar();
  renderTimeline();
}

function toggleStepDone(stepId) {
  appState.completedSteps[stepId] = !appState.completedSteps[stepId];
  saveAppState();
  renderTimeline();
}

// Lead with the main action, then show time / cost / caution bits as
// separate lines so a long " · "-joined sentence is easy to scan.
function renderTimelineDesc(desc) {
  const parts = String(desc || '')
    .split(' · ')
    .map(p => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) return `<p class="timeline-desc">${escapeHtml(desc || '')}</p>`;
  const [lead, ...rest] = parts;
  return `
          <p class="timeline-desc timeline-lead">${escapeHtml(lead)}</p>
          <ul class="timeline-meta">${rest.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`;
}

// "지금 진행 중" / "다음 일정" are decided across the whole trip, so only
// one step in all three days can be "다음 일정".
function getLiveStepStates() {
  const nowMs = Date.now();
  const states = {};
  let foundNow = false;
  let nextId = null;
  const all = getScheduleItems();
  const items = [1, 2, 3].flatMap(d => all[d] || []);

  for (const item of items) {
    if (!item.startAt || !item.endAt) continue;
    const s = new Date(item.startAt).getTime();
    const e = new Date(item.endAt).getTime();
    if (nowMs >= s && nowMs <= e) {
      states[item.id] = 'now';
      foundNow = true;
    } else if (!nextId && nowMs < s && !appState.completedSteps[item.id]) {
      nextId = item.id;
    }
  }
  if (!foundNow && nextId) {
    states[nextId] = 'next';
  }
  return states;
}

function renderTimeline() {
  const list = document.getElementById('timelineList');
  const items = getScheduleItems()[appState.selectedDay] || [];

  const doneCount = items.filter(i => appState.completedSteps[i.id]).length;
  const pill = document.getElementById('dayProgressPill');
  if (pill) {
    pill.textContent = `완료 ${doneCount} / ${items.length}`;
  }

  const liveStates = getLiveStepStates();

  list.innerHTML = items
    .map(item => {
      const isDone = Boolean(appState.completedSteps[item.id]);
      const liveState = isDone ? '' : liveStates[item.id] || '';
      const cls = `timeline-item${item.highlight ? ' highlight' : ''}${isDone ? ' completed' : ''}${liveState ? ' is-' + liveState : ''}`;
      const liveBadge =
        liveState === 'now'
          ? '<span class="timeline-live-badge live-now"><i class="fa-solid fa-circle"></i> 지금 진행 중</span>'
          : liveState === 'next'
            ? '<span class="timeline-live-badge live-next">다음 일정</span>'
            : '';
      return `
        <article class="${cls}">
          <span class="timeline-marker" aria-hidden="true"></span>
          <div class="timeline-head">
            <div class="timeline-time">${escapeHtml(item.time)}${liveBadge}</div>
            <div class="timeline-actions">
              ${
                item.hopUrl
                  ? `<a href="${item.hopUrl}" target="_blank" rel="noopener noreferrer" class="timeline-hop-chip"><i class="fa-solid fa-diamond-turn-right"></i> ${escapeHtml(item.hopLabel || '길찾기')}</a>`
                  : ''
              }
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}" target="_blank" rel="noopener noreferrer" class="timeline-map-chip">
                <i class="fa-solid fa-map-pin"></i> 지도
              </a>
              <button type="button" class="timeline-done-btn${isDone ? ' is-done' : ''}" onclick="toggleStepDone('${item.id}')">
                <i class="fa-solid ${isDone ? 'fa-check' : 'fa-circle-check'}"></i> ${isDone ? '완료됨' : '체크'}
              </button>
            </div>
          </div>
          <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
          ${renderTimelineDesc(item.desc)}
        </article>
      `;
    })
    .join('');
}

function getAllRestaurants() {
  return [...DEFAULT_RESTAURANTS, ...(appState.customRestaurants || [])];
}

function setRestaurantRoute(route) {
  appState.activeRoute = route;
  saveAppState();

  document.querySelectorAll('#sec-restaurants .filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.route === route);
  });

  renderRestaurants();
}

function toggleFavoriteSpot(id) {
  const idx = appState.favorites.indexOf(id);
  if (idx >= 0) {
    appState.favorites.splice(idx, 1);
    showToast('찜 목록에서 제외했습니다.');
  } else {
    appState.favorites.push(id);
    showToast('가고 싶은 맛집으로 찜했습니다.');
  }
  saveAppState();
  renderRestaurants();
}

function deleteCustomSpot(id) {
  appState.customRestaurants = appState.customRestaurants.filter(r => r.id !== id);
  appState.favorites = appState.favorites.filter(fid => fid !== id);
  saveAppState();
  renderRestaurants();
  showToast('추가한 맛집을 삭제했습니다.');
}

function toggleAddSpotPanel() {
  const panel = document.getElementById('addSpotPanel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    document.getElementById('spotNameInput').focus();
  }
}

function handleAddCustomSpot(event) {
  event.preventDefault();
  const name = document.getElementById('spotNameInput').value.trim();
  if (!name) return;
  const route = document.getElementById('spotRouteSelect').value;
  const menu = document.getElementById('spotMenuInput').value.trim() || '추천 메뉴 메모';
  const price = document.getElementById('spotPriceInput').value.trim() || '현지 가격 참고';
  const note = document.getElementById('spotNoteInput').value.trim() || '내가 추가한 후쿠오카 맛집';

  appState.customRestaurants.push({
    id: 'custom-' + Date.now(),
    route,
    tag: '내 추가 맛집',
    name,
    menu,
    price,
    note,
    mapQuery: `${name} Fukuoka`,
    isCustom: true
  });

  event.target.reset();
  document.getElementById('addSpotPanel').classList.add('hidden');
  saveAppState();
  renderRestaurants();
  showToast('새로운 맛집이 추가되었습니다.');
}

function renderRestaurants() {
  const grid = document.getElementById('restaurantGrid');
  if (!grid) return;

  const allItems = getAllRestaurants();
  const favBadge = document.getElementById('favCountBadge');
  if (favBadge) favBadge.textContent = appState.favorites.length;

  let items = allItems;
  if (appState.activeRoute === '찜한 곳') {
    items = allItems.filter(item => appState.favorites.includes(item.id));
  } else if (appState.activeRoute !== '전체') {
    items = allItems.filter(item => item.route === appState.activeRoute);
  }

  if (!items.length) {
    grid.innerHTML =
      '<div style="grid-column:1/-1; text-align:center; padding:32px 12px; font-size:0.86rem; color:var(--ink-muted);">표시할 음식점이 없습니다. 마음에 드는 식당의 하트(찜)를 눌러 저장해 보세요.</div>';
    return;
  }

  grid.innerHTML = items
    .map(item => {
      const isFav = appState.favorites.includes(item.id);
      return `
        <article class="restaurant-card">
          <div>
            <div class="rest-top">
              <span class="pill pill-vermilion">${escapeHtml(item.tag)}</span>
              <span class="rest-price">${escapeHtml(item.price)}</span>
            </div>
            <h3 class="rest-name">${escapeHtml(item.name)}</h3>
            ${
              item.badges && item.badges.length
                ? `<div class="spot-meta-badges">${item.badges
                    .map(b => `<span class="mini-badge mini-badge-${escapeHtml(b.tone || 'indoor')}">${escapeHtml(b.text)}</span>`)
                    .join('')}</div>`
                : ''
            }
            <div class="rest-menu">
              <i class="fa-solid fa-bowl-food"></i>${escapeHtml(item.menu)}
            </div>
            <p class="rest-note">${escapeHtml(item.note)}</p>
          </div>
          <div class="rest-footer">
            <span class="rest-route-label">${escapeHtml(item.route)}</span>
            <div class="rest-actions">
              <button type="button" class="btn-fav${isFav ? ' active' : ''}" onclick="toggleFavoriteSpot('${item.id}')">
                <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i> ${isFav ? '찜됨' : '찜'}
              </button>
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:5px 10px; font-size:0.8rem;">
                <i class="fa-solid fa-map-pin"></i> 지도
              </a>
              ${
                item.isCustom
                  ? `<button type="button" class="btn-icon-remove" onclick="deleteCustomSpot('${item.id}')" title="삭제"><i class="fa-solid fa-trash-can"></i></button>`
                  : ''
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function getTripDiffDays() {
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const depUtc = Date.UTC(2026, 11, 18);
  return Math.round((depUtc - todayUtc) / (1000 * 60 * 60 * 24));
}

function openShopImageModal(src, title, jpName) {
  const modal = document.getElementById('shopImgModal');
  const img = document.getElementById('shopImgPreview');
  const stage = img ? img.parentElement : null;
  const titleEl = document.getElementById('shopImgTitle');
  const jpEl = document.getElementById('shopImgJp');
  if (!modal || !img) return;
  if (src) {
    img.src = src;
    img.alt = title || '제품 사진';
    if (stage) stage.style.display = 'flex';
  } else {
    img.removeAttribute('src');
    if (stage) stage.style.display = 'none';
  }
  if (titleEl) titleEl.textContent = title || '';
  if (jpEl) jpEl.textContent = jpName || '';
  modal.classList.add('open');
}

function closeShopImageModal() {
  const modal = document.getElementById('shopImgModal');
  if (modal) modal.classList.remove('open');
}

function encodeUtf8Base64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach(b => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeUtf8Base64(b64) {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function copyShoppingSyncLink() {
  const notes = {};
  document.querySelectorAll('.shopping-note-input[data-shop-note]').forEach(el => {
    const val = el.value.trim();
    if (val) notes[el.dataset.shopNote] = val;
  });
  const checked = Object.keys(appState.shoppingChecked || {}).filter(k => appState.shoppingChecked[k]);
  if (!Object.keys(notes).length && !checked.length) {
    showToast('먼저 특기사항을 입력하거나 품목을 체크해 주세요.');
    return;
  }
  const payload = encodeUtf8Base64(JSON.stringify({ n: notes, c: checked }));
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set('shop', payload);
  url.hash = 'sec-taxfree';
  copyTextSafe(url.toString(), '동기화 링크를 복사했습니다. 카톡 등으로 휴대폰에서 열어 주세요!');
}

function importShoppingSyncFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get('shop');
  if (!encoded) return;
  try {
    const data = JSON.parse(decodeUtf8Base64(encoded));
    if (data && typeof data === 'object') {
      if (data.n && typeof data.n === 'object') {
        appState.shoppingNotes = { ...(appState.shoppingNotes || {}), ...data.n };
      }
      if (Array.isArray(data.c)) {
        const nextChecked = { ...(appState.shoppingChecked || {}) };
        data.c.forEach(id => {
          nextChecked[id] = true;
        });
        appState.shoppingChecked = nextChecked;
      }
      saveAppState();
      showToast('다른 기기의 쇼핑 특기사항을 불러와 저장했습니다!');
    }
  } catch (e) {
    console.warn('Invalid shop sync payload:', e);
  }
  params.delete('shop');
  const cleanSearch = params.toString();
  const cleanUrl = window.location.pathname + (cleanSearch ? '?' + cleanSearch : '') + window.location.hash;
  if (history.replaceState) {
    history.replaceState(null, '', cleanUrl);
  }
}

function toggleShoppingItem(id) {
  if (!appState.shoppingChecked) appState.shoppingChecked = {};
  appState.shoppingChecked[id] = !appState.shoppingChecked[id];
  saveAppState();
  renderShoppingListState();
}

function updateShoppingNote(id, value) {
  if (!appState.shoppingNotes) appState.shoppingNotes = {};
  appState.shoppingNotes[id] = value;
  saveAppState();
}

function saveShoppingNoteBtn(id, btnEl) {
  const input = document.querySelector(`.shopping-note-input[data-shop-note="${id}"]`);
  const val = input ? input.value.trim() : '';
  if (!appState.shoppingNotes) appState.shoppingNotes = {};
  appState.shoppingNotes[id] = val;
  saveAppState();
  if (btnEl) {
    btnEl.classList.add('saved');
    btnEl.textContent = '저장됨';
    clearTimeout(btnEl._saveTimer);
    btnEl._saveTimer = setTimeout(() => {
      btnEl.classList.remove('saved');
      btnEl.textContent = '저장';
    }, 1600);
  }
  showToast(val ? '특기사항이 저장되었습니다.' : '특기사항을 비웠습니다.');
}

function renderShoppingListState() {
  const rows = document.querySelectorAll('#shoppingItemsList .shopping-item-row[data-shop-id]');
  if (!rows.length) return;
  const checkedMap = appState.shoppingChecked || {};
  const notesMap = appState.shoppingNotes || {};
  let doneCount = 0;
  rows.forEach(row => {
    const id = row.dataset.shopId;
    const isDone = Boolean(checkedMap[id]);
    if (isDone) doneCount++;
    const label = row.querySelector('.shopping-item');
    if (label) label.classList.toggle('done', isDone);
    const cb = row.querySelector('input[type="checkbox"]');
    if (cb) cb.checked = isDone;
    const noteInput = row.querySelector('.shopping-note-input');
    if (noteInput && noteInput !== document.activeElement) {
      noteInput.value = notesMap[id] || '';
    }
  });
  const pill = document.getElementById('shoppingProgressPill');
  if (pill) {
    pill.textContent = `${doneCount} / ${rows.length} 완료`;
  }
}

function setTodoStage(stage) {
  appState.activeTodoStage = stage;
  saveAppState();
  document.querySelectorAll('.todo-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.stage === stage);
  });
  renderCountdownTodos();
}

function toggleTodoItem(id) {
  appState.todoChecked[id] = !appState.todoChecked[id];
  saveAppState();
  renderCountdownTodos();
}

function confirmResetTodos() {
  openConfirm(
    '출발 전 To-Do 초기화',
    '체크해 둔 출발 전 To-Do 항목을 모두 해제할까요?',
    () => {
      appState.todoChecked = {};
      saveAppState();
      renderCountdownTodos();
      showToast('출발 전 To-Do 체크가 초기화되었습니다.');
    }
  );
}

function renderCountdownTodos() {
  const container = document.getElementById('todoStageList');
  if (!container) return;

  const allItems = COUNTDOWN_TODOS.flatMap(g => g.items);
  const doneTotal = allItems.filter(i => appState.todoChecked[i.id]).length;
  const pct = allItems.length ? Math.round((doneTotal / allItems.length) * 100) : 0;

  const progText = document.getElementById('todoProgressText');
  const progBar = document.getElementById('todoProgressBar');
  if (progText) progText.textContent = `${doneTotal} / ${allItems.length} (${pct}%)`;
  if (progBar) progBar.style.width = `${pct}%`;

  const diffDays = getTripDiffDays();
  const visibleGroups =
    appState.activeTodoStage === '전체'
      ? COUNTDOWN_TODOS
      : COUNTDOWN_TODOS.filter(g => g.stage === appState.activeTodoStage);

  container.innerHTML = visibleGroups
    .map(group => {
      const isToday = diffDays >= group.minDiff && diffDays <= group.maxDiff;
      const stageDone = group.items.filter(i => appState.todoChecked[i.id]).length;
      return `
        <div class="todo-stage-group${isToday ? ' is-today' : ''}">
          <div class="todo-stage-head">
            <div class="todo-stage-title-wrap">
              <span class="todo-stage-badge">${escapeHtml(group.stage)}</span>
              ${isToday ? '<span class="todo-today-tag">지금 점검</span>' : ''}
              <h3 class="todo-stage-title">${escapeHtml(group.dateLabel)}</h3>
            </div>
            <span class="todo-stage-count">${stageDone} / ${group.items.length}</span>
          </div>
          <ul class="todo-items-ul">
            ${group.items
              .map(item => {
                const checked = Boolean(appState.todoChecked[item.id]);
                return `
                  <li>
                    <label class="todo-item${checked ? ' done' : ''}">
                      <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleTodoItem('${item.id}')" />
                      <span class="todo-item-content">
                        <span class="todo-item-title">${escapeHtml(item.title)}</span>
                        <span class="todo-item-detail">— ${escapeHtml(item.detail)}</span>
                      </span>
                    </label>
                  </li>
                `;
              })
              .join('')}
          </ul>
        </div>
      `;
    })
    .join('');
}

function setChecklistCategory(cat) {
  appState.activeCat = cat;
  saveAppState();
  document.querySelectorAll('.cat-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderChecklist();
}

function renderChecklist() {
  const total = appState.checklist.length;
  const doneCount = appState.checklist.filter(item => item.done).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  document.getElementById('checklistProgressText').textContent = `${doneCount} / ${total} (${pct}%)`;
  document.getElementById('checklistProgressBar').style.width = `${pct}%`;

  const filtered =
    appState.activeCat === '전체'
      ? appState.checklist
      : appState.checklist.filter(item => item.cat === appState.activeCat);

  const ul = document.getElementById('checklistItems');
  if (!filtered.length) {
    ul.innerHTML =
      '<li style="font-size:0.86rem; color:var(--ink-muted); font-style:italic; text-align:center; padding:18px 0;">해당 카테고리에 준비물이 없습니다.</li>';
    return;
  }

  ul.innerHTML = filtered
    .map(
      item => `
      <li class="check-item${item.done ? ' done' : ''}">
        <label class="check-label">
          <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleChecklistItem('${item.id}')" />
          <span class="check-text">${escapeHtml(item.text)}</span>
        </label>
        <span class="check-cat-tag">${escapeHtml(item.cat)}</span>
        <button type="button" class="btn-icon-remove" onclick="deleteChecklistItem('${item.id}')" title="삭제" aria-label="항목 삭제">
          <i class="fa-solid fa-trash-can" style="font-size:0.8rem;"></i>
        </button>
      </li>
    `
    )
    .join('');
}

function toggleChecklistItem(id) {
  const item = appState.checklist.find(i => i.id === id);
  if (!item) return;
  item.done = !item.done;
  saveAppState();
  renderChecklist();
}

function handleAddChecklist(event) {
  event.preventDefault();
  const textInput = document.getElementById('newCheckText');
  const catSelect = document.getElementById('newCheckCat');
  const text = textInput.value.trim();
  if (!text) return;

  appState.checklist.push({
    id: 'item-' + Date.now(),
    text,
    cat: catSelect.value,
    done: false
  });
  textInput.value = '';
  saveAppState();
  renderChecklist();
  showToast('준비물이 추가되었습니다.');
}

function deleteChecklistItem(id) {
  appState.checklist = appState.checklist.filter(i => i.id !== id);
  saveAppState();
  renderChecklist();
  showToast('준비물이 삭제되었습니다.');
}

function confirmResetChecklist() {
  openConfirm(
    '준비물 목록 초기화',
    '체크 내역과 추가한 항목을 지우고 전체 기본 준비물 목록(16개 항목)으로 되돌릴까요?',
    () => {
      appState.checklist = DEFAULT_CHECKLIST.map(i => ({ ...i }));
      saveAppState();
      renderChecklist();
      showToast('전체 기본 준비물 목록으로 초기화되었습니다.');
    }
  );
}

function renderBudgetSummary() {
  const rate = Math.max(1, Number(appState.fx.rate) || 821.88);
  const rows = document.querySelectorAll('#budgetList [data-jpy-per]');
  if (!rows.length) return;
  let perPersonJpy = 0;
  rows.forEach(el => {
    perPersonJpy += Number(el.dataset.jpyPer) || 0;
  });
  const groupJpy = perPersonJpy * 3;
  const perPersonKrw = Math.round(((perPersonJpy / 100) * rate) / 100) * 100;
  const groupKrw = Math.round(((groupJpy / 100) * rate) / 100) * 100;

  const ppJpyEl = document.getElementById('budgetPerPersonJpy');
  const ppKrwEl = document.getElementById('budgetPerPersonKrw');
  const gpJpyEl = document.getElementById('budgetGroupJpy');
  const gpKrwEl = document.getElementById('budgetGroupKrw');
  if (ppJpyEl) ppJpyEl.textContent = `¥${perPersonJpy.toLocaleString()}`;
  if (ppKrwEl) ppKrwEl.textContent = `약 ₩${perPersonKrw.toLocaleString()}`;
  if (gpJpyEl) gpJpyEl.textContent = `¥${groupJpy.toLocaleString()}`;
  if (gpKrwEl) gpKrwEl.textContent = `약 ₩${groupKrw.toLocaleString()}`;
}

function updateFxRateDisplay() {
  const rate = Number(appState.fx.rate) || 821.88;
  const rateEl = document.getElementById('fxLiveRateText');
  const badgeEl = document.getElementById('fxUpdatedBadge');
  if (rateEl) {
    rateEl.textContent = `100엔 = ₩${rate.toFixed(1)}`;
  }
  if (badgeEl && appState.fx.updatedAt) {
    badgeEl.textContent = appState.fx.updatedAt;
  }
  renderBudgetSummary();
}

async function fetchLiveFxRate(showFeedback = false) {
  const badgeEl = document.getElementById('fxUpdatedBadge');
  const btnEl = document.getElementById('fxRefreshBtn');
  if (badgeEl) badgeEl.textContent = '조회 중…';
  if (btnEl) btnEl.disabled = true;

  let newRate = null;
  let dateTag = '';

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/JPY');
    if (res.ok) {
      const data = await res.json();
      if (data && data.rates && typeof data.rates.KRW === 'number') {
        newRate = Number((data.rates.KRW * 100).toFixed(2));
        const d = data.time_last_update_utc ? new Date(data.time_last_update_utc) : new Date();
        dateTag = `${d.getMonth() + 1}/${d.getDate()} 기준`;
      }
    }
  } catch (e) {
    // Fallback to frankfurter.dev below
  }

  if (!newRate) {
    try {
      const res2 = await fetch('https://api.frankfurter.dev/v1/latest?base=JPY&symbols=KRW');
      if (res2.ok) {
        const data2 = await res2.json();
        if (data2 && data2.rates && typeof data2.rates.KRW === 'number') {
          newRate = Number((data2.rates.KRW * 100).toFixed(2));
          dateTag = data2.date ? `${data2.date.slice(5).replace('-', '/')} 기준` : '최신 기준';
        }
      }
    } catch (e2) {
      // Keep cached rate
    }
  }

  if (btnEl) btnEl.disabled = false;

  if (newRate) {
    appState.fx.rate = newRate;
    appState.fx.updatedAt = dateTag;
    updateFxRateDisplay();
    convertCurrency('jpy');
    if (showFeedback) {
      showToast(`최신 환율(100엔 = ₩${newRate.toFixed(1)})을 불러왔습니다.`);
    }
  } else {
    if (badgeEl) badgeEl.textContent = appState.fx.updatedAt || '오프라인(저장값)';
    updateFxRateDisplay();
    if (showFeedback) {
      showToast('오프라인 상태라 마지막 저장 환율을 표시합니다.');
    }
  }
}

/* --------------------------------------------------------------------------
   Live weather (Open-Meteo, no API key) — falls back to the last cached
   forecast, then to the climate-average values written in index.html.
   -------------------------------------------------------------------------- */
const WEATHER_CACHE_KEY = 'fukuoka_2026_weather_cache_v1';
const WEATHER_DATES = ['2026-12-18', '2026-12-19', '2026-12-20'];
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=33.5902&longitude=130.4017' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max' +
  `&timezone=Asia%2FTokyo&start_date=${WEATHER_DATES[0]}&end_date=${WEATHER_DATES[WEATHER_DATES.length - 1]}`;

function describeWeatherCode(code) {
  if (code === 0) return { label: '맑음', pill: 'pill-gold' };
  if (code === 1) return { label: '대체로 맑음', pill: 'pill-gold' };
  if (code === 2) return { label: '구름 조금', pill: 'pill-pine' };
  if (code === 3) return { label: '흐림', pill: 'pill-indigo' };
  if (code === 45 || code === 48) return { label: '안개', pill: 'pill-indigo' };
  if (code >= 51 && code <= 57) return { label: '이슬비', pill: 'pill-indigo' };
  if (code >= 61 && code <= 67) return { label: '비', pill: 'pill-vermilion' };
  if (code >= 71 && code <= 77) return { label: '눈', pill: 'pill-indigo' };
  if (code >= 80 && code <= 82) return { label: '소나기', pill: 'pill-vermilion' };
  if (code === 85 || code === 86) return { label: '눈 소나기', pill: 'pill-indigo' };
  if (code >= 95) return { label: '뇌우', pill: 'pill-vermilion' };
  return { label: '예보 확인', pill: 'pill-indigo' };
}

function renderWeather(cache) {
  if (!cache || !cache.daily) return false;
  const d = cache.daily;
  let rendered = 0;
  WEATHER_DATES.forEach((date, i) => {
    const idx = (d.time || []).indexOf(date);
    if (idx < 0) return;
    const hi = d.temperature_2m_max[idx];
    const lo = d.temperature_2m_min[idx];
    if (typeof hi !== 'number' || typeof lo !== 'number') return;
    const n = i + 1;
    const info = describeWeatherCode(d.weather_code[idx]);
    const rain = d.precipitation_probability_max ? d.precipitation_probability_max[idx] : null;
    const wind = d.wind_speed_10m_max ? d.wind_speed_10m_max[idx] : null;

    const pill = document.getElementById(`wxPill${n}`);
    if (pill) {
      pill.className = `pill ${info.pill}`;
      pill.textContent = info.label;
    }
    const loEl = document.getElementById(`wxLo${n}`);
    const hiEl = document.getElementById(`wxHi${n}`);
    if (loEl) loEl.textContent = `${Math.round(lo)}℃`;
    if (hiEl) hiEl.textContent = `${Math.round(hi)}℃`;
    const bar = document.getElementById(`wxBar${n}`);
    if (bar) bar.style.width = `${Math.max(10, Math.min(100, Math.round((hi / 16.5) * 100)))}%`;

    const note = document.getElementById(`wxNote${n}`);
    if (note) {
      const parts = [];
      if (typeof rain === 'number') parts.push(`강수 확률 ${rain}%`);
      if (typeof wind === 'number') parts.push(`최대 풍속 ${(wind / 3.6).toFixed(1)}m/s`);
      let tip = '';
      if (typeof rain === 'number' && rain >= 60) tip = '☔ 우산·방수 신발 필수';
      else if (typeof rain === 'number' && rain >= 30) tip = '🌂 접이식 우산 챙기기';
      else if (typeof wind === 'number' && wind >= 30) tip = '💨 바람 강함 · 방풍 외투';
      else if (lo <= 3) tip = '🧣 매우 추움 · 방한 소품';
      note.textContent = parts.join(' · ') + (tip ? ` — ${tip}` : '');
      note.classList.toggle('is-rain', typeof rain === 'number' && rain >= 60);
      note.hidden = false;
    }
    rendered += 1;
  });
  return rendered > 0;
}

function setWeatherStatus(text, live) {
  const badge = document.getElementById('weatherStatusBadge');
  if (!badge) return;
  badge.textContent = text;
  badge.classList.toggle('is-live', Boolean(live));
}

function formatWeatherStamp(ts) {
  const d = new Date(ts);
  const pad = v => String(v).padStart(2, '0');
  return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function loadCachedWeather() {
  try {
    const cache = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || 'null');
    if (cache && renderWeather(cache)) {
      setWeatherStatus(`예보 · ${formatWeatherStamp(cache.fetchedAt)} 저장본`, false);
      return true;
    }
  } catch (e) {
    // Ignore broken cache
  }
  return false;
}

async function fetchLiveWeather(showFeedback = false) {
  const btn = document.getElementById('weatherRefreshBtn');
  if (btn) btn.disabled = true;
  try {
    const res = await fetch(WEATHER_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const cache = { fetchedAt: Date.now(), daily: data.daily };
    if (!renderWeather(cache)) throw new Error('No forecast for trip dates');
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {
      // Storage full or disabled: still show the live values
    }
    setWeatherStatus(`실시간 예보 · ${formatWeatherStamp(cache.fetchedAt)} 갱신 (Open-Meteo)`, true);
    renderNowPanel();
    updateRainButton();
    if (showFeedback) showToast('최신 날씨 예보를 불러왔습니다.');
  } catch (e) {
    const hasCache = loadCachedWeather();
    if (!hasCache) setWeatherStatus('평년 기준 예상값 (예보를 불러오지 못함)', false);
    if (showFeedback) {
      showToast(hasCache ? '예보를 불러오지 못해 마지막 저장본을 표시합니다.' : '예보를 불러오지 못했습니다.');
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

/* --------------------------------------------------------------------------
   "다음 일정 · 주의할 점" panel — picks the next time-critical events and
   day-specific cautions so the first screen answers "what now?".
   Times are Japan/Korea time (both UTC+9).
   -------------------------------------------------------------------------- */
const KEY_EVENTS = [
  { at: '2026-12-18T05:30:00+09:00', when: '12/18 05:30', title: '인천공항 도착', note: 'KE787 07:45 출발 · 여권·비짓재팬웹 QR', link: '#sec-booking' },
  { at: '2026-12-18T07:45:00+09:00', when: '12/18 07:45', title: 'KE787 인천 → 후쿠오카', note: '09:15 도착', link: '#sec-booking' },
  { at: '2026-12-18T09:15:00+09:00', when: '12/18 09:15', title: '도착 → 택시로 호텔', note: '국제선 1층 택시 승강장 · 캐리어 프런트 보관', link: '#sec-day1-guide' },
  { at: '2026-12-18T14:15:00+09:00', when: '12/18 14:15', title: '폰타나 클리닉 1차 예약', note: '2차 14:45 · 여권·예약내역 지참', link: '#sec-clinic-phrases' },
  { at: '2026-12-18T14:45:00+09:00', when: '12/18 14:45', title: '폰타나 클리닉 2차 예약', note: '今泉1-18-23 2층', link: '#sec-clinic-phrases' },
  { at: '2026-12-19T09:00:00+09:00', when: '12/19 오전', title: '다자이후 이동', note: '니시테츠 텐진 → 후츠카이치 환승 → 다자이후', link: '#sec-schedule' },
  { at: '2026-12-19T17:00:00+09:00', when: '12/19 17:00', title: '하카타역 마켓 · 모츠나베 저녁', note: '토요일 저녁은 예약 권장', link: '#sec-xmas' },
  { at: '2026-12-19T19:00:00+09:00', when: '12/19 저녁', title: 'KE792 온라인 체크인', note: '12/20 13:45 귀국편 좌석 확인', link: '#sec-todo' },
  { at: '2026-12-20T11:30:00+09:00', when: '12/20 11:30', title: '후쿠오카공항 도착', note: '면세품은 체크인 전 3층 J~M 키오스크', link: '#sec-taxfree' },
  { at: '2026-12-20T13:45:00+09:00', when: '12/20 13:45', title: 'KE792 후쿠오카 → 인천', note: '15:10 도착 · 마운자로 펜은 기내', link: '#sec-booking' }
];

function getNowTips(now) {
  const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const tips = [];
  if (ymd < '2026-12-17') {
    tips.push('비짓재팬웹 3명 각각 등록 · QR 저장');
    tips.push('교통은 태그리스 카드 1인 1카드 (카드 앱 해외결제 켜기)');
  } else if (ymd === '2026-12-17') {
    tips.push('KE787 온라인 체크인 · 기내/위탁 짐 분리');
    tips.push('내일 05:30 공항 도착 기준으로 알람');
  } else if (ymd === '2026-12-18') {
    tips.push('여권·클리닉 예약내역 챙기기');
    tips.push('클리닉 오가는 길에 보냉백 구매 (다이소 미츠코시 9층)');
    tips.push('택시는 국제선 1층 승강장');
  } else if (ymd === '2026-12-19') {
    tips.push('저녁에 KE792 온라인 체크인');
    tips.push('보냉백 아직이면 오늘 구매 (다이소·드러그스토어)');
    tips.push('비 오면 저녁은 실내 캐널시티 (분수 쇼·라멘)');
    tips.push('면세 영수증 보관 · 물건은 따로 계산');
  } else if (ymd === '2026-12-20') {
    tips.push('마운자로 펜·아이스젤은 보냉백에 넣어 기내로');
    tips.push('면세품은 손에 들고 → 체크인 전 3층 키오스크');
  }
  // Rain warning from the cached live forecast (today, or day 1 before the trip)
  try {
    const cache = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || 'null');
    const day = ymd < '2026-12-18' ? '2026-12-18' : ymd;
    const idx = cache && cache.daily ? cache.daily.time.indexOf(day) : -1;
    const rain = idx >= 0 ? cache.daily.precipitation_probability_max[idx] : null;
    if (typeof rain === 'number' && rain >= 60) {
      tips.unshift(`☔ ${day.slice(5).replace('-', '/')} 비 ${rain}% · 우산·방수 신발`);
    }
  } catch (e) {
    // No forecast cached yet
  }
  return tips;
}

function renderNowPanel() {
  const panel = document.getElementById('nowPanel');
  if (!panel) return;
  const now = new Date();
  const upcoming = KEY_EVENTS.filter(e => new Date(e.at).getTime() > now.getTime()).slice(0, 2);
  if (!upcoming.length) {
    panel.hidden = true;
    return;
  }
  const phase = document.getElementById('nowPhase');
  const ddayEl = document.getElementById('ddayValue');
  if (phase) phase.textContent = ddayEl ? ddayEl.textContent : '';

  document.getElementById('nowEvents').innerHTML = upcoming
    .map(
      e => `
        <li>
          <a href="${e.link}" class="now-event">
            <span class="now-when">${escapeHtml(e.when)}</span>
            <span class="now-what">${escapeHtml(e.title)}</span>
            <span class="now-note">${escapeHtml(e.note)}</span>
          </a>
        </li>`
    )
    .join('');

  const tips = getNowTips(now);
  document.getElementById('nowTips').innerHTML = tips.map(t => `<li>${escapeHtml(t)}</li>`).join('');
  document.querySelector('.now-tips-title').hidden = tips.length === 0;
  panel.hidden = false;
}

function applyFxPreset(jpyAmount) {
  document.getElementById('jpyInput').value = jpyAmount;
  convertCurrency('jpy');
}

function convertCurrency(source) {
  const jpyInput = document.getElementById('jpyInput');
  const krwInput = document.getElementById('krwInput');
  if (!jpyInput || !krwInput) return;

  const rate = Math.max(1, Number(appState.fx.rate) || 821.88);
  if (source === 'krw') {
    const krw = Number(krwInput.value) || 0;
    const jpy = Math.round((krw / rate) * 100);
    jpyInput.value = jpy;
    appState.fx = { ...appState.fx, rate, jpy, krw };
  } else {
    const jpy = Number(jpyInput.value) || 0;
    const krw = Math.round((jpy / 100) * rate);
    krwInput.value = krw;
    appState.fx = { ...appState.fx, rate, jpy, krw };
  }

  saveAppState();
  const sumEl = document.getElementById('fxSummaryText');
  if (sumEl) {
    sumEl.textContent = `¥${Number(jpyInput.value || 0).toLocaleString()} → 약 ₩${Number(
      krwInput.value || 0
    ).toLocaleString()}`;
  }
  renderBudgetSummary();
}

function updateNavHeightVar() {
  const nav = document.querySelector('.site-nav');
  if (nav) {
    document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
  }
}

const MOBILE_COLLAPSE_IDS = [
  'sec-booking',
  'sec-day1-guide',
  'sec-transit',
  'sec-clinic-route',
  'sec-schedule',
  'sec-ohori',
  'sec-xmas',
  'sec-restaurants',
  'sec-taxfree',
  'sec-weather',
  'sec-todo',
  'sec-tools'
];

function setSectionCollapsed(sec, collapsed) {
  sec.classList.toggle('m-collapsed', collapsed);
  const header = sec.querySelector(':scope > .section-header');
  if (header) header.setAttribute('aria-expanded', String(!collapsed));
}

function collapseAllMobileSections() {
  document.querySelectorAll('.m-collapsible').forEach(sec => {
    setSectionCollapsed(sec, true);
  });
}

async function forceReloadLatest() {
  const btn = document.getElementById('appRefreshBtn');
  if (btn) btn.disabled = true;
  if (!navigator.onLine) {
    if (btn) btn.disabled = false;
    if (typeof showToast === 'function') {
      showToast('오프라인 상태입니다. 저장된 화면으로 동작 중입니다.');
    }
    return;
  }
  if (typeof showToast === 'function') {
    showToast('최신 화면을 불러오는 중입니다…');
  }
  try {
    if ('caches' in window) {
      // Only clear this app's own caches (sw.js uses the 'fukuoka-trip-' prefix);
      // other apps on the same origin (e.g. *.github.io) keep their offline data.
      const keys = await caches.keys();
      await Promise.all(
        keys.filter(k => k.startsWith('fukuoka-trip-')).map(k => caches.delete(k))
      );
    }
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) await reg.update();
    }
  } catch (e) {
    // Ignore cache clear errors
  }
  const url = new URL(window.location.href);
  url.searchParams.set('v', Date.now().toString(36));
  window.location.replace(url.toString());
}

function registerOfflineServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

function goMobileHome(e) {
  if (e) e.preventDefault();
  collapseAllMobileSections();
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.group === 'home');
  });
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (history.replaceState) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  if (window.matchMedia('(max-width: 768px)').matches && typeof showToast === 'function') {
    showToast('초기 화면으로 돌아왔습니다.');
  }
}

function expandSectionFor(target) {
  const sec = target && target.closest ? target.closest('.m-collapsible') : null;
  if (sec && sec.classList.contains('m-collapsed')) {
    setSectionCollapsed(sec, false);
  }
}

function initMobileCollapsibles() {
  if (new URLSearchParams(window.location.search).get('edit') === '1') return;
  if (!window.matchMedia('(max-width: 768px)').matches) return;

  MOBILE_COLLAPSE_IDS.forEach(id => {
    const sec = document.getElementById(id);
    const header = sec ? sec.querySelector(':scope > .section-header') : null;
    if (!sec || !header) return;

    sec.classList.add('m-collapsible');
    header.setAttribute('role', 'button');
    header.setAttribute('tabindex', '0');
    setSectionCollapsed(sec, true);

    header.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      setSectionCollapsed(sec, !sec.classList.contains('m-collapsed'));
    });
    header.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        header.click();
      }
    });
  });

  document.addEventListener(
    'click',
    e => {
      const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      if (!id || id === 'top') return;
      const targetEl = document.getElementById(id);
      if (!targetEl) return;
      e.preventDefault();
      collapseAllMobileSections();
      expandSectionFor(targetEl);
      updateNavHeightVar();
      targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      if (history.replaceState) {
        history.replaceState(null, '', '#' + id);
      }
    },
    true
  );

  if (window.location.hash) {
    expandSectionFor(document.getElementById(window.location.hash.slice(1)));
  }
}

function initScrollSpy() {
  const bottomItems = Array.from(document.querySelectorAll('.bottom-nav-item'));
  const sectionToBottomGroup = {
    '#sec-booking': 'home',
    '#sec-day1-guide': 'move',
    '#sec-transit': 'move',
    '#sec-clinic-route': 'move',
    '#sec-schedule': 'schedule',
    '#sec-ohori': 'explore',
    '#sec-xmas': 'explore',
    '#sec-restaurants': 'explore',
    '#sec-taxfree': 'shop',
    '#sec-weather': 'explore',
    '#sec-todo': 'tools',
    '#sec-tools': 'tools'
  };

  const sections = Object.keys(sectionToBottomGroup)
    .map(sel => document.querySelector(sel))
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          const grp = sectionToBottomGroup[id];
          if (grp) {
            bottomItems.forEach(item => item.classList.toggle('active', item.dataset.group === grp));
          }
        }
      });
    },
    { rootMargin: '-22% 0px -65% 0px' }
  );

  sections.forEach(sec => observer.observe(sec));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  loadAppState();
  updateDDay();
  syncFlightUI();

  const jpyEl = document.getElementById('jpyInput');
  const krwEl = document.getElementById('krwInput');
  if (jpyEl && krwEl) {
    jpyEl.value = appState.fx.jpy ?? 5000;
    krwEl.value = appState.fx.krw ?? 41094;
    updateFxRateDisplay();
    convertCurrency('jpy');
    fetchLiveFxRate(false);
  }

  loadCachedWeather();
  fetchLiveWeather(false);
  renderNowPanel();

  setTodoStage(appState.activeTodoStage || '전체');
  importShoppingSyncFromUrl();
  renderShoppingListState();
  setChecklistCategory(appState.activeCat || '전체');
  // Fall back to 전체 if a saved filter no longer has a tab (e.g. the removed 3일차 filter)
  const knownRoutes = [...document.querySelectorAll('.filter-pill[data-route]')].map(b => b.dataset.route);
  if (!knownRoutes.includes(appState.activeRoute)) appState.activeRoute = '전체';
  setRestaurantRoute(appState.activeRoute);
  // Auto-select today's trip day while traveling (12/18 -> 1, 12/19 -> 2, 12/20 -> 3)
  const nowDate = new Date();
  const todayYmd = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, '0')}-${String(nowDate.getDate()).padStart(2, '0')}`;
  const liveDayMap = { '2026-12-18': 1, '2026-12-19': 2, '2026-12-20': 3 };
  selectDay(liveDayMap[todayYmd] || appState.selectedDay || 1);
  initScrollSpy();
  initMobileCollapsibles();
  updateNavHeightVar();
  registerOfflineServiceWorker();
  window.addEventListener('resize', updateNavHeightVar);
  window.addEventListener('load', updateNavHeightVar);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closePhraseModal();
      closeShopImageModal();
    }
  });
});
