document.addEventListener('DOMContentLoaded', () => {
  const accordionItems = document.querySelectorAll('[data-accordion]');
  const searchForm = document.getElementById('search-form');
  const resultsContainer = document.getElementById('results');
  const emptyState = document.getElementById('empty-state');
  const lastUpdatedEl = document.getElementById('last-updated');

  const availabilityData = [
    {
      id: 'blue-marlin',
      boatName: '블루말린호',
      region: '인천',
      port: '영흥도 진두항',
      species: '광어',
      date: '2025-10-05',
      time: '오후',
      departure: '14:00',
      seatsLeft: 3,
      price: 115000,
      link: '#'
    },
    {
      id: 'sea-breeze',
      boatName: '씨브리즈호',
      region: '통영',
      port: '도남동항',
      species: '참돔',
      date: '2025-10-04',
      time: '새벽',
      departure: '03:30',
      seatsLeft: 6,
      price: 130000,
      link: '#'
    },
    {
      id: 'orange-squid',
      boatName: '오렌지쭈꾸미호',
      region: '군산',
      port: '비응항',
      species: '쭈꾸미',
      date: '2025-10-03',
      time: '오전',
      departure: '06:00',
      seatsLeft: 1,
      price: 90000,
      link: '#'
    },
    {
      id: 'jeju-king',
      boatName: '제주킹호',
      region: '제주',
      port: '김녕항',
      species: '부시리',
      date: '2025-10-06',
      time: '오전',
      departure: '07:00',
      seatsLeft: 5,
      price: 150000,
      link: '#'
    },
    {
      id: 'busan-night',
      boatName: '부산나이트호',
      region: '부산',
      port: '다대포항',
      species: '갈치',
      date: '2025-10-05',
      time: '야간',
      departure: '19:00',
      seatsLeft: 4,
      price: 160000,
      link: '#'
    },
    {
      id: 'youth',
      boatName: '청춘호',
      region: '인천',
      port: '연안부두',
      species: '광어',
      date: '2025-10-04',
      time: '오전',
      departure: '08:30',
      seatsLeft: 7,
      price: 105000,
      link: '#'
    },
    {
      id: 'tongyeong-galchi',
      boatName: '통영스타호',
      region: '통영',
      port: '중앙항',
      species: '갈치',
      date: '2025-10-06',
      time: '야간',
      departure: '18:30',
      seatsLeft: 2,
      price: 155000,
      link: '#'
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ko-KR', {
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    }).format(date);
  };

  const formatPrice = (price) => new Intl.NumberFormat('ko-KR').format(price);

  const renderResults = (items) => {
    resultsContainer.innerHTML = '';

    if (!items.length) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    items
      .slice()
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .forEach((item) => {
        const card = document.createElement('article');
        card.className = 'availability-card';
        card.setAttribute('role', 'listitem');

        const seatChipClass = item.seatsLeft <= 2 ? 'seat-chip low' : 'seat-chip';

        card.innerHTML = `
          <header>
            <div>
              <h3>${item.boatName}</h3>
              <p class="port">${item.region} · ${item.port}</p>
            </div>
            <span class="badge">${item.species}</span>
          </header>
          <dl>
            <div>
              <dt>출조일</dt>
              <dd>${formatDate(item.date)}</dd>
            </div>
            <div>
              <dt>출항 시간</dt>
              <dd>${item.departure} (${item.time})</dd>
            </div>
            <div>
              <dt>남은 좌석</dt>
              <dd><span class="${seatChipClass}">${item.seatsLeft}석</span></dd>
            </div>
            <div>
              <dt>1인 요금</dt>
              <dd><span class="price-tag">₩${formatPrice(item.price)}</span></dd>
            </div>
          </dl>
          <footer>
            <span class="booking-source">제휴 선사 예약 페이지로 연결됩니다.</span>
            <a class="button ghost" href="${item.link}" target="_blank" rel="noopener">예약하기</a>
          </footer>
        `;

        resultsContainer.appendChild(card);
      });
  };

  const applyFilters = () => {
    const region = searchForm?.region?.value ?? 'all';
    const species = searchForm?.species?.value ?? 'all';
    const date = searchForm?.date?.value;
    const time = searchForm?.time?.value ?? 'all';

    const filtered = availabilityData.filter((item) => {
      const matchRegion = region === 'all' || item.region === region;
      const matchSpecies = species === 'all' || item.species === species;
      const matchDate = !date || item.date === date;
      const matchTime = time === 'all' || item.time === time;
      return matchRegion && matchSpecies && matchDate && matchTime;
    });

    renderResults(filtered);
  };

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applyFilters();
    });

    ['region', 'species', 'date', 'time'].forEach((fieldName) => {
      const field = searchForm.querySelector(`[name="${fieldName}"]`);
      field?.addEventListener('change', applyFilters);
    });
  }

  if (lastUpdatedEl) {
    const now = new Date();
    lastUpdatedEl.dateTime = now.toISOString();
    lastUpdatedEl.textContent = new Intl.DateTimeFormat('ko-KR', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(now);
  }

  renderResults(availabilityData);

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion__trigger');
    const panel = item.querySelector('.accordion__panel');

    if (!trigger || !panel) {
      return;
    }

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      accordionItems.forEach((other) => {
        if (other === item) {
          return;
        }

        const otherTrigger = other.querySelector('.accordion__trigger');
        const otherPanel = other.querySelector('.accordion__panel');

        if (otherTrigger && otherPanel) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
    });
  });
});
