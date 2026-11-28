let state = {
    role: 'user',
    activeTab: 'home',
    selectedSportFilter: 'همه',
    selectedLeagueKey: 'اردبیل / جوانان',
    sansBazaarTab: 'swap', // 'swap' or 'finder'
    selectedStoreCategory: 'همه',
    cartCount: 0,
    myBookings: [...INITIAL_BOOKINGS],
    swapAds: [...SWAP_ADS],
    complexes: [...MOCK_COMPLEXES],
    leagues: JSON.parse(JSON.stringify(PROVINCIAL_LEAGUES)),
    playerFinder: [...PLAYER_FINDER_ADS],
    calc: {
        halls: 30,
        slotsPerDay: 5,
        commissionPct: 8,
        slotPrice: 600000
    },
    bookingDraft: {
        complex: null,
        hall: null,
        date: 'فردا - یکشنبه ۲ آذر',
        time: '۱۹:۰۰ - ۲۰:۳۰',
        payMode: 'cash',
        playerCount: 10,
        players: []
    }
};

const NAV_CONFIG = {
    user: [
        { id: 'home', label: 'خانه', icon: 'fa-house' },
        { id: 'complexes', label: 'مجموعه‌ها', icon: 'fa-futbol' },
        { id: 'sans-bazaar', label: 'سانس‌بازار', icon: 'fa-store' },
        { id: 'league', label: 'لیگ استانی', icon: 'fa-trophy' },
        { id: 'store', label: 'فروشگاه', icon: 'fa-bag-shopping' },
        { id: 'my-bookings', label: 'سانس‌های من', icon: 'fa-ticket' }
    ],
    owner: [
        { id: 'owner-dash', label: 'داشبورد درآمد', icon: 'fa-chart-line' },
        { id: 'owner-halls', label: 'سالن‌های من', icon: 'fa-building' },
        { id: 'owner-schedule', label: 'تقویم سانس‌ها', icon: 'fa-calendar-days' }
    ],
    admin: [
        { id: 'admin-dash', label: 'نمای کلان', icon: 'fa-gauge-high' },
        { id: 'admin-complexes', label: 'تایید مجموعه‌ها', icon: 'fa-check-double' },
        { id: 'admin-league', label: 'مدیریت لیگ', icon: 'fa-medal' }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const roleSelector = document.getElementById('roleSelector');
    roleSelector.addEventListener('change', (e) => {
        state.role = e.target.value;
        state.activeTab = NAV_CONFIG[state.role][0].id;
        renderNav();
        renderView();
        showToast(`پنل به حالت «${roleSelector.options[roleSelector.selectedIndex].text}» تغییر کرد`);
    });

    renderNav();
    renderView();
});

