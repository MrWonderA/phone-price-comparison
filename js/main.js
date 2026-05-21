/**
 * 主逻辑文件 - 手机性价比对比网站
 * 功能：排序、筛选、搜索、对比、页面路由
 */

// ========== 全局状态 ==========
var state = {
  currentSort: 'score',
  sortAsc: false,
  selectedBrands: [],
  priceMin: 0,
  priceMax: 99999,
  compareList: JSON.parse(localStorage.getItem('phoneCompare') || '[]'),
  currentPage: 1,
  pageSize: 12,
  filteredPhones: [],
  searchKeyword: ''
};

// ========== DOM 引用缓存 ==========
var $ = function(id) { return document.getElementById(id); };
var grid = $('phoneGrid');
var resultCount = $('resultCount');
var compareBar = $('compareBar');
var compareCount = $('compareCount');
var compareThumbs = $('compareThumbs');
var compareBadge = $('compareBadge');

// ========== 品牌颜色映射 ==========
var brandColors = {
  '华为': '#CC0000', '苹果': '#1A1A1A', '小米': '#FF6900',
  'OPPO': '#008000', 'vivo': '#4A00FF', '荣耀': '#C41010',
  '一加': '#EB0028', '真我': '#FFA500', '红米': '#FF6900', 'iQOO': '#1E90FF',
  '三星': '#1428A0', '魅族': '#00B4FF', '努比亚': '#D00000', 'Google': '#4285F4'
};

var brandImages = {
  '华为': '📱', '苹果': '🍎', '小米': '📱', 'OPPO': '📱', 'vivo': '📱',
  '荣耀': '📱', '一加': '📱', '真我': '📱', '红米': '📱', 'iQOO': '📱',
  '三星': '📱', '魅族': '📱', '努比亚': '📱', 'Google': '📱'
};

function getJdUrl(phone) {
  if (phone.jdSkuId) {
    return 'https://item.jd.com/' + phone.jdSkuId + '.html';
  }
  return 'https://search.jd.com/Search?keyword=' + encodeURIComponent(phone.model) + '&enc=utf-8';
}

function getPhoneImage(phone) {
  var color = brandColors[phone.brand] || '#165DFF';
  var label = brandImages[phone.brand] + ' ' + phone.brand + '\n' + phone.model.replace(/[+]/g, ' ');
  return 'https://placehold.co/300x380/' + color.replace('#','') + '/FFFFFF?text=' + encodeURIComponent(label) + '&font=source-sans-pro';
}

function getPhoneThumb(phone) {
  var color = brandColors[phone.brand] || '#165DFF';
  return 'https://placehold.co/80x100/' + color.replace('#','') + '/FFFFFF?text=' + encodeURIComponent(brandImages[phone.brand] + ' ' + phone.brand) + '&font=source-sans-pro';
}

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', function() {
  // 延迟模拟数据加载
  setTimeout(function() {
    applyFilters();
    updateCompareBar();
    initHashRouting();
  }, 500);
});

// ========== 页面路由 ==========
function initHashRouting() {
  var hash = window.location.hash.replace('#', '') || 'home';
  showPage(hash);
  window.addEventListener('hashchange', function() {
    var h = window.location.hash.replace('#', '') || 'home';
    showPage(h);
  });
}

