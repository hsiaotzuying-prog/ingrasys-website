(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  var menuBtn = document.getElementById('mobile-menu-btn');
  var drawer = document.getElementById('mobile-nav-drawer');
  if (menuBtn && drawer) {
    var setMenuOpen = function (open) {
      drawer.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var icon = menuBtn.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = open ? 'close' : 'menu';
    };

    menuBtn.addEventListener('click', function () {
      var isHidden = drawer.classList.contains('hidden');
      setMenuOpen(isHidden);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  // 2. Homepage: Interactive Vera Rubin NVL72 Simulation
  var showcase = document.getElementById('nvl72-showcase');
  if (showcase) {
    var toggleBtn = document.getElementById('sim-toggle-btn');
    var toggleIcon = document.getElementById('sim-toggle-icon');
    var toggleLabel = document.getElementById('sim-toggle-label');
    var isPlaying = true;

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isPlaying = !isPlaying;
        showcase.classList.toggle('sim-paused', !isPlaying);
        toggleBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
        if (toggleIcon) toggleIcon.textContent = isPlaying ? 'pause' : 'play_arrow';
        if (toggleLabel) toggleLabel.textContent = isPlaying ? '運行中' : '已暫停';
      });
    }

    var simTabs = document.querySelectorAll('[data-sim-view]');
    var captionEl = document.getElementById('sim-active-caption');
    var descEl = document.getElementById('sim-description');
    var layerOptical = document.getElementById('layer-optical');
    var layerThermal = document.getElementById('layer-thermal');
    var layerSwitch = document.getElementById('layer-switch-spine');

    var viewData = {
      rack: {
        caption: 'VIEW: FULL RACK + OPTICAL MESH',
        desc: '顯示完整機櫃：18 組運算節點托盤、NVLink 交換矩陣與雙側液冷歧管即時運作狀態。',
        opticalOpacity: '1',
        thermalOpacity: '1',
        switchOpacity: '1'
      },
      nvlink: {
        caption: 'VIEW: NVLINK 6th-GEN OPTICAL FLOW',
        desc: '聚焦 72-GPU 全互連光流通道：高達 260 TB/s 聚合頻寬於運算節點與交換矩陣間高速傳輸。',
        opticalOpacity: '1',
        thermalOpacity: '0.25',
        switchOpacity: '1'
      },
      thermal: {
        caption: 'VIEW: DIRECT-TO-CHIP LIQUID LOOP',
        desc: '聚焦雙側液冷歧管迴路：低溫進液與高溫回水形成閉環，支援 130kW+ 機櫃級散熱需求。',
        opticalOpacity: '0.25',
        thermalOpacity: '1',
        switchOpacity: '0.45'
      }
    };

    var activateSimView = function (key) {
      var cfg = viewData[key];
      if (!cfg) return;

      simTabs.forEach(function (t) {
        var selected = t.getAttribute('data-sim-view') === key;
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.setAttribute('tabindex', selected ? '0' : '-1');
        t.classList.toggle('bg-dark-primary-container', selected);
        t.classList.toggle('text-dark-on-primary-container', selected);
        t.classList.toggle('text-dark-on-surface-variant', !selected);
        t.classList.toggle('hover:text-dark-on-surface', !selected);
      });

      if (captionEl) captionEl.textContent = cfg.caption;
      if (descEl) descEl.textContent = cfg.desc;
      if (layerOptical) layerOptical.style.opacity = cfg.opticalOpacity;
      if (layerThermal) layerThermal.style.opacity = cfg.thermalOpacity;
      if (layerSwitch) layerSwitch.style.opacity = cfg.switchOpacity;
    };

    simTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activateSimView(tab.getAttribute('data-sim-view'));
      });
    });
  }

  // 3. Solutions Page: Architecture Layer Switcher
  var solTabs = document.querySelectorAll('[data-sol-tab]');
  if (solTabs.length > 0) {
    var solPanels = {
      compute: document.getElementById('sol-panel-compute'),
      cooling: document.getElementById('sol-panel-cooling'),
      fabric: document.getElementById('sol-panel-fabric')
    };

    var activateSolTab = function (key) {
      if (!solPanels[key]) return;
      solTabs.forEach(function (t) {
        var active = t.getAttribute('data-sol-tab') === key;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
        t.classList.toggle('bg-light-primary-container', active);
        t.classList.toggle('text-light-on-primary-container', active);
        t.classList.toggle('text-light-on-surface', !active);
        t.classList.toggle('hover:text-light-primary', !active);
      });
      Object.keys(solPanels).forEach(function (k) {
        if (solPanels[k]) solPanels[k].hidden = (k !== key);
      });
    };

    solTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activateSolTab(tab.getAttribute('data-sol-tab'));
      });
    });

    var solParams = new URLSearchParams(window.location.search);
    var requestedLayer = solParams.get('layer');
    if (requestedLayer && solPanels[requestedLayer]) {
      activateSolTab(requestedLayer);
    }
  }

  // 4. Products Page: Category Filter
  var prodFilterBtns = document.querySelectorAll('[data-prod-filter]');
  if (prodFilterBtns.length > 0) {
    var prodCards = document.querySelectorAll('[data-prod-cat]');
    var prodCountEl = document.getElementById('prod-count');

    var applyProdFilter = function (cat) {
      var visibleCount = 0;
      prodFilterBtns.forEach(function (b) {
        var active = b.getAttribute('data-prod-filter') === cat;
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.setAttribute('tabindex', active ? '0' : '-1');
        b.classList.toggle('bg-light-primary-container', active);
        b.classList.toggle('text-light-on-primary-container', active);
        b.classList.toggle('text-light-on-surface', !active);
        b.classList.toggle('hover:text-light-primary', !active);
      });

      prodCards.forEach(function (card) {
        var match = (cat === 'all' || card.getAttribute('data-prod-cat') === cat);
        card.classList.toggle('hidden', !match);
        if (match) visibleCount++;
      });

      if (prodCountEl) prodCountEl.textContent = '顯示 ' + visibleCount + ' 項產品';
    };

    prodFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyProdFilter(btn.getAttribute('data-prod-filter'));
      });
    });

    var prodParams = new URLSearchParams(window.location.search);
    var requestedCat = prodParams.get('category');
    if (requestedCat && ['all', 'compute', 'cooling', 'storage'].indexOf(requestedCat) !== -1) {
      applyProdFilter(requestedCat);
    }
  }

  // 5. News Page: Category Filter & Article Reader Modal
  var newsFilterBtns = document.querySelectorAll('[data-news-filter]');
  if (newsFilterBtns.length > 0) {
    var newsCards = document.querySelectorAll('[data-news-cat]');
    var applyNewsFilter = function (cat) {
      newsFilterBtns.forEach(function (b) {
        var active = b.getAttribute('data-news-filter') === cat;
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.setAttribute('tabindex', active ? '0' : '-1');
        b.classList.toggle('bg-light-primary-container', active);
        b.classList.toggle('text-light-on-primary-container', active);
        b.classList.toggle('text-light-on-surface', !active);
        b.classList.toggle('hover:text-light-primary', !active);
      });
      newsCards.forEach(function (card) {
        var match = (cat === 'all' || card.getAttribute('data-news-cat') === cat);
        card.classList.toggle('hidden', !match);
      });
    };

    newsFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyNewsFilter(btn.getAttribute('data-news-filter'));
      });
    });

    var newsArticles = {
      'article-1': {
        meta: '2026.11.18 · MANUFACTURING',
        title: '擴展北美與亞太 AI 液冷產線',
        lead: 'Ingrasys 正式啟用北美德州與台灣桃園次世代全液冷 AI 伺服器機櫃產線，全面強化 NVIDIA Vera Rubin NVL72 等級系統的 L11/L12 整櫃組裝與燒機交付能量。',
        body: [
          '因應全球超大規模雲端服務商對高功耗 AI 叢集的急遽需求，新擴建之智慧製造中心配置自動化 SMT 貼片產線、精密氦氣測漏系統，以及百萬瓦級液冷循環燒機測試區。',
          '每座 Vera Rubin NVL72 機櫃皆於出廠前完成 72 小時滿載 AI 運算壓測與完整訊號完整性 (SI) 驗證，協助客戶大幅縮短資料中心現場部署時間。'
        ],
        ctaText: '洽詢 L12 製造交付',
        ctaHref: 'contact.html?topic=manufacturing'
      },
      'article-2': {
        meta: '2026.10.29 · PRODUCT',
        title: '發表雙迴路 CDU 散熱模組',
        lead: '全新 IG-CDU 400kW 排級液對液冷卻分配單元正式量產，針對單櫃突破 130kW+ 的運算密度打造高冗餘熱交換與智慧漏液保護架構。',
        body: [
          'IG-CDU 400kW 採用 N+1 冗餘變頻幫浦、高效率板式熱交換器與即時壓力／流量遙測控制器，可無縫並聯支援多座全液冷運算機櫃。',
          '內建自動化漏液偵測與秒級閥門隔離機制，結合 Redfish / SNMP 遠端管理介面，能協助資料中心維運團隊將整體 PUE 壓低至 1.12 以下。'
        ],
        ctaText: '索取 CDU 規格書',
        ctaHref: 'contact.html?topic=cdu'
      },
      'article-3': {
        meta: '2026.09.14 · ESG',
        title: '榮獲 OCP 永續架構技術認證',
        lead: 'Ingrasys 憑藉模組化 Open Rack v3 (ORv3) 儲存機櫃與液冷餘熱回收系統設計，獲頒 Open Compute Project 永續資料中心架構認證。',
        body: [
          '透過高轉換效率 48V 直流匯流排、無工具可回收機構設計，以及 Direct-to-Chip 高溫回水餘熱再利用方案，有效降低超大規模資料中心的碳排強度。',
          'Ingrasys 持續推動全球製造基地導入再生能源與低碳供應鏈稽核，實踐高算力與環境永續並行的企業承諾。'
        ],
        ctaText: '瀏覽產品架構',
        ctaHref: 'products.html?category=storage'
      }
    };

    var openArticleModal = function (id) {
      var article = newsArticles[id];
      if (!article) return;
      openDialog({
        eyebrow: article.meta,
        title: article.title,
        paragraphs: [article.lead].concat(article.body),
        ctaText: article.ctaText,
        ctaHref: article.ctaHref
      });
    };

    newsCards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        var href = card.getAttribute('href') || '';
        if (href.indexOf('#article-') === 0) {
          e.preventDefault();
          var id = href.slice(1);
          history.replaceState(null, '', '#' + id);
          openArticleModal(id);
        }
      });
    });

    if (window.location.hash && newsArticles[window.location.hash.slice(1)]) {
      openArticleModal(window.location.hash.slice(1));
    }
  }

  // 6. Contact Page: Topic Pre-selection & Form Submission
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var topicSelect = document.getElementById('solution-topic');
    var contactParams = new URLSearchParams(window.location.search);
    var requestedTopic = contactParams.get('topic');
    if (topicSelect && requestedTopic) {
      var matchingOption = topicSelect.querySelector('option[value="' + requestedTopic + '"]');
      if (matchingOption) topicSelect.value = requestedTopic;
    }

    var feedback = document.getElementById('form-feedback');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (feedback) {
        var refCode = 'IG-' + String(Math.floor(1000 + Math.random() * 9000));
        feedback.textContent = '已收到您的申請（編號 ' + refCode + '），工程團隊將於一個工作日內與您聯繫。';
        feedback.classList.remove('hidden');
      }
      contactForm.reset();
      if (topicSelect && requestedTopic) {
        var opt = topicSelect.querySelector('option[value="' + requestedTopic + '"]');
        if (opt) topicSelect.value = requestedTopic;
      }
    });
  }

  // 7. Shared Accessible Modal (Legal / Policy & News Article Reader)
  var modalEl = null;
  var lastFocusedEl = null;

  var closeDialog = function () {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  var ensureDialog = function () {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'ingrasys-modal';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'ingrasys-modal-title');
    modalEl.className = 'hidden fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-container-lowest/80';
    modalEl.innerHTML =
      '<div class="relative w-full max-w-2xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md max-h-[85vh] overflow-y-auto">' +
        '<div class="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">' +
          '<div class="flex flex-col gap-gutter-xs">' +
            '<span id="ingrasys-modal-eyebrow" class="font-mono text-mono-md text-light-primary"></span>' +
            '<h2 id="ingrasys-modal-title" class="font-headline text-headline-md text-light-on-surface"></h2>' +
          '</div>' +
          '<button type="button" id="ingrasys-modal-close" aria-label="關閉視窗" class="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change">' +
            '<span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>' +
          '</button>' +
        '</div>' +
        '<div id="ingrasys-modal-body" class="flex flex-col gap-gutter-md font-body text-body-md text-light-outline text-pretty"></div>' +
        '<div id="ingrasys-modal-footer" class="pt-gutter-md border-t border-light-outline-variant flex items-center justify-end gap-gutter-md"></div>' +
      '</div>';

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeDialog();
    });

    var closeBtn = modalEl.querySelector('#ingrasys-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeDialog);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl && !modalEl.classList.contains('hidden')) {
        closeDialog();
      }
    });

    return modalEl;
  };

  var openDialog = function (cfg) {
    lastFocusedEl = document.activeElement;
    var dlg = ensureDialog();
    dlg.querySelector('#ingrasys-modal-eyebrow').textContent = cfg.eyebrow || '';
    dlg.querySelector('#ingrasys-modal-title').textContent = cfg.title || '';

    var bodyEl = dlg.querySelector('#ingrasys-modal-body');
    bodyEl.innerHTML = '';
    (cfg.paragraphs || []).forEach(function (text, idx) {
      var p = document.createElement('p');
      p.textContent = text;
      if (idx === 0) {
        p.className = 'text-light-on-surface font-medium';
      }
      bodyEl.appendChild(p);
    });

    var footerEl = dlg.querySelector('#ingrasys-modal-footer');
    footerEl.innerHTML = '';
    if (cfg.ctaText && cfg.ctaHref) {
      var ctaLink = document.createElement('a');
      ctaLink.href = cfg.ctaHref;
      ctaLink.className = 'inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-light-primary-container text-light-on-primary-container hover:bg-light-primary font-label text-label-lg transition-colors duration-state-change';
      ctaLink.innerHTML = '<span>' + cfg.ctaText + '</span><span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>';
      footerEl.appendChild(ctaLink);
    }
    var dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.textContent = '關閉';
    dismissBtn.className = 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container font-label text-label-lg transition-colors duration-state-change';
    dismissBtn.addEventListener('click', closeDialog);
    footerEl.appendChild(dismissBtn);

    dlg.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    var closeBtn = dlg.querySelector('#ingrasys-modal-close');
    if (closeBtn) closeBtn.focus();
  };

  var legalDocs = {
    privacy: {
      eyebrow: 'LEGAL // PRIVACY POLICY',
      title: '隱私權政策',
      paragraphs: [
        'Ingrasys Technology Inc. 重視企業客戶與網站訪客的個人資料保護。本網站所蒐集之聯絡表單資料（包含姓名、企業信箱、公司名稱與專案諮詢內容）僅用於回覆業務與架構工程諮詢。',
        '我們採取嚴格的資訊安全存取控管措施，未經您明確同意，不會將相關資料出售或提供予無關第三方。如需查詢、更正或刪除個人聯絡資料，請聯繫 contact@ingrasys.com。'
      ]
    },
    terms: {
      eyebrow: 'LEGAL // TERMS OF USE',
      title: '使用條款',
      paragraphs: [
        '本網站刊載之產品架構資訊、效能數據（包含 Vera Rubin NVL72、CDU 與 ORv3 機櫃規格）係供企業技術評估參考，實際配置與交期以正式技術規格書與商務合約為準。',
        '網站內之文字、架構圖示與視覺設計均受相關智慧財產權法規保護，未經書面授權不得重製或作商業用途使用。'
      ]
    },
    compliance: {
      eyebrow: 'ESG & COMPLIANCE',
      title: 'ESG 與法規聲明',
      paragraphs: [
        'Ingrasys 全球製造據點嚴格遵循 ISO 9001 品質管理、ISO 14001 環境管理、ISO 45001 職業安全衛生及 RBA 責任商業聯盟行為準則。',
        '我們持續投資 Direct-to-Chip 全液冷節能架構與低 PUE 資料中心方案，協助客戶降低 AI 算力碳足跡，並符合歐盟 RoHS、REACH 與區域能源法規要求。'
      ]
    }
  };

  document.querySelectorAll('a[href="#privacy"], a[href="#terms"], a[href="#compliance"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var key = link.getAttribute('href').slice(1);
      if (legalDocs[key]) openDialog(legalDocs[key]);
    });
  });
})();