function switchTab(tabId) {
    state.activeTab = tabId;
    renderNav();
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderNav() {
    const nav = document.getElementById('bottomNav');
    const items = NAV_CONFIG[state.role];
    nav.innerHTML = `
        <div class="bottom-nav-inner">
            ${items.map(item => `
                <button class="nav-item ${state.activeTab === item.id ? 'active' : ''}" onclick="switchTab('${item.id}')">
                    <i class="fa-solid ${item.icon}"></i>
                    <span>${item.label}</span>
                </button>
            `).join('')}
        </div>
    `;
}

function renderView() {
    const container = document.getElementById('appContent');
    switch (state.activeTab) {
        case 'home': container.innerHTML = renderUserHome(); break;
        case 'complexes': container.innerHTML = renderComplexesList(); break;
        case 'sans-bazaar': container.innerHTML = renderSansBazaar(); break;
        case 'league': container.innerHTML = renderProvincialLeague(); break;
        case 'store': container.innerHTML = renderSportStore(); break;
        case 'my-bookings': container.innerHTML = renderMyBookings(); break;
        case 'owner-dash': container.innerHTML = renderOwnerDashboard(); break;
        case 'owner-halls': container.innerHTML = renderOwnerHalls(); break;
        case 'owner-schedule': container.innerHTML = renderOwnerSchedule(); break;
        case 'admin-dash': container.innerHTML = renderAdminDashboard(); break;
        case 'admin-complexes': container.innerHTML = renderAdminComplexes(); break;
        case 'admin-league': container.innerHTML = renderAdminLeague(); break;
    }
}

/* ==================== 1. USER VIEWS ==================== */

function renderUserHome() {
    const featured = state.complexes.filter(c => c.featured);
    const activeLeague = state.leagues[state.selectedLeagueKey];
    const leagueKeys = Object.keys(state.leagues);

    return `
        <!-- Sponsor Strip -->
        <div class="sponsor-strip">
            <div style="font-size:11px; font-weight:800; color:var(--primary);">
                <i class="fa-solid fa-handshake"></i> اسپانسرهای رسمی این فصل:
            </div>
            <div class="sponsor-logos">
                <span class="sponsor-chip"><i class="fa-solid fa-bolt"></i> نوشیدنی انرژی‌زا هایپ</span>
                <span class="sponsor-chip"><i class="fa-solid fa-shirt"></i> پوشاک ورزشی مجید</span>
                <span class="sponsor-chip"><i class="fa-solid fa-heart-pulse"></i> کلینیک فیزیوتراپی آرتا</span>
            </div>
        </div>

        <!-- Responsive Hero Banner -->
        <div class="hero-banner">
            <div>
                <span class="hero-tag">⚡ رزرو آنلاین + پرداخت دنگی هوشمند</span>
                <h2>سانس ورزشی رو در ۳۰ ثانیه رزرو کن، دنگت رو آنلاین بگیر!</h2>
                <p>دیگر نیازی به تماس تلفنی با سالن‌دار یا پیگیری کارت‌به‌کارت از ۱۰ نفر نیست. لینک اختصاصی پرداخت دنگی بساز، در سانس‌بازار معاوضه کن و در لیگ استانی بدرخش!</p>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="switchTab('complexes')">
                        <i class="fa-solid fa-calendar-check"></i> رزرو سالن ورزشی
                    </button>
                    <button class="btn btn-outline" onclick="openSponsorPitchModal()">
                        <i class="fa-solid fa-calculator"></i> ماشین‌حساب درآمد و جذب اسپانسر
                    </button>
                </div>
            </div>
            <div class="hero-stats-box">
                <div class="h-stat">
                    <div class="h-stat-val">+۶۴ سالن</div>
                    <div class="h-stat-lbl">در ۲۸ مجموعه ورزشی</div>
                </div>
                <div class="h-stat">
                    <div class="h-stat-val">۱۱,۴۵۰+</div>
                    <div class="h-stat-lbl">ورزشکار فعال ماهانه</div>
                </div>
                <div class="h-stat">
                    <div class="h-stat-val">کمتر از ۲٪</div>
                    <div class="h-stat-lbl">نرخ کنسلی با سانس‌بازار</div>
                </div>
                <div class="h-stat">
                    <div class="h-stat-val">۱۰x رشد</div>
                    <div class="h-stat-lbl">جذب کاربر از طریق لینک دنگی</div>
                </div>
            </div>
        </div>

        <!-- Top Complexes with Hall Photos -->
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-fire"></i> مجموعه‌های ورزشی برتر (همراه با تصاویر سالن‌ها)</h3>
            <button class="sec-link" onclick="switchTab('complexes')">مشاهده همه (${state.complexes.length}) ←</button>
        </div>
        <div class="responsive-grid-3">
            ${featured.map(c => `
                <div class="complex-card">
                    <div class="card-cover" style="background-image: url('${c.image}')">
                        <div class="card-cover-overlay"></div>
                        <div class="card-badges">
                            <span class="rating-pill"><i class="fa-solid fa-star"></i> ${c.rating} (${c.reviews} نظر)</span>
                            <span class="hall-count-pill">${c.halls.length} سالن مجزا</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="card-title">${c.name}</div>
                        <div class="card-meta"><i class="fa-solid fa-location-dot"></i> ${c.district}</div>
                        
                        <div class="halls-preview-list">
                            ${c.halls.map(h => `
                                <div class="hall-item-with-img">
                                    <img src="${h.image}" class="hall-mini-thumb" alt="${h.name}">
                                    <div style="flex:1; min-width:0;">
                                        <div style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${h.name}</div>
                                        <div style="font-size:10px; color:var(--text-muted);">${h.sport} • ${h.floorType}</div>
                                    </div>
                                    <div style="font-size:11px; color:var(--primary); font-weight:800;">${(h.price/1000).toLocaleString()} هزار ت</div>
                                </div>
                            `).join('')}
                        </div>

                        <button class="btn btn-primary btn-block" onclick="openComplexModal(${c.id})">
                            انتخاب سالن و رزرو سانس
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>

        <!-- Split Section: Provincial League + Sans Bazaar Preview -->
        <div class="home-split-grid">
            <div>
                <div class="sec-header">
                    <h3 class="sec-title"><i class="fa-solid fa-trophy"></i> جدول امتیازات لیگ استانی</h3>
                    <button class="sec-link" onclick="switchTab('league')">جزئیات و ثبت‌نام ←</button>
                </div>
                <div class="cup-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                        <span style="font-size:11px; font-weight:700; color:var(--text-muted);">انتخاب استان و رده سنی:</span>
                        <select class="role-select" onchange="state.selectedLeagueKey=this.value; renderView();">
                            ${leagueKeys.map(k => `<option value="${k}" ${state.selectedLeagueKey === k ? 'selected' : ''}>${k}</option>`).join('')}
                        </select>
                    </div>
                    <div class="cup-banner">
                        <div>
                            <div style="font-size:12px; font-weight:800; color:var(--primary)">${activeLeague.title}</div>
                            <div style="font-size:11px; color:var(--text-muted)">${activeLeague.sponsor}</div>
                        </div>
                        <span class="badge-demo">در حال برگزاری</span>
                    </div>
                    <table class="standings-table">
                        <thead>
                            <tr>
                                <th>رتبه / نام تیم</th>
                                <th>بازی</th>
                                <th>تفاضل</th>
                                <th>امتیاز</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${activeLeague.teams.map(t => `
                                <tr>
                                    <td>
                                        <span class="rank-num rank-${t.rank}">${t.rank}</span>
                                        <strong style="margin-right:6px;">${t.team}</strong>
                                    </td>
                                    <td>${t.played}</td>
                                    <td style="direction:ltr; text-align:right;">${t.gd}</td>
                                    <td><strong style="color:var(--primary)">${t.pts}</strong></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Sans Bazaar Quick Preview (Swap + Player Finder) -->
            <div>
                <div class="sec-header">
                    <h3 class="sec-title"><i class="fa-solid fa-store"></i> سانس‌بازار (معاوضه سانس + یار کمکی)</h3>
                    <button class="sec-link" onclick="switchTab('sans-bazaar')">ورود به سانس‌بازار ←</button>
                </div>
                <div class="cup-card" style="display:flex; flex-direction:column; gap:10px;">
                    <p style="font-size:11px; color:var(--text-muted); line-height:1.6;">
                        هم سانس‌های رزرو شده رو معاوضه یا واگذار کن، هم برای تکمیل ظرفیت تیمت یار کمکی فوری پیدا کن!
                    </p>
                    ${state.playerFinder.slice(0, 2).map(pf => `
                        <div style="background:var(--bg-input); border:1px solid var(--border); padding:11px; border-radius:12px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                                <strong style="font-size:12px; color:var(--primary);">🤝 یار کمکی: ${pf.team}</strong>
                                <span style="font-size:10px; background:var(--success-soft); color:#059669; padding:2px 7px; border-radius:12px; font-weight:700;">${pf.time}</span>
                            </div>
                            <div style="font-size:11px; color:var(--text-muted); margin-bottom:6px;">${pf.complex}</div>
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span style="font-size:11px;">نیازمند: <strong>${pf.needed}</strong></span>
                                <button class="btn btn-outline btn-sm" onclick="showToast('✅ درخواست عضویت شما به سرگروه ${pf.team} ارسال شد!')">اعلام آمادگی</button>
                            </div>
                        </div>
                    `).join('')}
                    ${state.swapAds.slice(0, 1).map(ad => `
                        <div style="background:var(--bg-input); border:1px solid var(--border); padding:11px; border-radius:12px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                                <strong style="font-size:12px; color:#059669;">🔄 ${ad.type === 'swap' ? 'معاوضه سانس' : 'فروش سانس'}: ${ad.complexName}</strong>
                            </div>
                            <div style="font-size:11px; color:var(--text-muted); margin-bottom:6px;">${ad.currentSlot}</div>
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span style="font-size:11px;">مبلغ: <strong>${ad.price.toLocaleString()} ت</strong></span>
                                <button class="btn btn-primary btn-sm" onclick="switchTab('sans-bazaar')">مشاهده در سانس‌بازار</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <!-- Ecosystem Modules (Store is NOW ACTIVE!) -->
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-layer-group"></i> اکوسیستم جامع سانس‌یار (جریان‌های درآمدی مکمل)</h3>
        </div>
        <div class="ecosystem-grid">
            <div class="eco-card" style="border:2px solid var(--success); opacity:1;" onclick="switchTab('store')">
                <span class="eco-badge" style="background:var(--success); color:#fff;">فعال • ورود به فروشگاه</span>
                <div class="eco-icon"><i class="fa-solid fa-bag-shopping"></i></div>
                <div class="eco-title">فروشگاه ورزشی سانس‌یار</div>
                <div class="eco-desc">خرید توپ، کفش، لباس تیمی و نوشیدنی با تحویل در سالن</div>
            </div>
            <div class="eco-card" onclick="showToast('صدور آنی بیمه حوادث ورزشی پیش از شروع سانس با همکاری بیمه‌های معتبر.')">
                <span class="eco-badge">فاز ۲ توسعه</span>
                <div class="eco-icon"><i class="fa-solid fa-shield-heart"></i></div>
                <div class="eco-title">بیمه ورزشی آنی</div>
                <div class="eco-desc">پوشش حوادث ورزشی تک‌سانس و سالانه آنلاین</div>
            </div>
            <div class="eco-card" onclick="showToast('ثبت‌نام آنلاین مدارس فوتبال و استعدادیابی در فاز ۳ فعال می‌شود.')">
                <span class="eco-badge">فاز ۳ توسعه</span>
                <div class="eco-icon"><i class="fa-solid fa-child-reaching"></i></div>
                <div class="eco-title">مدارس فوتبال</div>
                <div class="eco-desc">معرفی و ثبت‌نام در آکادمی‌های پایه معتبر</div>
            </div>
            <div class="eco-card" onclick="showToast('دوره‌های مربیگری و بدنسازی تخصصی در فاز ۳ فعال می‌شود.')">
                <span class="eco-badge">فاز ۳ توسعه</span>
                <div class="eco-icon"><i class="fa-solid fa-graduation-cap"></i></div>
                <div class="eco-title">دوره‌های آموزشی</div>
                <div class="eco-desc">کلاس‌های تخصصی تکنیک، داوری و مربیگری</div>
            </div>
        </div>
    `;
}

function renderComplexesList() {
    const sports = ['همه', 'فوتسال', 'والیبال', 'بسکتبال', 'پدل', 'تنیس'];
    const filtered = state.selectedSportFilter === 'همه'
        ? state.complexes
        : state.complexes.filter(c => c.halls.some(h => h.sport === state.selectedSportFilter));

    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-building-columns"></i> لیست مجموعه‌های ورزشی و سالن‌های زیرمجموعه</h3>
        </div>
        <p style="font-size:12px; color:var(--text-muted); margin-bottom:12px;">
            هر مجموعه ورزشی می‌تواند شامل چندین سالن مجزا (فوتسال، والیبال، پدل و...) با تصاویر، کفپوش و تعرفه اختصاصی باشد:
        </p>

        <div class="filter-bar">
            ${sports.map(s => `
                <button class="filter-chip ${state.selectedSportFilter === s ? 'active' : ''}"
                        onclick="state.selectedSportFilter='${s}'; renderView();">
                    ${s}
                </button>
            `).join('')}
        </div>

        <div class="responsive-grid-2">
            ${filtered.map(c => {
                const dotColor = c.status === 'active' ? 'var(--success)' : (c.status === 'busy' ? 'var(--warning)' : 'var(--danger)');
                return `
                <div class="complex-card">
                    <div class="card-cover" style="background-image: url('${c.image}')">
                        <div class="card-cover-overlay"></div>
                        <div class="card-badges">
                            <span class="rating-pill">★ ${c.rating} (${c.reviews})</span>
                            <span class="hall-count-pill" style="background:${dotColor}">${c.statusText}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="card-title">${c.name}</div>
                        <div class="card-meta"><i class="fa-solid fa-location-dot"></i> ${c.district}</div>

                        <div class="halls-preview-list">
                            <div style="font-size:11px; color:var(--text-muted); margin-bottom:8px; font-weight:700;">
                                سالن‌های این مجموعه (${c.halls.length} سالن):
                            </div>
                            ${c.halls.map(h => `
                                <div class="hall-item-with-img">
                                    <img src="${h.image}" class="hall-mini-thumb" alt="${h.name}">
                                    <div style="flex:1; min-width:0;">
                                        <div style="font-size:12px; font-weight:800;">${h.name}</div>
                                        <div style="font-size:10px; color:var(--text-muted);">${h.sport} | ظرفیت: ${h.capacity} | ${h.floorType}</div>
                                    </div>
                                    <span style="color:var(--primary); font-weight:800; font-size:12px;">${(h.price/1000).toLocaleString()} هزار ت</span>
                                </div>
                            `).join('')}
                        </div>

                        <button class="btn btn-primary btn-block" onclick="openComplexModal(${c.id})">
                            انتخاب سالن و مشاهده تقویم سانس‌ها
                        </button>
                    </div>
                </div>
                `;
            }).join('')}
        </div>
    `;
}

/* ==================== SANS BAZAAR (SWAP + PLAYER FINDER) ==================== */

function renderSansBazaar() {
    const isSwap = state.sansBazaarTab === 'swap';
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-store"></i> سانس‌بازار (معاوضه سانس + یار کمکی)</h3>
            <button class="btn btn-primary btn-sm" onclick="${isSwap ? 'openCreateSwapModal()' : 'openCreatePlayerFinderModal()'}">
                ${isSwap ? '+ ثبت آگهی معاوضه / فروش' : '+ ثبت درخواست یار کمکی'}
            </button>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px;">
            <button class="btn ${isSwap ? 'btn-primary' : 'btn-outline'}" onclick="state.sansBazaarTab='swap'; renderView();">
                <i class="fa-solid fa-repeat"></i> معاوضه و فروش سانس (${state.swapAds.length})
            </button>
            <button class="btn ${!isSwap ? 'btn-primary' : 'btn-outline'}" onclick="state.sansBazaarTab='finder'; renderView();">
                <i class="fa-solid fa-user-plus"></i> درخواست یار کمکی (${state.playerFinder.length})
            </button>
        </div>

        ${isSwap ? `
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px; line-height:1.6;">
                سانس رزرو کرده‌اید اما برنامه‌تان تغییر کرده؟ سانس خود را برای <strong>معاوضه روز/ساعت</strong> یا <strong>فروش به سایر تیم‌ها</strong> آگهی کنید تا نرخ کنسلی سالن‌ها به نزدیک صفر برسد!
            </p>
            <div class="responsive-grid-2">
                ${state.swapAds.map(ad => `
                    <div class="swap-card">
                        <div style="display:flex; gap:12px; margin-bottom:10px;">
                            <img src="${ad.hallImage || 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=400&q=80'}"
                                 style="width:76px; height:76px; border-radius:10px; object-fit:cover; flex-shrink:0;">
                            <div style="flex:1;">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                                    <span class="swap-type-badge ${ad.type === 'swap' ? 'type-swap' : 'type-sell'}">
                                        ${ad.type === 'swap' ? '🔄 معاوضه سانس' : '🏷️ فروش سانس'}
                                    </span>
                                    <span style="font-size:11px; color:var(--text-muted);">${ad.user}</span>
                                </div>
                                <h4 style="font-size:14px; font-weight:800;">${ad.complexName}</h4>
                                <div style="font-size:11px; color:var(--text-muted);">${ad.hallName}</div>
                            </div>
                        </div>
                        <div style="font-size:12px; color:var(--primary); font-weight:700; margin-bottom:6px;">
                            <i class="fa-regular fa-clock"></i> سانس فعلی: ${ad.currentSlot}
                        </div>
                        <div style="font-size:11px; background:var(--bg-input); padding:8px 10px; border-radius:8px; margin-bottom:10px;">
                            <strong>شرایط مدنظر:</strong> ${ad.desiredSlot}<br>
                            <span style="color:var(--text-muted);">${ad.note}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <span style="font-size:13px; font-weight:800;">${ad.price.toLocaleString()} تومان</span>
                            <button class="btn btn-outline btn-sm" onclick="handleSwapAction(${ad.id})">
                                ${ad.type === 'swap' ? 'ارسال پیشنهاد معاوضه' : 'خرید و انتقال آنی سانس'}
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        ` : `
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px; line-height:1.6;">
                اگر تیم شما برای بازی امشب ۱ تا ۳ بازیکن کم دارد، آگهی یار کمکی ثبت کنید تا ورزشکاران هم‌سطح اطراف به تیم شما ملحق شوند و دنگ خود را آنلاین بپردازند:
            </p>
            <div class="responsive-grid-2">
                ${state.playerFinder.map(pf => `
                    <div class="swap-card">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                            <span class="swap-type-badge type-sell">🏃‍♂️ نیازمند بازیکن (${pf.sport})</span>
                            <span style="font-size:11px; color:#059669; font-weight:700;">⏰ ${pf.time}</span>
                        </div>
                        <h4 style="font-size:15px; font-weight:800; margin-bottom:4px;">${pf.team}</h4>
                        <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">
                            <i class="fa-solid fa-location-dot"></i> ${pf.complex}
                        </div>
                        <div style="background:var(--bg-input); padding:9px 11px; border-radius:8px; font-size:11px; margin-bottom:12px; line-height:1.7;">
                            <div><strong>تعداد و پست مورد نیاز:</strong> ${pf.needed}</div>
                            <div><strong>سطح بازی:</strong> ${pf.level || 'عمومی'}</div>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <span style="font-size:12px; font-weight:800; color:var(--primary);">سهم دنگ هر نفر: ${pf.share}</span>
                            <button class="btn btn-primary btn-sm" onclick="showToast('✅ درخواست حضور شما برای سرگروه «${pf.team}» ارسال شد!')">
                                اعلام آمادگی و پیوستن
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `}
    `;
}

function openCreatePlayerFinderModal() {
    document.getElementById('modalTitle').innerText = "ثبت درخواست یار کمکی فوری";
    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label class="form-label">نام تیم شما</label>
            <input id="pfTeam" class="form-control" placeholder="مثلاً: عقاب‌های آرتا">
        </div>
        <div class="form-group">
            <label class="form-label">رشته ورزشی</label>
            <select id="pfSport" class="form-control">
                <option>فوتسال</option>
                <option>والیبال</option>
                <option>بسکتبال</option>
                <option>پدل</option>
            </select>
        </div>
        <div class="form-group">
            <label class="form-label">مجموعه و زمان بازی</label>
            <input id="pfWhere" class="form-control" value="مجموعه المپیک آرتا - امشب ساعت ۲۲:۰۰">
        </div>
        <div class="form-group">
            <label class="form-label">تعداد و پست بازیکن مورد نیاز</label>
            <input id="pfNeeded" class="form-control" placeholder="مثلاً: ۲ بازیکن (۱ دروازه‌بان + ۱ یار)">
        </div>
        <div class="form-group">
            <label class="form-label">سهم دنگ هر بازیکن (تومان)</label>
            <input id="pfShare" class="form-control" value="۶۵,۰۰۰ تومان">
        </div>
        <button class="btn btn-primary btn-block" onclick="submitPlayerFinderAd()">انتشار آگهی یار کمکی</button>
    `;
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function submitPlayerFinderAd() {
    state.playerFinder.unshift({
        id: Date.now(),
        team: document.getElementById('pfTeam').value.trim() || "تیم جدید سانس‌یار",
        sport: document.getElementById('pfSport').value,
        complex: document.getElementById('pfWhere').value,
        time: "امشب",
        needed: document.getElementById('pfNeeded').value.trim() || "۲ بازیکن",
        level: "همه سطوح",
        share: document.getElementById('pfShare').value
    });
    closeModal();
    renderView();
    showToast("✅ درخواست یار کمکی شما در سانس‌بازار منتشر شد!");
}

/* ==================== PROVINCIAL LEAGUE ==================== */

function renderProvincialLeague() {
    const leagueKeys = Object.keys(state.leagues);
    const activeLeague = state.leagues[state.selectedLeagueKey];

    return `
        <div class="hero-banner">
            <div>
                <span class="hero-tag">🏆 مسابقات رسمی با اسپانسرینگ برندهای استانی</span>
                <h2>لیگ استانی سانس‌یار</h2>
                <p>برگزاری لیگ‌های منظم در رده‌های سنی نوجوانان، جوانان و بزرگسالان در سطح استان‌های کشور با جدول امتیازات زنده، داوری رسمی و جذب اسپانسرهای محلی و ملی.</p>
                <button class="btn btn-primary" onclick="openLeagueRegisterModal()">
                    <i class="fa-solid fa-user-plus"></i> ثبت‌نام تیم جدید در لیگ استانی
                </button>
            </div>
            <div class="hero-stats-box">
                <div class="h-stat">
                    <div class="h-stat-val">۳ استان فعال</div>
                    <div class="h-stat-lbl">اردبیل، تبریز، ارومیه</div>
                </div>
                <div class="h-stat">
                    <div class="h-stat-val">تا ۸۵ میلیون ت</div>
                    <div class="h-stat-lbl">جوایز نقدی و اسپانسری</div>
                </div>
            </div>
        </div>

        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-ranking-star"></i> جدول امتیازات لیگ استانی</h3>
        </div>

        <!-- Province & Age Category Filter Chips -->
        <div class="filter-bar">
            ${leagueKeys.map(k => `
                <button class="filter-chip ${state.selectedLeagueKey === k ? 'active' : ''}"
                        onclick="state.selectedLeagueKey='${k}'; renderView();">
                    📍 ${k}
                </button>
            `).join('')}
        </div>

        <div class="cup-card">
            <div class="cup-banner" style="flex-wrap:wrap; gap:8px;">
                <div>
                    <div style="font-size:13px; font-weight:800; color:var(--primary)">${activeLeague.title}</div>
                    <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">${activeLeague.sponsor}</div>
                </div>
                <span class="badge-demo">جایزه: ${activeLeague.prize}</span>
            </div>
            <table class="standings-table">
                <thead>
                    <tr>
                        <th>رتبه / تیم</th>
                        <th>بازی</th>
                        <th>برد</th>
                        <th>تفاضل</th>
                        <th>امتیاز</th>
                    </tr>
                </thead>
                <tbody>
                    ${activeLeague.teams.map(t => `
                        <tr>
                            <td>
                                <span class="rank-num rank-${t.rank}">${t.rank}</span>
                                <strong style="margin-right:6px;">${t.team}</strong>
                            </td>
                            <td>${t.played}</td>
                            <td>${t.won}</td>
                            <td style="direction:ltr; text-align:right;">${t.gd}</td>
                            <td><strong style="color:var(--primary)">${t.pts}</strong></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

/* ==================== SPORT STORE (ACTIVE) ==================== */

function renderSportStore() {
    const categories = ['همه', 'توپ و تجهیزات', 'کفش ورزشی', 'پوشاک تیمی', 'راکت و پدل', 'مکمل و نوشیدنی'];
    const filteredProducts = state.selectedStoreCategory === 'همه'
        ? STORE_PRODUCTS
        : STORE_PRODUCTS.filter(p => p.category === state.selectedStoreCategory);

    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-bag-shopping"></i> فروشگاه تجهیزات ورزشی سانس‌یار</h3>
            <span class="badge-demo" style="font-size:12px; padding:5px 12px;">
                <i class="fa-solid fa-cart-shopping"></i> سبد خرید: ${state.cartCount} کالا
            </span>
        </div>
        <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px; line-height:1.6;">
            خرید مستقیم تجهیزات ورزشی، ست لباس تیمی و پک‌های نوشیدنی با امکان <strong>پرداخت دنگی بین اعضای تیم</strong> و <strong>تحویل فوری درب سالن ورزشی</strong>!
        </p>

        <div class="filter-bar">
            ${categories.map(cat => `
                <button class="filter-chip ${state.selectedStoreCategory === cat ? 'active' : ''}"
                        onclick="state.selectedStoreCategory='${cat}'; renderView();">
                    ${cat}
                </button>
            `).join('')}
        </div>

        <div class="responsive-grid-3">
            ${filteredProducts.map(p => `
                <div class="complex-card">
                    <div class="card-cover" style="background-image:url('${p.image}'); height:170px;">
                        <div class="card-cover-overlay"></div>
                        <div class="card-badges">
                            <span class="rating-pill">★ ${p.rating}</span>
                            <span class="hall-count-pill">${p.badge}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <div style="font-size:10px; color:var(--primary); font-weight:700; margin-bottom:4px;">${p.category}</div>
                        <div class="card-title">${p.name}</div>
                        <div class="card-meta" style="line-height:1.6;">${p.desc}</div>
                        <div style="margin-top:auto; padding-top:10px; border-top:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <div style="font-size:10px; color:var(--text-muted); text-decoration:line-through;">${p.oldPrice.toLocaleString()} ت</div>
                                <div style="font-size:14px; font-weight:800; color:var(--text-main);">${p.price.toLocaleString()} تومان</div>
                            </div>
                            <button class="btn btn-primary btn-sm" onclick="addToCart('${p.name}')">
                                <i class="fa-solid fa-cart-plus"></i> افزودن
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function addToCart(productName) {
    state.cartCount += 1;
    renderView();
    showToast(`🛒 «${productName}» به سبد خرید اضافه شد (امکان پرداخت دنگی هنگام تسویه)`);
}

function renderMyBookings() {
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-ticket"></i> سانس‌های رزرو شده من</h3>
        </div>
        <div class="responsive-grid-2">
            ${state.myBookings.map(b => `
                <div class="swap-card">
                    <div style="display:flex; gap:12px; margin-bottom:10px;">
                        <img src="${b.hallImage || 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=400&q=80'}"
                             style="width:76px; height:76px; border-radius:10px; object-fit:cover; flex-shrink:0;">
                        <div style="flex:1;">
                            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                                <span class="badge-demo">کد: ${b.id}</span>
                                <span style="font-size:11px; color:var(--success); font-weight:700;">● ${b.status}</span>
                            </div>
                            <h4 style="font-size:14px; font-weight:800;">${b.complexName}</h4>
                            <div style="font-size:11px; color:var(--text-muted);">${b.hallName}</div>
                        </div>
                    </div>
                    <div style="font-size:12px; color:var(--primary); font-weight:700; margin:6px 0;">
                        📅 ${b.date} | ⏰ ${b.time}
                    </div>
                    <div style="font-size:11px; color:var(--text-muted); margin-bottom:10px;">
                        روش پرداخت: ${b.paymentType} (${b.price.toLocaleString()} تومان)
                    </div>
                    ${b.listedForSwap
                        ? `<div style="font-size:11px; color:#0284c7; font-weight:700;">✅ این سانس در سانس‌بازار آگهی شده است.</div>`
                        : `<button class="btn btn-outline btn-sm btn-block" onclick="quickListBookingForSwap('${b.id}')">
                            <i class="fa-solid fa-repeat"></i> ارسال به سانس‌بازار (معاوضه / فروش)
                           </button>`
                    }
                </div>
            `).join('')}
        </div>
    `;
}

/* ==================== BOOKING & DONGI FLOW ==================== */

function openComplexModal(complexId) {
    const complex = state.complexes.find(c => c.id === complexId);
    state.bookingDraft.complex = complex;
    state.bookingDraft.hall = complex.halls[0];
    state.bookingDraft.payMode = 'cash';
    state.bookingDraft.playerCount = 10;

    document.getElementById('modalTitle').innerText = complex.name;
    renderBookingStep1();
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function renderBookingStep1() {
    const { complex, hall, date, time } = state.bookingDraft;
    const dates = ['امروز - شنبه ۱ آذر', 'فردا - یکشنبه ۲ آذر', 'دوشنبه ۳ آذر', 'سه‌شنبه ۴ آذر'];

    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label class="form-label">۱. انتخاب سالن مورد نظر در ${complex.name}:</label>
            ${complex.halls.map(h => `
                <div class="hall-select-card ${hall.id === h.id ? 'selected' : ''}"
                     onclick="state.bookingDraft.hall = state.bookingDraft.complex.halls.find(x=>x.id===${h.id}); renderBookingStep1();">
                    <img src="${h.image}" class="hall-select-img" alt="${h.name}">
                    <div style="flex:1;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800;">
                            <span>${h.name}</span>
                            <span style="color:var(--primary)">${h.price.toLocaleString()} ت</span>
                        </div>
                        <div style="font-size:10px; color:var(--text-muted); margin-top:4px;">
                            ورزش: ${h.sport} | ظرفیت: ${h.capacity} | کفپوش: ${h.floorType}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="form-group">
            <label class="form-label">۲. انتخاب تاریخ از تقویم:</label>
            <div class="date-strip">
                ${dates.map(d => `
                    <div class="date-pill ${date === d ? 'active' : ''}" onclick="state.bookingDraft.date='${d}'; renderBookingStep1();">
                        <div class="day-name">${d.split('-')[0]}</div>
                        <div class="day-num">${d.split('-')[1]}</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">۳. انتخاب سانس زمانی:</label>
            <div class="slots-grid">
                ${TIME_SLOTS.map(s => `
                    <button class="slot-btn ${s.booked ? 'booked' : ''} ${time === s.time && !s.booked ? 'selected' : ''}"
                            ${s.booked ? 'disabled' : ''}
                            onclick="state.bookingDraft.time='${s.time}'; renderBookingStep1();">
                        <span class="slot-time">${s.time}</span>
                        <span class="slot-price">${s.booked ? 'رزرو شده' : (hall.price/1000) + ' هزار ت'}</span>
                    </button>
                `).join('')}
            </div>
        </div>

        <button class="btn btn-primary btn-block" onclick="renderPaymentStep()">
            ادامه و انتخاب روش پرداخت (${hall.price.toLocaleString()} تومان) ←
        </button>
    `;
}

function generateDongiPlayers(count, totalPrice) {
    const sampleNames = ["آریا (سرگروه)", "مهدی", "سجاد", "امیر", "رضا", "پویا", "کیان", "فرهاد", "نیما", "حامد", "سهند", "بابک", "سینا", "عرفان"];
    const share = Math.ceil(totalPrice / count);
    state.bookingDraft.players = Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        name: sampleNames[i] || `بازیکن ${i + 1}`,
        amount: share,
        paid: i === 0,
        link: `sansyar.ir/pay/DNG-${100 + i}`
    }));
}

function renderPaymentStep() {
    const { complex, hall, date, time, payMode, playerCount } = state.bookingDraft;
    if (payMode === 'dongi' && state.bookingDraft.players.length !== playerCount) {
        generateDongiPlayers(playerCount, hall.price);
    }

    const paidCount = state.bookingDraft.players.filter(p => p.paid).length;

    document.getElementById('modalBody').innerHTML = `
        <div style="display:flex; gap:12px; align-items:center; background:var(--bg-input); padding:10px; border-radius:12px; margin-bottom:12px; font-size:12px;">
            <img src="${hall.image}" style="width:64px; height:54px; border-radius:8px; object-fit:cover;">
            <div>
                <div style="font-weight:800; color:var(--primary)">${complex.name} - ${hall.name}</div>
                <div style="color:var(--text-muted); margin-top:3px;">📅 ${date} | ⏰ ${time}</div>
                <div style="margin-top:3px;">مبلغ کل سانس: <strong>${hall.price.toLocaleString()} تومان</strong></div>
            </div>
        </div>

        <label class="form-label">روش پرداخت را انتخاب کنید:</label>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
            <button class="btn ${payMode === 'cash' ? 'btn-primary' : 'btn-outline'}"
                    onclick="state.bookingDraft.payMode='cash'; renderPaymentStep();">
                <i class="fa-solid fa-credit-card"></i> پرداخت نقدی (یکجا)
            </button>
            <button class="btn ${payMode === 'dongi' ? 'btn-primary' : 'btn-outline'}"
                    onclick="state.bookingDraft.payMode='dongi'; generateDongiPlayers(state.bookingDraft.playerCount, ${hall.price}); renderPaymentStep();">
                <i class="fa-solid fa-users"></i> پرداخت دنگی (اشتراکی)
            </button>
        </div>

        ${payMode === 'cash' ? `
            <div style="background:var(--bg-input); padding:12px; border-radius:10px; font-size:12px; margin-bottom:14px;">
                درگاه پرداخت شاپرک (نمایشی): با کلیک روی دکمه زیر، کل مبلغ <strong>${hall.price.toLocaleString()} تومان</strong> پرداخت و سانس بلافاصله به نام شما قفل می‌شود.
            </div>
            <button class="btn btn-success btn-block" onclick="completeDemoBooking('نقدی (تسویه کامل)')">
                <i class="fa-solid fa-lock"></i> پرداخت آنلاین و دریافت رسید قطعی
            </button>
        ` : `
            <div class="dongi-box">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span style="font-size:12px; font-weight:700;">تعداد بازیکنان تقسیم دنگ:</span>
                    <select class="role-select" onchange="state.bookingDraft.playerCount=parseInt(this.value); generateDongiPlayers(state.bookingDraft.playerCount, ${hall.price}); renderPaymentStep();">
                        ${[4, 6, 8, 10, 12, 14].map(n => `<option value="${n}" ${playerCount === n ? 'selected' : ''}>${n} نفر (${Math.ceil(hall.price/n).toLocaleString()} ت)</option>`).join('')}
                    </select>
                </div>

                <div style="font-size:11px; color:var(--text-muted); margin-bottom:8px;">
                    لینک پرداخت اختصاصی هر بازیکن تولید شد (روی «شبیه‌سازی پرداخت لینک» کلیک کنید تا جلوی اسمش تیک بخورد):
                </div>

                <div style="max-height:220px; overflow-y:auto; padding-left:2px;">
                    ${state.bookingDraft.players.map(p => `
                        <div class="player-row ${p.paid ? 'paid' : ''}">
                            <div>
                                <div style="font-size:12px; font-weight:700;">${p.name}</div>
                                <div style="font-size:10px; color:var(--text-muted);">${p.link} • ${p.amount.toLocaleString()} ت</div>
                            </div>
                            ${p.paid
                                ? `<span class="paid-badge"><i class="fa-solid fa-circle-check"></i> پرداخت شد</span>`
                                : `<button class="pay-link-chip" onclick="simulateDongiPay(${p.id})">شبیه‌سازی پرداخت لینک</button>`
                            }
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top:10px; font-size:12px; display:flex; justify-content:space-between;">
                    <span>وضعیت تسویه گروهی:</span>
                    <strong style="color:var(--success)">${paidCount} از ${playerCount} نفر پرداخت کردند</strong>
                </div>
            </div>

            <button class="btn btn-success btn-block" style="margin-top:12px;"
                    onclick="completeDemoBooking('دنگی (${paidCount} از ${playerCount} نفر پرداخت شده)')">
                تایید و ثبت نهایی سانس با وضعیت دنگی
            </button>
        `}
    `;
}

function simulateDongiPay(playerId) {
    const player = state.bookingDraft.players.find(p => p.id === playerId);
    if (player) {
        player.paid = true;
        showToast(`✅ سهم ${player.name} از طریق لینک اختصاصی پرداخت شد!`);
        renderPaymentStep();
    }
}

function completeDemoBooking(paymentSummary) {
    const { complex, hall, date, time } = state.bookingDraft;
    const trackingCode = "SY-" + Math.floor(1000 + Math.random() * 9000);

    state.myBookings.unshift({
        id: trackingCode,
        complexName: complex.name,
        hallName: hall.name,
        hallImage: hall.image,
        date: date,
        time: time,
        price: hall.price,
        paymentType: paymentSummary,
        status: "قطعی شده (تایید درگاه)",
        listedForSwap: false
    });

    document.getElementById('modalTitle').innerText = "رسید پرداخت موفق";
    document.getElementById('modalBody').innerHTML = `
        <div style="text-align:center; padding:14px 6px;">
            <div style="width:64px; height:64px; border-radius:50%; background:var(--success-soft); color:var(--success); display:flex; align-items:center; justify-content:center; font-size:30px; margin:0 auto 12px auto;">
                <i class="fa-solid fa-check"></i>
            </div>
            <h3 style="color:var(--success); font-size:18px; margin-bottom:6px;">پرداخت با موفقیت انجام شد!</h3>
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">
                سانس شما در سامانه ثبت و پیامک تایید برای سالن‌دار ارسال گردید.
            </p>
            <div style="background:var(--bg-input); border:1px solid var(--border); border-radius:12px; padding:12px; text-align:right; font-size:12px; line-height:1.9; margin-bottom:16px;">
                <div><strong>کد رهگیری سانس‌یار:</strong> <span style="color:var(--primary)">${trackingCode}</span></div>
                <div><strong>مجموعه ورزشی:</strong> ${complex.name}</div>
                <div><strong>سالن:</strong> ${hall.name}</div>
                <div><strong>زمان سانس:</strong> ${date} - ساعت ${time}</div>
                <div><strong>نوع تسویه:</strong> ${paymentSummary}</div>
            </div>
            <button class="btn btn-primary btn-block" onclick="closeModal(); switchTab('my-bookings');">
                مشاهده در بخش «سانس‌های من»
            </button>
        </div>
    `;
}

/* ==================== SPONSOR PITCH & INTERACTIVE REVENUE CALCULATOR ==================== */

function openSponsorPitchModal() {
    document.getElementById('modalTitle').innerText = "چرا سرمایه‌گذاری در سانس‌یار؟ + ماشین‌حساب درآمد";
    renderSponsorPitchContent();
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function updateRevenueCalc(field, val) {
    const num = parseFloat(val) || 0;
    state.calc[field] = num;
    renderSponsorPitchContent();
}

function renderSponsorPitchContent() {
    const { halls, slotsPerDay, commissionPct, slotPrice } = state.calc;
    const dailyGMV = halls * slotsPerDay * slotPrice;
    const dailyRevenue = dailyGMV * (commissionPct / 100);
    const weeklyRevenue = dailyRevenue * 7;
    const monthlyRevenue = dailyRevenue * 30;
    const yearlyRevenue = dailyRevenue * 365;

    document.getElementById('modalBody').innerHTML = `
        <div style="font-size:12px; line-height:1.8; color:var(--text-muted);">
            <!-- Interactive Revenue Calculator -->
            <div style="background:linear-gradient(135deg, #e0f2fe 0%, #ecfdf5 100%); border:1px solid rgba(14,165,233,0.4); padding:14px; border-radius:14px; color:var(--text-main); margin-bottom:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <strong style="font-size:14px; color:#0284c7;"><i class="fa-solid fa-calculator"></i> ماشین‌حساب زنده درآمدزایی سانس‌یار</strong>
                    <span class="badge-demo">قابل تنظیم در جلسه</span>
                </div>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
                    <div>
                        <label style="font-size:11px; font-weight:700; display:block; margin-bottom:3px;">تعداد سالن‌های فعال:</label>
                        <input type="number" class="form-control" style="background:#fff;" value="${halls}" min="1"
                               oninput="updateRevenueCalc('halls', this.value)">
                    </div>
                    <div>
                        <label style="font-size:11px; font-weight:700; display:block; margin-bottom:3px;">میانگین سانس روزانه هر سالن:</label>
                        <input type="number" class="form-control" style="background:#fff;" value="${slotsPerDay}" min="1" max="16"
                               oninput="updateRevenueCalc('slotsPerDay', this.value)">
                    </div>
                    <div>
                        <label style="font-size:11px; font-weight:700; display:block; margin-bottom:3px;">درصد کمیسیون سامانه (٪):</label>
                        <input type="number" class="form-control" style="background:#fff;" value="${commissionPct}" min="1" max="50"
                               oninput="updateRevenueCalc('commissionPct', this.value)">
                    </div>
                    <div>
                        <label style="font-size:11px; font-weight:700; display:block; margin-bottom:3px;">هزینه میانگین یک سانس (تومان):</label>
                        <input type="number" class="form-control" style="background:#fff;" value="${slotPrice}" step="50000"
                               oninput="updateRevenueCalc('slotPrice', this.value)">
                    </div>
                </div>

                <!-- Preset Quick Buttons for Investor Demo -->
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
                    <span style="font-size:10px; color:var(--text-muted); align-self:center;">سناریوهای آماده:</span>
                    <button class="btn btn-outline btn-sm" onclick="state.calc={halls:30,slotsPerDay:5,commissionPct:8,slotPrice:600000}; renderSponsorPitchContent();">۱ شهر (۳۰ سالن)</button>
                    <button class="btn btn-outline btn-sm" onclick="state.calc={halls:120,slotsPerDay:6,commissionPct:8,slotPrice:650000}; renderSponsorPitchContent();">۳ استان شمال‌غرب (۱۲۰ سالن)</button>
                    <button class="btn btn-outline btn-sm" onclick="state.calc={halls:500,slotsPerDay:6,commissionPct:9,slotPrice:700000}; renderSponsorPitchContent();">مقیاس کشوری (۵۰۰ سالن)</button>
                </div>

                <!-- Calculated Results -->
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                    <div style="background:#ffffff; padding:10px; border-radius:10px; border:1px solid #bae6fd;">
                        <div style="font-size:10px; color:var(--text-muted);">درآمد خالص سامانه در هفته:</div>
                        <div style="font-size:15px; font-weight:800; color:#0284c7; margin-top:2px;">${Math.round(weeklyRevenue).toLocaleString()} تومان</div>
                    </div>
                    <div style="background:#ffffff; padding:10px; border-radius:10px; border:1px solid #a7f3d0;">
                        <div style="font-size:10px; color:var(--text-muted);">درآمد خالص سامانه در ماه:</div>
                        <div style="font-size:15px; font-weight:800; color:#059669; margin-top:2px;">${Math.round(monthlyRevenue).toLocaleString()} تومان</div>
                    </div>
                </div>
                <div style="margin-top:8px; background:rgba(255,255,255,0.85); padding:8px 10px; border-radius:8px; font-size:11px; display:flex; justify-content:space-between;">
                    <span>گردش مالی کل تراکنش‌ها در ماه (GMV): <strong>${Math.round(dailyGMV * 30).toLocaleString()} ت</strong></span>
                    <span style="color:#059669; font-weight:800;">برآورد سالانه: ${Math.round(yearlyRevenue / 1000000).toLocaleString()} میلیون ت</span>
                </div>
            </div>

            <!-- Creative Value Proposition for Sponsors & Investors -->
            <h4 style="color:var(--text-main); font-size:13px; margin-bottom:6px;">🚀 ۵ مزیت رقابتی و ارزش‌آفرینی برای اسپانسر و سرمایه‌گذار:</h4>
            <ul style="padding-right:18px; margin-bottom:12px; line-height:1.9;">
                <li><strong>۱. رشد ویروسی بدون هزینه جذب (Viral Loop):</strong> با قابلیت «پرداخت دنگی»، هر یک رزرو به‌طور میانگین ۱۰ ورزشکار جدید را از طریق لینک پرداخت وارد پلتفرم می‌کند (کاهش CAC به نزدیک صفر).</li>
                <li><strong>۲. ویترین دائمی برند اسپانسر در لیگ استانی و سالن‌ها:</strong> اسپانسر علاوه‌بر نمایش لوگو در اپلیکیشن، روی پیراهن تیم‌های لیگ استانی، بنرهای سالن‌ها و کدهای تخفیف اختصاصی بعد از هر بازی حضور مستقیم دارد.</li>
                <li><strong>۳. جریان‌های درآمدی ۴گانه (فراتر از کمیسیون سانس):</strong> درآمد هم‌زمان از کمیسیون رزرو، اسپانسرینگ لیگ‌های استانی، فروش تجهیزات در فروشگاه ورزشی و اشتراک پنل مدیریت سالن‌داران.</li>
                <li><strong>۴. داده‌های رفتاری و وفاداری بالا (High Retention):</strong> ورزشکاران به‌طور میانگین هفته‌ای ۱ تا ۲ بار سانس رزرو می‌کنند؛ یعنی نرخ بازگشت کاربر بسیار بالاتر از پلتفرم‌های خدماتی عادی است.</li>
                <li><strong>۵. موانع ورود بالا برای رقبا (Network Effect):</strong> با اتصال تقویم سالن‌داران به سانس‌یار و شکل‌گیری لیگ‌های استانی، جابه‌جایی سالن‌دار یا تیم‌ها به پلتفرم دیگر بسیار دشوار می‌شود.</li>
            </ul>

            <button class="btn btn-primary btn-block" onclick="closeModal()">بستن و بازگشت به دمو</button>
        </div>
    `;
}

/* ==================== SWAP & LEAGUE MODALS ==================== */

function quickListBookingForSwap(bookingId) {
    const b = state.myBookings.find(x => x.id === bookingId);
    if (!b) return;
    b.listedForSwap = true;
    state.swapAds.unshift({
        id: Date.now(),
        type: 'swap',
        user: 'آریا پورمند (شما)',
        complexName: b.complexName,
        hallName: b.hallName,
        hallImage: b.hallImage,
        currentSlot: `${b.date} - ${b.time}`,
        desiredSlot: 'معاوضه با سانس روزهای پایانی هفته یا فروش نقدی',
        price: b.price,
        note: 'ثبت شده مستقیم از بخش سانس‌های من'
    });
    showToast("سانس شما با موفقیت در سانس‌بازار آگهی شد!");
    renderView();
}

function openCreateSwapModal() {
    document.getElementById('modalTitle').innerText = "ثبت آگهی معاوضه یا واگذاری سانس";
    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label class="form-label">نوع آگهی</label>
            <select id="swapType" class="form-control">
                <option value="swap">🔄 معاوضه با روز یا ساعت دیگر</option>
                <option value="sell">🏷️ فروش و واگذاری سانس به تیم دیگر</option>
            </select>
        </div>
        <div class="form-group">
            <label class="form-label">نام مجموعه و سالن</label>
            <input id="swapHall" class="form-control" value="مجموعه ورزشی المپیک آرتا - سالن فوتسال ۱">
        </div>
        <div class="form-group">
            <label class="form-label">زمان سانس فعلی شما</label>
            <input id="swapCurrent" class="form-control" value="چهارشنبه ۵ آذر - ساعت ۲۰:۳۰">
        </div>
        <div class="form-group">
            <label class="form-label">زمان پیشنهادی برای معاوضه / توضیحات</label>
            <input id="swapDesired" class="form-control" placeholder="مثلاً: معاوضه با پنج‌شنبه ساعت ۱۸ تا ۲۱">
        </div>
        <button class="btn btn-primary btn-block" onclick="submitSwapAd()">انتشار آگهی در سانس‌بازار</button>
    `;
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function submitSwapAd() {
    state.swapAds.unshift({
        id: Date.now(),
        type: document.getElementById('swapType').value,
        user: 'آریا پورمند',
        complexName: document.getElementById('swapHall').value,
        hallName: '',
        hallImage: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=600&q=80",
        currentSlot: document.getElementById('swapCurrent').value,
        desiredSlot: document.getElementById('swapDesired').value || 'توافقی',
        price: 650000,
        note: 'آگهی تایید شده توسط سیستم'
    });
    closeModal();
    renderView();
    showToast("✅ آگهی معاوضه سانس شما در سانس‌بازار منتشر شد!");
}

function handleSwapAction(adId) {
    showToast("درخواست شما برای مالک سانس ارسال شد! پس از تایید، انتقال سانس انجام می‌شود.");
}

function openLeagueRegisterModal() {
    const leagueKeys = Object.keys(state.leagues);
    document.getElementById('modalTitle').innerText = "ثبت‌نام تیم در لیگ استانی سانس‌یار";
    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label class="form-label">انتخاب استان و رده سنی</label>
            <select id="leagueTargetSelect" class="form-control">
                ${leagueKeys.map(k => `<option value="${k}" ${state.selectedLeagueKey === k ? 'selected' : ''}>${k}</option>`).join('')}
            </select>
        </div>
        <div class="form-group">
            <label class="form-label">نام تیم</label>
            <input id="leagueTeamName" class="form-control" placeholder="مثلاً: عقاب‌های سبلان">
        </div>
        <div class="form-group">
            <label class="form-label">نام سرپرست تیم</label>
            <input class="form-control" value="آریا پورمند">
        </div>
        <button class="btn btn-primary btn-block" onclick="registerLeagueTeam()">ثبت نهایی تیم در جدول لیگ استانی</button>
    `;
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function registerLeagueTeam() {
    const targetKey = document.getElementById('leagueTargetSelect').value;
    const name = document.getElementById('leagueTeamName').value.trim() || "تیم جدید سانس‌یار";
    const targetLeague = state.leagues[targetKey];
    targetLeague.teams.push({
        rank: targetLeague.teams.length + 1,
        team: name,
        played: 0,
        won: 0,
        gd: "0",
        pts: 0
    });
    state.selectedLeagueKey = targetKey;
    closeModal();
    renderView();
    showToast(`🏆 تیم «${name}» با موفقیت در لیگ ${targetKey} ثبت شد!`);
}

/* ==================== 2. HALL OWNER VIEWS ==================== */

function renderOwnerDashboard() {
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-chart-line"></i> پنل مدیریت مجموعه ورزشی المپیک آرتا</h3>
        </div>
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">درآمد ماه جاری</div>
                <div class="kpi-val" style="color:var(--primary)">۴۸,۵۰۰,۰۰۰ ت</div>
                <div class="kpi-trend">▲ ۲۴٪ رشد نسبت به ماه قبل</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">نرخ اشغال سالن‌ها</div>
                <div class="kpi-val">۸۴٪</div>
                <div class="kpi-trend">${state.complexes[0].halls.length} سالن فعال تحت پوشش</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">رزروهای قطعی امروز</div>
                <div class="kpi-val">۱۴ سانس</div>
                <div class="kpi-trend">۶ مورد پرداخت دنگی</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">تسویه حساب آنی</div>
                <div class="kpi-val" style="color:var(--success)">۱۲,۳۰۰,۰۰۰ ت</div>
                <div class="kpi-trend">آماده واریز به شبا</div>
            </div>
        </div>

        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-bell"></i> آخرین رزروهای ثبت شده برای سالن‌های شما</h3>
        </div>
        <div class="responsive-grid-2">
            ${state.myBookings.map(b => `
                <div class="swap-card">
                    <div style="display:flex; justify-content:space-between; font-size:13px;">
                        <strong>${b.hallName}</strong>
                        <span style="color:var(--success); font-weight:800;">+${b.price.toLocaleString()} ت</span>
                    </div>
                    <div style="font-size:11px; color:var(--text-muted); margin-top:6px;">
                        زمان: ${b.date} | ${b.time} • وضعیت: ${b.paymentType}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderOwnerHalls() {
    const myComplex = state.complexes[0];
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-building"></i> مدیریت سالن‌های ${myComplex.name}</h3>
            <button class="btn btn-primary btn-sm" onclick="openAddHallModal()">+ افزودن سالن جدید</button>
        </div>
        <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">
            شما می‌توانید برای هر سالن در مجموعه خود تصویر، تعرفه، رشته ورزشی و وضعیت فعال/غیرفعال مجزا تعریف کنید:
        </p>
        <div class="responsive-grid-3">
            ${myComplex.halls.map(h => `
                <div class="complex-card">
                    <div class="card-cover" style="background-image:url('${h.image}'); height:140px;">
                        <div class="card-cover-overlay"></div>
                        <div class="card-badges">
                            <span class="hall-count-pill">${h.sport}</span>
                            <span class="rating-pill">${h.capacity}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <h4 style="font-size:14px; font-weight:800; margin-bottom:4px;">${h.name}</h4>
                        <div style="font-size:11px; color:var(--text-muted); margin-bottom:10px;">
                            کفپوش: ${h.floorType}
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
                            <strong style="color:var(--primary); font-size:13px;">${h.price.toLocaleString()} تومان</strong>
                            <button class="btn btn-outline btn-sm" onclick="showToast('ویرایش تعرفه و ساعات کاری سالن باز شد')">تنظیمات سانس</button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function openAddHallModal() {
    document.getElementById('modalTitle').innerText = "افزودن سالن جدید به مجموعه";
    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label class="form-label">نام سالن (مثلاً: سالن والیبال شماره ۲)</label>
            <input id="newHallName" class="form-control" placeholder="نام سالن را وارد کنید">
        </div>
        <div class="form-group">
            <label class="form-label">رشته ورزشی</label>
            <select id="newHallSport" class="form-control">
                <option>فوتسال</option>
                <option>والیبال</option>
                <option>بسکتبال</option>
                <option>پدل</option>
            </select>
        </div>
        <div class="form-group">
            <label class="form-label">قیمت هر سانس (تومان)</label>
            <input id="newHallPrice" type="number" class="form-control" value="500000">
        </div>
        <button class="btn btn-primary btn-block" onclick="addNewHallToOwner()">ثبت سالن در مجموعه</button>
    `;
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function addNewHallToOwner() {
    const name = document.getElementById('newHallName').value.trim() || "سالن جدید شماره ۴";
    const sport = document.getElementById('newHallSport').value;
    const price = parseInt(document.getElementById('newHallPrice').value) || 500000;
    state.complexes[0].halls.push({
        id: Date.now(),
        name,
        sport,
        capacity: "۱۲ نفر",
        price,
        floorType: "کفپوش استاندارد",
        image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80"
    });
    closeModal();
    renderView();
    showToast("✅ سالن جدید با تصویر اختصاصی به مجموعه ورزشی اضافه شد!");
}

function renderOwnerSchedule() {
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-calendar-days"></i> جدول وضعیت سانس‌های امروز</h3>
        </div>
        <div class="swap-card">
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:12px;">
                برای مشاهده <strong>نام، شماره تماس و وضعیت پرداخت رزروکننده</strong> روی سانس‌های رزرو شده (آبی/سبز) کلیک کنید:
            </p>
            <div class="slots-grid">
                ${TIME_SLOTS.map((s, idx) => `
                    <div class="slot-btn ${s.booked ? 'selected' : ''}" onclick="handleOwnerSlotClick(${idx})">
                        <span class="slot-time">${s.time}</span>
                        <span class="slot-price">${s.booked ? '👤 ' + s.bookerName.split(' ')[0] + ' (مشاهده)' : 'آزاد (ثبت حضوری)'}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function handleOwnerSlotClick(slotIndex) {
    const slot = TIME_SLOTS[slotIndex];
    if (slot.booked) {
        document.getElementById('modalTitle').innerText = `جزئیات رزرو سانس (${slot.time})`;
        document.getElementById('modalBody').innerHTML = `
            <div style="background:var(--bg-input); border:1px solid var(--border); border-radius:14px; padding:14px; font-size:13px; line-height:2;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; padding-bottom:8px; border-bottom:1px solid var(--border);">
                    <span class="badge-demo">کد رهگیری: ${slot.trackingCode || 'SY-8420'}</span>
                    <span style="color:#059669; font-weight:800; font-size:12px;">● تایید و قفل شده</span>
                </div>
                <div><strong>👤 نام رزروکننده:</strong> ${slot.bookerName}</div>
                <div><strong>📞 شماره تماس:</strong> <span dir="ltr" style="font-weight:800; color:#0284c7;">${slot.bookerPhone}</span></div>
                <div><strong>🏟️ سالن:</strong> ${slot.hallName || 'سالن فوتسال شماره ۱'}</div>
                <div><strong>⏰ بازه زمانی:</strong> امروز - ${slot.time}</div>
                <div><strong>💳 وضعیت پرداخت:</strong> <span style="color:#059669; font-weight:700;">${slot.payStatus}</span></div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:14px;">
                <a href="tel:${slot.bookerPhone.replace(/-/g, '')}" class="btn btn-primary" style="text-decoration:none;">
                    <i class="fa-solid fa-phone"></i> تماس تلفنی با رزروکننده
                </a>
                <button class="btn btn-outline" onclick="closeModal()">بستن پنجره</button>
            </div>
        `;
        document.getElementById('modalOverlay').classList.remove('hidden');
    } else {
        document.getElementById('modalTitle').innerText = `ثبت رزرو حضوری / تلفنی (${slot.time})`;
        document.getElementById('modalBody').innerHTML = `
            <div class="form-group">
                <label class="form-label">نام و نام خانوادگی رزروکننده</label>
                <input id="manualBookerName" class="form-control" placeholder="مثلاً: رضا محمدی">
            </div>
            <div class="form-group">
                <label class="form-label">شماره تلفن همراه</label>
                <input id="manualBookerPhone" class="form-control" placeholder="0914-000-0000">
            </div>
            <button class="btn btn-primary btn-block" onclick="confirmManualOwnerBooking(${slotIndex})">
                ثبت و قفل کردن سانس
            </button>
        `;
        document.getElementById('modalOverlay').classList.remove('hidden');
    }
}

function confirmManualOwnerBooking(slotIndex) {
    const name = document.getElementById('manualBookerName').value.trim() || "مشتری حضوری";
    const phone = document.getElementById('manualBookerPhone').value.trim() || "0914-123-4567";
    TIME_SLOTS[slotIndex].booked = true;
    TIME_SLOTS[slotIndex].bookerName = name;
    TIME_SLOTS[slotIndex].bookerPhone = phone;
    TIME_SLOTS[slotIndex].hallName = "سالن فوتسال شماره ۱";
    TIME_SLOTS[slotIndex].payStatus = "ثبت حضوری توسط سالن‌دار";
    TIME_SLOTS[slotIndex].trackingCode = "SY-" + Math.floor(1000 + Math.random() * 9000);
    closeModal();
    renderView();
    showToast(`✅ سانس به نام ${name} (${phone}) ثبت شد!`);
}

/* ==================== 3. SUPER ADMIN VIEWS ==================== */

function renderAdminDashboard() {
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-gauge-high"></i> داشبورد مدیریت کل سانس‌یار (نمای سرمایه‌گذار)</h3>
            <button class="btn btn-primary btn-sm" onclick="openSponsorPitchModal()">
                <i class="fa-solid fa-calculator"></i> ماشین‌حساب درآمد
            </button>
        </div>
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">ارزش کل تراکنش‌ها (GMV)</div>
                <div class="kpi-val" style="color:var(--primary)">۱.۴۲ میلیارد ت</div>
                <div class="kpi-trend">▲ ۳۸٪ رشد ماهانه</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">مجموعه‌ها و سالن‌ها</div>
                <div class="kpi-val">۲۸ مجموعه / ۶۴ سالن</div>
                <div class="kpi-trend">در ۳ استان فعال</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">کاربران فعال ماهانه</div>
                <div class="kpi-val">۱۱,۴۵۰ ورزشکار</div>
                <div class="kpi-trend">میانگین ۳.۲ رزرو در ماه</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">درآمد کارمزد پلتفرم</div>
                <div class="kpi-val" style="color:var(--success)">۱۱۴ میلیون ت</div>
                <div class="kpi-trend">کمیسیون ۸٪ + اسپانسرینگ لیگ + فروشگاه</div>
            </div>
        </div>

        <div class="swap-card">
            <h4 style="font-size:14px; font-weight:800; margin-bottom:10px;">📊 مزیت‌های رقابتی کلیدی سانس‌یار برای جذب سرمایه:</h4>
            <ul style="font-size:12px; color:var(--text-muted); padding-right:18px; line-height:2;">
                <li><strong>ساختار درختی مجموعه/سالن:</strong> مدیریت یکپارچه چندین سالن مجزا زیر نظر یک مجموعه ورزشی.</li>
                <li><strong>پرداخت دنگی وایرال:</strong> هر رزرو ۱۰ تا ۱۲ کاربر جدید را بدون هزینه تبلیغات وارد پلتفرم می‌کند.</li>
                <li><strong>سانس‌بازار (معاوضه + یار کمکی):</strong> کاهش نرخ کنسلی سالن‌داران به زیر ۲٪ و افزایش تکمیل ظرفیت سانس‌ها.</li>
                <li><strong>لیگ استانی و فروشگاه ورزشی:</strong> جذب اسپانسرهای استانی و کشوری در رده‌های سنی مختلف و فروش تجهیزات با تحویل در سالن.</li>
            </ul>
        </div>
    `;
}

function renderAdminComplexes() {
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-check-double"></i> نظارت و تایید مجموعه‌های ورزشی</h3>
        </div>
        <div class="responsive-grid-2">
            ${state.complexes.map(c => `
                <div class="swap-card">
                    <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
                        <img src="${c.image}" style="width:64px; height:64px; border-radius:10px; object-fit:cover;">
                        <div>
                            <strong>${c.name}</strong>
                            <div style="font-size:11px; color:var(--text-muted); margin-top:3px;">
                                مالک: ${c.ownerName} | ${c.halls.length} سالن زیرمجموعه
                            </div>
                        </div>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button class="btn btn-success btn-sm" onclick="showToast('مجموعه ${c.name} تایید و در صفحه اول ویژه شد')">تایید / ویژه کردن</button>
                        <button class="btn btn-outline btn-sm" onclick="showToast('گزارش مالی مجموعه دریافت شد')">گزارش کمیسیون</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderAdminLeague() {
    return `
        <div class="sec-header">
            <h3 class="sec-title"><i class="fa-solid fa-medal"></i> مدیریت اسپانسرها و جدول لیگ استانی</h3>
        </div>
        <div class="swap-card">
            <div style="font-size:13px; margin-bottom:8px;">
                <strong>استان‌های فعال فعلی:</strong> اردبیل (جوانان)، تبریز (نوجوانان)، ارومیه (بزرگسالان)
            </div>
            <div style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">
                اسپانسرهای فعلی لیگ استانی: نوشیدنی انرژی‌زا هایپ، پوشاک ورزشی مجید، صنایع غذایی شیرین‌عسل
            </div>
            <button class="btn btn-primary" onclick="showToast('فراخوان ثبت‌نام فصل جدید لیگ استانی برای تمام تیم‌ها پیامک شد!')">
                اعلام شروع ثبت‌نام فصل جدید لیگ استانی
            </button>
        </div>
    `;
}

/* ==================== UTILITIES ==================== */

function closeModal() {
    document.getElementById('modalOverlay').classList.add('hidden');
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.remove('hidden');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        t.classList.add('hidden');
    }, 3200);
}