function showPage(page) {
  // 隐藏所有页面
  document.querySelectorAll('.page-content').forEach(function(el) {
    el.classList.add('hidden');
  });
  // 显示目标页面
  var target = $('page-' + page);
  if (target) {
    target.classList.remove('hidden');
    if (page === 'detail') {
      renderDetailPage();
    } else if (page === 'compare') {
      renderComparePage();
    }
  } else {
    $('page-404').classList.remove('hidden');
  }
  // 关闭搜索框
  hideSearchResults();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== 排序 ==========
function setSort(type) {
  state.currentSort = type;
  state.currentPage = 1;
  document.querySelectorAll('.sort-btn').forEach(function(btn) {
    btn.className = btn.className.replace(/bg-primary text-white|bg-gray-100 text-gray-600/g, '') + ' bg-gray-100 text-gray-600';
  });
  var activeBtn = document.querySelector('.sort-btn[data-sort="' + type + '"]');
  if (activeBtn) {
    activeBtn.className = activeBtn.className.replace(/bg-gray-100 text-gray-600/g, '') + ' bg-primary text-white';
  }
  applyFilters();
}

// ========== 品牌筛选 ==========
function toggleBrand(brand) {
  var btn = document.querySelector('.filter-btn[data-brand="' + brand + '"]');
  if (brand === 'all') {
    state.selectedBrands = [];
    document.querySelectorAll('.filter-btn[data-brand]').forEach(function(b) {
      if (b.dataset.brand === 'all') {
        b.className = b.className.replace(/bg-gray-100 text-gray-600/g, '') + ' bg-primary text-white';
      } else {
        b.className = b.className.replace(/bg-primary text-white/g, '') + ' bg-gray-100 text-gray-600';
      }
    });
  } else {
    var idx = state.selectedBrands.indexOf(brand);
    if (idx > -1) {
      state.selectedBrands.splice(idx, 1);
    } else {
      state.selectedBrands.push(brand);
    }
    document.querySelectorAll('.filter-btn[data-brand]').forEach(function(b) {
      if (b.dataset.brand === 'all') {
        b.className = b.className.replace(/bg-primary text-white/g, '') + ' bg-gray-100 text-gray-600';
      } else if (state.selectedBrands.indexOf(b.dataset.brand) > -1) {
        b.className = b.className.replace(/bg-gray-100 text-gray-600/g, '') + ' bg-primary text-white';
      } else {
        b.className = b.className.replace(/bg-primary text-white/g, '') + ' bg-gray-100 text-gray-600';
      }
    });
    if (state.selectedBrands.length === 0) {
      document.querySelector('.filter-btn[data-brand="all"]').className = document.querySelector('.filter-btn[data-brand="all"]').className.replace(/bg-gray-100 text-gray-600/g, '') + ' bg-primary text-white';
      document.querySelector('.filter-btn[data-brand="all"]').classList.remove('bg-gray-100', 'text-gray-600');
    }
  }
  state.currentPage = 1;
  applyFilters();
}

// ========== 价格筛选 ==========
function setPriceRange(min, max) {
  state.priceMin = min;
  state.priceMax = max;
  state.currentPage = 1;
  document.querySelectorAll('#priceFilters .filter-btn').forEach(function(btn) {
    if (btn.dataset.price === (min === 0 && max === 99999 ? 'all' : min + '-' + (max === 99999 ? '5000+' : max))) {
      btn.classList.add('active', 'bg-primary', 'text-white');
      btn.classList.remove('bg-gray-100', 'text-gray-600');
    } else {
      btn.classList.remove('active', 'bg-primary', 'text-white');
      btn.classList.add('bg-gray-100', 'text-gray-600');
    }
  });
  applyFilters();
}

function applyCustomPrice() {
  var min = parseInt($('customMinPrice').value) || 0;
  var max = parseInt($('customMaxPrice').value) || 99999;
  if (min >= 0 && max > 0 && min <= max) {
    setPriceRange(min, max);
  }
}

// ========== 筛选与排序 ==========
function applyFilters() {
  // 品牌筛选
  var filtered = phonesData;
  if (state.selectedBrands.length > 0) {
    filtered = filtered.filter(function(p) {
      return state.selectedBrands.indexOf(p.brand) > -1;
    });
  }
  // 价格筛选
  filtered = filtered.filter(function(p) {
    return p.price >= state.priceMin && p.price <= state.priceMax;
  });
  // 搜索关键词
  if (state.searchKeyword) {
    var kw = state.searchKeyword.toLowerCase();
    filtered = filtered.filter(function(p) {
      return p.model.toLowerCase().indexOf(kw) > -1 || p.brand.indexOf(kw) > -1;
    });
  }
  // 排序
  var sort = state.currentSort;
  filtered.sort(function(a, b) {
    if (sort === 'score') return b.score - a.score;
    if (sort === 'price') return a.price - b.price;
    if (sort === 'sales') return b.sales - a.sales;
    if (sort === 'releaseDate') return b.releaseDate.localeCompare(a.releaseDate);
    return 0;
  });
  state.filteredPhones = filtered;
  resultCount.textContent = filtered.length;
  state.currentPage = 1;
  state.pageSize = 12;
  renderPhones(true);
}

// ========== 渲染手机卡片 ==========
function renderPhones(reset) {
  if (reset) grid.innerHTML = '';

  var start = reset ? 0 : grid.children.length;
  var end = Math.min(state.currentPage * state.pageSize, state.filteredPhones.length);
  var phonesToRender = state.filteredPhones.slice(start, end);

  if (phonesToRender.length === 0 && start === 0) {
    grid.innerHTML = '<div class="col-span-full text-center py-20 text-gray-400"><i class="fas fa-search text-4xl mb-3"></i><p>没有找到匹配的手机</p></div>';
    $('loadMore').classList.add('hidden');
    return;
  }

  var html = '';
  phonesToRender.forEach(function(phone) {
    var isCompared = state.compareList.indexOf(phone.id) > -1;
    var brandColor = brandColors[phone.brand] || '#165DFF';
    var imgSrc = getPhoneImage(phone);

    var medalHtml = '';
    if (phone.rank === 1) medalHtml = '<span class="absolute -top-1 -left-1 w-9 h-9 rounded-xl medal-gold flex items-center justify-center text-white shadow-lg z-10" style="box-shadow:0 2px 12px rgba(255,167,38,0.4)"><i class="fas fa-crown text-sm"></i></span>';
    else if (phone.rank === 2) medalHtml = '<span class="absolute -top-1 -left-1 w-9 h-9 rounded-xl medal-silver flex items-center justify-center text-white shadow-lg z-10" style="box-shadow:0 2px 12px rgba(176,176,176,0.4)"><i class="fas fa-crown text-sm"></i></span>';
    else if (phone.rank === 3) medalHtml = '<span class="absolute -top-1 -left-1 w-9 h-9 rounded-xl medal-bronze flex items-center justify-center text-white shadow-lg z-10" style="box-shadow:0 2px 12px rgba(205,127,50,0.4)"><i class="fas fa-crown text-sm"></i></span>';

    var scoreRing = '<div class="score-ring" style="width:36px;height:36px">'
      + '<svg width="36" height="36" viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="14"/>'
      + '<circle class="fg" cx="18" cy="18" r="14" stroke="' + brandColor + '" stroke-dasharray="' + (phone.score / 100 * 88) + ' 88"/></svg>'
      + '<span class="absolute text-[10px] font-bold" style="color:' + brandColor + '">' + phone.score + '</span></div>';

    var compareBtn = isCompared
      ? '<button onclick="event.stopPropagation();toggleCompare(' + phone.id + ')" class="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary text-white"><i class="fas fa-check mr-0.5"></i>已选</button>'
      : '<button onclick="event.stopPropagation();toggleCompare(' + phone.id + ')" class="px-2.5 py-1 rounded-lg text-xs font-medium border border-gray-200 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all"><i class="fas fa-plus mr-0.5"></i>对比</button>';

    html += '<div class="bg-white rounded-2xl border border-gray-100 shadow-sm card-tilt relative fade-in overflow-hidden" onclick="goToJd(' + phone.id + ')" style="border-top:3px solid ' + brandColor + '">'
      + medalHtml
      + '<div class="p-4">'
      // 图片 + 品牌标签
      + '<div class="flex items-start gap-3">'
      + '<img src="' + imgSrc + '" alt="' + phone.model + '" class="w-20 h-24 object-contain rounded-xl bg-gray-50" loading="lazy" onerror="this.src=\'https://placehold.co/100x120/e2e8f0/666?text=Phone\'">'
      + '<div class="flex-1 min-w-0">'
      + '<div class="flex items-center gap-1.5 mb-1">'
      + '<span class="text-xs px-2 py-0.5 rounded-full font-medium text-white" style="background:' + brandColor + '">' + phone.brand + '</span>'
      + '<span class="text-xs text-gray-400">#' + phone.rank + '</span>'
      + '</div>'
      + '<h3 class="text-sm font-semibold text-gray-900 truncate leading-tight">' + phone.model + '</h3>'
      + '<div class="mt-2 flex items-baseline gap-1.5">'
      + '<span class="text-lg font-bold" style="color:' + brandColor + '">¥' + phone.price.toLocaleString() + '</span>'
      + '<span class="text-[11px] text-gray-400">月销' + (phone.sales / 10000).toFixed(1) + '万</span>'
      + '</div>'
      + '</div>'
      + '</div>'
      // 标签
      + '<div class="mt-3 flex flex-wrap gap-1.5">'
      + '<span class="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 border border-gray-200">' + phone.specs.processor + '</span>'
      + '<span class="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 border border-gray-200">' + phone.specs.ram + '</span>'
      + '<span class="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 border border-gray-200">' + phone.specs.battery + '</span>'
      + '</div>'
      // 底部：分数 + 对比按钮
      + '<div class="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">'
      + '<div class="flex items-center gap-2">'
      + '<span class="text-[10px] text-gray-400">评分</span>'
      + scoreRing
      + '</div>'
      + compareBtn
      + '</div>'
      + '</div></div>';
  });

  if (reset) { grid.innerHTML = html; }
  else { grid.insertAdjacentHTML('beforeend', html); }

  var totalLoaded = reset ? phonesToRender.length : grid.querySelectorAll('.fade-in').length;
  if (totalLoaded < state.filteredPhones.length) {
    $('loadMore').classList.remove('hidden');
  } else {
    $('loadMore').classList.add('hidden');
  }
}

function loadMore() {
  state.currentPage++;
  renderPhones(false);
}

// ========== 无限滚动 ==========
var scrollTimer;
window.addEventListener('scroll', function() {
  if ($('loadMore').classList.contains('hidden')) return;
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(function() {
    var loadMoreBtn = $('loadMore');
    var rect = loadMoreBtn.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      loadMore();
    }
  }, 200);
});

// ========== 搜索 ==========
function searchPhones(keyword) {
  state.searchKeyword = keyword;
  var searchResults = $('searchResults');
  var searchResultsList = $('searchResultsList');
  var clearBtn = $('searchClearBtn');

  if (keyword.trim().length === 0) {
    hideSearchResults();
    clearBtn.classList.add('hidden');
    applyFilters();
    return;
  }

  clearBtn.classList.remove('hidden');
  var kw = keyword.toLowerCase();
  var matches = phonesData.filter(function(p) {
    return p.model.toLowerCase().indexOf(kw) > -1 || p.brand.indexOf(kw) > -1;
  }).slice(0, 10);

  // 也更新列表
  applyFilters();

  if (matches.length === 0) {
    searchResultsList.innerHTML = '<div class="p-4 text-center text-gray-400 text-sm">没有找到匹配的手机</div>';
    searchResults.classList.remove('hidden');
    return;
  }

  var html = '';
  matches.forEach(function(phone) {
    var modelHighlighted = phone.model.replace(new RegExp('(' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<span class="search-highlight">$1</span>');
    html += '<div class="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0 transition-colors" onclick="goToJd(' + phone.id + '); hideSearchResults();">'
      + '<img src="' + getPhoneThumb(phone) + '" alt="' + phone.model + '" class="w-10 h-12 object-contain" onerror="this.src=\'https://placehold.co/60x80/e2e8f0/666?text=Phone\'">'
      + '<div class="flex-1 min-w-0">'
      + '<div class="text-sm font-medium text-gray-900">' + modelHighlighted + '</div>'
      + '<div class="text-xs text-gray-400">' + phone.brand + ' · ¥' + phone.price.toLocaleString() + ' · 评分' + phone.score + '</div>'
      + '</div>'
      + '<span class="text-xs text-primary font-medium">查看详情</span>'
      + '</div>';
  });

  searchResultsList.innerHTML = html;
  searchResults.classList.remove('hidden');
}

function hideSearchResults() {
  $('searchResults').classList.add('hidden');
}

function clearSearch() {
  $('globalSearch').value = '';
  state.searchKeyword = '';
  $('searchClearBtn').classList.add('hidden');
  hideSearchResults();
  applyFilters();
}

function handleSearchKeydown(e) {
  if (e.key === 'Escape') {
    clearSearch();
    $('globalSearch').blur();
  }
}

// 点击页面其他地方关闭搜索结果
document.addEventListener('click', function(e) {
  if (!e.target.closest('#globalSearch') && !e.target.closest('#searchResults')) {
    hideSearchResults();
  }
});

// ========== 对比管理 ==========
function toggleCompare(id) {
  var idx = state.compareList.indexOf(id);
  if (idx > -1) {
    state.compareList.splice(idx, 1);
  } else {
    if (state.compareList.length >= 4) {
      showToast('最多只能选择4款手机进行对比');
      return;
    }
    state.compareList.push(id);
  }
  localStorage.setItem('phoneCompare', JSON.stringify(state.compareList));
  updateCompareBar();
  applyFilters();
}

function clearCompare() {
  state.compareList = [];
  localStorage.setItem('phoneCompare', JSON.stringify(state.compareList));
  updateCompareBar();
  applyFilters();
}

function updateCompareBar() {
  var count = state.compareList.length;
  compareCount.textContent = count;

  if (count > 0) {
    compareBar.classList.remove('translate-y-full');
    if (compareBadge) {
      compareBadge.textContent = count;
      compareBadge.classList.remove('hidden');
    }
  } else {
    compareBar.classList.add('translate-y-full');
    if (compareBadge) {
      compareBadge.classList.add('hidden');
    }
  }

  var html = '';
  state.compareList.forEach(function(id) {
    var phone = phonesData.find(function(p) { return p.id === id; });
    if (phone) {
      var bc = brandColors[phone.brand] || '#165DFF';
      html += '<div class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 shrink-0" style="background:' + bc + '10">'
        + '<img src="' + getPhoneThumb(phone) + '" alt="' + phone.model + '" class="w-7 h-9 object-contain rounded">'
        + '<span class="text-xs text-gray-700 truncate max-w-[70px] font-medium">' + phone.model + '</span>'
        + '<button onclick="event.stopPropagation(); toggleCompare(' + id + ')" class="text-gray-400 hover:text-red-500 text-xs ml-1"><i class="fas fa-times-circle"></i></button>'
        + '</div>';
    }
  });
  compareThumbs.innerHTML = html;
}

// ========== 详情页 ==========
function goToDetail(id) {
  window.location.hash = 'detail/' + id;
  showPage('detail');
}

function goToJd(id) {
  var phone = phonesData.find(function(p) { return p.id === id; });
  if (phone) {
    window.open(getJdUrl(phone), '_blank');
  }
}

function renderDetailPage() {
  var match = window.location.hash.match(/detail\/(\d+)/);
  if (!match) {
    $('detailContent').innerHTML = '<div class="text-center py-20 text-gray-400"><i class="fas fa-exclamation-circle text-4xl mb-3"></i><p>手机信息未找到</p></div>';
    return;
  }
  var id = parseInt(match[1]);

  var phone = phonesData.find(function(p) { return p.id === id; });
  if (!phone) {
    $('detailContent').innerHTML = '<div class="text-center py-20 text-gray-400"><i class="fas fa-exclamation-circle text-4xl mb-3"></i><p>手机信息未找到</p></div>';
    return;
  }

  // 同价位推荐
  var samePricePhones = phonesData.filter(function(p) {
    return p.id !== phone.id && Math.abs(p.price - phone.price) <= 1500;
  }).slice(0, 4);

  // 同品牌推荐
  var sameBrandPhones = phonesData.filter(function(p) {
    return p.id !== phone.id && p.brand === phone.brand;
  }).slice(0, 4);

  var prosHtml = phone.pros.map(function(p) { return '<li class="flex items-start gap-2"><i class="fas fa-check-circle text-green-500 mt-0.5"></i><span>' + p + '</span></li>'; }).join('');
  var consHtml = phone.cons.map(function(c) { return '<li class="flex items-start gap-2"><i class="fas fa-times-circle text-red-500 mt-0.5"></i><span>' + c + '</span></li>'; }).join('');

  var specsHtml = '';
  var specItems = [
    { label: '处理器', value: phone.specs.processor },
    { label: '运行内存', value: phone.specs.ram },
    { label: '存储空间', value: phone.specs.storage },
    { label: '屏幕', value: phone.specs.screen },
    { label: '电池容量', value: phone.specs.battery },
    { label: '摄像头', value: phone.specs.camera },
    { label: '充电功率', value: phone.specs.charging },
    { label: '发布时间', value: phone.releaseDate },
    { label: '当前价格', value: '¥' + phone.price.toLocaleString() },
    { label: '月销量', value: phone.sales.toLocaleString() + '台' }
  ];
  specItems.forEach(function(item) {
    specsHtml += '<div class="flex justify-between py-2.5 border-b border-gray-100 last:border-0"><span class="text-sm text-gray-500">' + item.label + '</span><span class="text-sm font-medium text-gray-900 text-right max-w-[60%]">' + item.value + '</span></div>';
  });

  var recommendHtml = function(phones, title) {
    if (phones.length === 0) return '';
    var cards = phones.map(function(p) {
      return '<div class="bg-white rounded-xl border border-gray-100 p-3 cursor-pointer card-tilt" onclick="goToJd(' + p.id + ')">'
        + '<img src="' + getPhoneImage(p) + '" alt="' + p.model + '" class="w-full h-20 object-contain mb-2" onerror="this.src=\'https://placehold.co/100x120/e2e8f0/666?text=Phone\'">'
        + '<div class="text-xs font-medium text-gray-900 truncate">' + p.model + '</div>'
        + '<div class="text-xs text-primary font-bold mt-1">¥' + p.price.toLocaleString() + '</div>'
        + '</div>';
    }).join('');
    return '<div class="mt-8"><h3 class="text-base font-bold text-gray-900 mb-3">' + title + '</h3><div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + cards + '</div></div>';
  };

  var html = ''
    + '<button onclick="window.location.hash=\'home\';showPage(\'home\')" class="mb-4 text-sm text-gray-500 hover:text-primary transition-colors"><i class="fas fa-arrow-left mr-1"></i>返回列表</button>'
    + '<div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">'
    + '<div class="p-6 sm:p-8">'
    + '<div class="flex flex-col sm:flex-row gap-6">'
    + '<div class="w-full sm:w-48 shrink-0"><img src="' + getPhoneImage(phone) + '" alt="' + phone.model + '" class="w-full h-48 object-contain bg-gray-50 rounded-xl" onerror="this.src=\'https://placehold.co/150x180/e2e8f0/666?text=Phone\'"></div>'
    + '<div class="flex-1"><div class="flex items-center gap-2 mb-1"><span class="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500">#' + phone.rank + '</span><span class="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500">' + phone.brand + '</span>'
    + phone.tags.map(function(t) { return '<span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">' + t + '</span>'; }).join('')
    + '</div>'
    + '<h2 class="text-2xl font-bold text-gray-900">' + phone.model + '</h2>'
    + '<div class="mt-3 flex items-baseline gap-3"><span class="text-3xl font-bold text-primary">¥' + phone.price.toLocaleString() + '</span><span class="text-sm text-gray-400">月销 ' + (phone.sales / 10000).toFixed(1) + ' 万</span></div>'
    + '<div class="mt-3 flex items-center gap-2"><span class="text-sm text-gray-500">性价比评分</span><div class="w-32 h-2 rounded-full bg-gray-200 overflow-hidden"><div class="h-full rounded-full bg-primary" style="width:' + phone.score + '%"></div></div><span class="text-lg font-bold text-primary">' + phone.score + '</span></div>'
    + '<div class="mt-4 flex gap-2">'
    + '<button onclick="window.open(\'' + getJdUrl(phone).replace(/'/g, "\\'") + '\',\'_blank\')" class="px-5 py-2 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-colors shadow-sm"><i class="fas fa-shopping-cart mr-1.5"></i>去京东购买</button>'
    + '<button onclick="toggleCompare(' + phone.id + ')" class="px-4 py-2 bg-primary text-white rounded-xl text-sm hover:bg-primary-dark transition-colors"><i class="fas fa-balance-scale mr-1"></i>' + (state.compareList.indexOf(phone.id) > -1 ? '取消对比' : '加入对比') + '</button>'
    + '<a href="' + phone.reviews.url + '" target="_blank" rel="noopener" class="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:border-primary hover:text-primary transition-colors"><i class="fas fa-star mr-1"></i>查看评价</a></div>'
    + '</div></div></div></div>'

    // 价格走势图
    + '<div class="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6"><div id="priceChart" class="h-72"></div></div>'

    // 核心优缺点
    + '<div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">'
    + '<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"><h3 class="text-base font-bold text-gray-900 mb-3"><i class="fas fa-thumbs-up text-green-500 mr-1"></i>优点</h3><ul class="space-y-2 text-sm text-gray-600">' + prosHtml + '</ul></div>'
    + '<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"><h3 class="text-base font-bold text-gray-900 mb-3"><i class="fas fa-thumbs-down text-red-500 mr-1"></i>缺点</h3><ul class="space-y-2 text-sm text-gray-600">' + consHtml + '</ul></div>'
    + '</div>'

    // 详细参数
    + '<div class="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">'
    + '<h3 class="text-base font-bold text-gray-900 mb-4"><i class="fas fa-list-ul text-primary mr-1"></i>详细参数</h3>'
    + specsHtml
    + '</div>'

    // 推荐
    + recommendHtml(samePricePhones, '💰 同价位推荐')
    + recommendHtml(sameBrandPhones, '🏷️ 同品牌推荐');

  $('detailContent').innerHTML = html;

  // 渲染价格走势图
  setTimeout(function() {
    renderPriceChart('priceChart', phone.priceHistory, phone.model);
  }, 100);
}

// ========== 对比页 ==========
function renderComparePage() {
  var content = $('compareContent');
  if (state.compareList.length < 2) {
    content.innerHTML = '<div class="text-center py-20"><i class="fas fa-balance-scale text-5xl text-gray-300 mb-4"></i><h2 class="text-2xl font-bold text-gray-900 mb-2">手机对比</h2><p class="text-gray-500 mb-6">请至少选择2款手机进行对比</p><a href="#home" onclick="showPage(\'home\')" class="inline-block px-6 py-2.5 bg-primary text-white rounded-xl text-sm hover:bg-primary-dark transition-colors"><i class="fas fa-arrow-left mr-1"></i>去选择手机</a></div>';
    return;
  }

  var phones = state.compareList.map(function(id) {
    return phonesData.find(function(p) { return p.id === id; });
  }).filter(Boolean);

  // 品牌颜色
  var getColor = function(p) { return brandColors[p.brand] || '#165DFF'; };
  // 浅色背景
  var getBg = function(p) { var c = brandColors[p.brand] || '#165DFF'; return c + '15'; };

  // ======== 顶部摘要卡片 ========
  var summaryCards = phones.map(function(p) {
    var c = getColor(p);
    return '<div class="bg-white rounded-2xl border shadow-sm overflow-hidden card-tilt" style="border-color:' + c + '30">'
      + '<div class="h-2" style="background:' + c + '"></div>'
      + '<div class="p-4 text-center">'
      + '<img src="' + getPhoneImage(p) + '" alt="' + p.model + '" class="h-20 mx-auto object-contain mb-3" onerror="this.src=\'https://placehold.co/80x100/e2e8f0/666?text=Phone\'">'
      + '<h4 class="text-sm font-bold text-gray-900 truncate">' + p.model + '</h4>'
      + '<div class="mt-2 flex items-center justify-center gap-2">'
      + '<span class="text-2xl font-bold" style="color:' + c + '">¥' + p.price.toLocaleString() + '</span>'
      + '</div>'
      + '<div class="mt-2 flex items-center justify-center gap-3 text-xs text-gray-400">'
      + '<span><i class="fas fa-star" style="color:' + c + '"></i> ' + p.score + '分</span>'
      + '<span><i class="fas fa-shopping-cart"></i> ' + (p.sales / 10000).toFixed(1) + '万</span>'
      + '</div>'
      + '<button onclick="toggleCompare(' + p.id + ')" class="mt-3 text-xs text-gray-400 hover:text-red-500 transition-colors"><i class="fas fa-times-circle mr-1"></i>移除</button>'
      + '</div></div>';
  }).join('');

  // ======== 参数对比行 ========
  var specLabels = [
    { key: 'processor', label: '处理器', icon: 'microchip' },
    { key: 'ram', label: '运行内存', icon: 'memory' },
    { key: 'storage', label: '存储空间', icon: 'sd-card' },
    { key: 'screen', label: '屏幕', icon: 'mobile-screen' },
    { key: 'battery', label: '电池容量', icon: 'battery-full' },
    { key: 'charging', label: '充电功率', icon: 'bolt' },
    { key: 'camera', label: '摄像头', icon: 'camera' },
  ];

  var specRows = specLabels.map(function(spec) {
    var vals = phones.map(function(p) { return p.specs[spec.key] || '-'; });
    var uniqueVals = vals.filter(function(v, i, a) { return a.indexOf(v) === i; });
    var hasDiff = uniqueVals.length > 1;

    var cells = vals.map(function(v, i) {
      var isBest = hasDiff;
      var bg = hasDiff ? getBg(phones[i]) : 'transparent';
      return '<td class="px-4 py-3 text-sm text-gray-700" style="background:' + bg + ';border-left:3px solid ' + getColor(phones[i]) + '">'
        + '<span class="font-medium">' + v + '</span>'
        + (hasDiff ? '<div class="mt-1"><span class="inline-block text-[10px] px-1.5 py-0.5 rounded font-medium" style="background:' + getColor(phones[i]) + '20;color:' + getColor(phones[i]) + '">差异点</span></div>' : '')
        + '</td>';
    }).join('');

    return '<tr class="border-b border-gray-100 compare-row"><td class="px-4 py-3 text-sm font-medium text-gray-500 whitespace-nowrap"><i class="fas fa-' + spec.icon + ' mr-2" style="color:' + getColor(phones[0]) + '"></i>' + spec.label + '</td>' + cells + '</tr>';
  }).join('');

  // ======== 数值对比行（带进度条） ========
  var numericRows = [
    { label: '价格', key: 'price', icon: 'tags', suffix: '', higher: false },
    { label: '性价比评分', key: 'score', icon: 'star', suffix: '分', higher: true, max: 100 },
    { label: '月销量', key: 'sales', icon: 'chart-line', suffix: '台', higher: true },
  ];

  var numRows = numericRows.map(function(row) {
    var vals = phones.map(function(p) { return p[row.key]; });
    var maxVal = Math.max.apply(null, vals);
    var minVal = Math.min.apply(null, vals);

    var cells = vals.map(function(v, i) {
      var pct = row.max ? (v / row.max * 100) : (v / maxVal * 100);
      if (pct < 10 && v > 0) pct = 10;
      var isWinner = row.higher ? v === maxVal : v === minVal;
      var isLoser = row.higher ? v === minVal : v === maxVal;
      var badgeCls = isWinner ? 'diff-higher' : (isLoser && vals.length > 2 ? 'diff-lower' : '');
      var label = row.key === 'sales' ? (v / 10000).toFixed(1) + '万' : (row.key === 'price' ? '¥' + v.toLocaleString() : v.toLocaleString() + row.suffix);
      return '<td class="px-4 py-3 text-sm ' + badgeCls + '" style="border-left:3px solid ' + getColor(phones[i]) + '">'
        + '<div class="flex items-center gap-2">'
        + (isWinner ? '<i class="fas fa-trophy text-xs" style="color:' + getColor(phones[i]) + '"></i>' : '')
        + '<span class="font-semibold" style="color:' + (isWinner ? getColor(phones[i]) : '#374151') + '">' + label + '</span>'
        + '</div>'
        + '<div class="mt-1.5 w-full h-1.5 rounded-full bg-gray-200 overflow-hidden" style="max-width:120px">'
        + '<div class="h-full rounded-full transition-all" style="width:' + Math.min(pct, 100) + '%;background:' + getColor(phones[i]) + '"></div></div>'
        + '</td>';
    }).join('');

    return '<tr class="border-b border-gray-100 compare-row"><td class="px-4 py-3 text-sm font-medium text-gray-500 whitespace-nowrap"><i class="fas fa-' + row.icon + ' mr-2" style="color:' + getColor(phones[0]) + '"></i>' + row.label + '</td>' + cells + '</tr>';
  }).join('');

  // ======== 优缺点 ========
  var prosConsHtml = phones.map(function(p) {
    var c = getColor(p);
    return '<div class="bg-white rounded-2xl border shadow-sm overflow-hidden" style="border-color:' + c + '30">'
      + '<div class="h-1.5" style="background:' + c + '"></div>'
      + '<div class="p-4">'
      + '<h4 class="text-sm font-bold mb-3 truncate" style="color:' + c + '">'
      + '<i class="fas fa-mobile-alt mr-1.5"></i>' + p.model + '</h4>'
      + '<div class="space-y-2">'
      + '<div><span class="inline-flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full mb-1.5"><i class="fas fa-thumbs-up text-[10px]"></i>优点</span>'
      + '<ul class="space-y-1">' + p.pros.map(function(pr) { return '<li class="flex items-start gap-1.5 text-xs text-gray-600"><i class="fas fa-check-circle text-green-400 mt-0.5 text-[10px] shrink-0"></i><span>' + pr + '</span></li>'; }).join('') + '</ul></div>'
      + '<div class="mt-2"><span class="inline-flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full mb-1.5"><i class="fas fa-thumbs-down text-[10px]"></i>缺点</span>'
      + '<ul class="space-y-1">' + p.cons.map(function(cn) { return '<li class="flex items-start gap-1.5 text-xs text-gray-600"><i class="fas fa-times-circle text-red-400 mt-0.5 text-[10px] shrink-0"></i><span>' + cn + '</span></li>'; }).join('') + '</ul></div>'
      + '</div></div></div>';
  }).join('');

  // ======== 组装 ========
  var headerHtml = '<button onclick="window.location.hash=\'home\';showPage(\'home\')" class="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-primary transition-colors"><i class="fas fa-arrow-left mr-1.5"></i>返回列表</button>'
    + '<div class="flex flex-wrap items-center justify-between gap-3 mb-6">'
    + '<h2 class="text-xl font-bold text-gray-900 flex items-center gap-2"><i class="fas fa-balance-scale text-primary"></i>多机对比</h2>'
    + '<div class="flex gap-2"><button onclick="shareCompare()" class="px-3.5 py-2 bg-primary text-white rounded-xl text-xs font-medium hover:bg-primary-dark transition-colors shadow-sm"><i class="fas fa-share-alt mr-1"></i>分享结果</button>'
    + '<button onclick="clearCompare();showPage(\'home\')" class="px-3.5 py-2 border border-gray-300 rounded-xl text-xs text-gray-500 hover:border-red-300 hover:text-red-500 transition-colors"><i class="fas fa-trash-alt mr-1"></i>清空全部</button></div></div>';

  var emptyContent = content;
  emptyContent.innerHTML = headerHtml
    // 摘要卡片
    + '<div class="grid gap-4 mb-6" style="grid-template-columns:repeat(auto-fit,minmax(' + Math.max(160, Math.min(240, 960/phones.length)) + 'px,1fr))">' + summaryCards + '</div>'
    // 雷达图
    + '<div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6"><div id="compareRadar" class="h-72 sm:h-80"></div></div>'
    // 数值对比
    + '<div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6"><div class="px-4 py-3 border-b border-gray-100 bg-gray-50/50"><h3 class="text-sm font-bold text-gray-700"><i class="fas fa-chart-bar mr-2 text-primary"></i>核心数据对比</h3></div><div class="overflow-x-auto"><table class="w-full text-left"><tbody>' + numRows + '</tbody></table></div></div>'
    // 参数对比
    + '<div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6"><div class="px-4 py-3 border-b border-gray-100 bg-gray-50/50"><h3 class="text-sm font-bold text-gray-700"><i class="fas fa-list-check mr-2 text-primary"></i>规格参数对比</h3></div><div class="overflow-x-auto"><table class="w-full text-left"><tbody>' + specRows + '</tbody></table></div></div>'
    // 优缺点
    + '<div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6"><div class="px-4 py-3 border-b border-gray-100 bg-gray-50/50"><h3 class="text-sm font-bold text-gray-700"><i class="fas fa-thumbs-up mr-2 text-primary"></i>优缺点总结</h3></div><div class="p-4 grid gap-4 sm:grid-cols-2">' + prosConsHtml + '</div></div>';

  // 渲染雷达图
  setTimeout(function() { renderCompareChart('compareRadar', phones); }, 150);
}

// ========== 分享对比结果 ==========
function shareCompare() {
  if (state.compareList.length < 2) return;
  var phones = state.compareList.map(function(id) {
    return phonesData.find(function(p) { return p.id === id; });
  }).filter(Boolean);

  var text = '【手机性价比对比】\n';
  phones.forEach(function(p) {
    text += '• ' + p.model + ' - ¥' + p.price.toLocaleString() + ' (评分:' + p.score + ')\n';
  });
  text += '\n来自 手机性价比对比网站';

  if (navigator.share) {
    navigator.share({ title: '手机对比结果', text: text });
  } else {
    // 复制到剪贴板
    var ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('对比结果已复制到剪贴板');
  }
}

// ========== Toast 提示 ==========
function showToast(msg) {
  var toast = document.createElement('div');
  toast.className = 'fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm shadow-lg slide-up';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(function() { toast.remove(); }, 2500);
}

// ========== 重置筛选 ==========
function clearAllFilters() {
  state.searchKeyword = '';
  state.selectedBrands = [];
  state.priceMin = 0;
  state.priceMax = 99999;
  $('globalSearch').value = '';
  $('customMinPrice').value = '';
  $('customMaxPrice').value = '';

  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    if (btn.dataset.brand === 'all' || btn.dataset.price === 'all') {
      btn.classList.add('active', 'bg-primary', 'text-white');
      btn.classList.remove('bg-gray-100', 'text-gray-600');
    } else {
      btn.classList.remove('active', 'bg-primary', 'text-white');
      btn.classList.add('bg-gray-100', 'text-gray-600');
    }
  });

  state.currentPage = 1;
  applyFilters();
}