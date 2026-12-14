/* Pornavhd 站点插件：演员制成人视频站。
 * 列表与搜索解析站点文章卡片（article.thumb-block），演员页与分类页走 searchLink，
 * 播放使用应用内网页（webVideo）：原站播放器为 Google Drive 分段的 BYTERANGE HLS，
 * 原生 HLS 解析不支持 BYTERANGE，故不实现 videos。
 */
Park.register({
  i18n: {
    'zh-Hant': {
      '演员制成人视频站，支持最新、演员索引与搜索': '演員製成人影片站，支援最新、演員索引與搜尋',
      '按作品标题或演员名搜索': '依作品標題或演員名搜尋',
      '页面不存在': '頁面不存在',
      '站点请求失败': '站台請求失敗',
      '视频列表解析失败': '影片清單解析失敗',
      '视频详情解析失败': '影片詳情解析失敗',
      '播放地址解析失败': '播放位址解析失敗',
      '演员列表地址无效': '演員清單位址無效',
    },
    ja: {
      '演员制成人视频站，支持最新、演员索引与搜索': '女優制成人動画サイト。最新・女優索引・検索に対応',
      '按作品标题或演员名搜索': '作品タイトルまたは女優名で検索',
      '页面不存在': 'ページが見つかりません',
      '站点请求失败': 'サイトへのリクエストが失敗しました',
      '视频列表解析失败': '動画リストの解析に失敗しました',
      '视频详情解析失败': '動画詳細の解析に失敗しました',
      '播放地址解析失败': '再生アドレスの解析に失敗しました',
      '演员列表地址无效': '女優リストのアドレスが無効です',
    },
    ko: {
      '演员制成人视频站，支持最新、演员索引与搜索': '배우 기반 성인 동영상 사이트. 최신, 배우 색인, 검색 지원',
      '按作品标题或演员名搜索': '작품 제목 또는 배우 이름으로 검색',
      '页面不存在': '페이지가 없습니다',
      '站点请求失败': '사이트 요청 실패',
      '视频列表解析失败': '동영상 목록 분석 실패',
      '视频详情解析失败': '동영상 상세 분석 실패',
      '播放地址解析失败': '재생 주소 분석 실패',
      '演员列表地址无效': '배우 목록 주소가 잘못되었습니다',
    },
    en: {
      '演员制成人视频站，支持最新、演员索引与搜索': 'Actor-based adult video site with latest feed, actor index and search',
      '按作品标题或演员名搜索': 'Search by work title or actor name',
      '页面不存在': 'Page not found',
      '站点请求失败': 'Site request failed',
      '视频列表解析失败': 'Failed to parse video list',
      '视频详情解析失败': 'Failed to parse video details',
      '播放地址解析失败': 'Failed to resolve playback URL',
      '演员列表地址无效': 'Invalid actor list URL',
    },
    es: {
      '演员制成人视频站，支持最新、演员索引与搜索': 'Sitio de vídeos para adultos por actriz, con novedades, índice de actrices y búsqueda',
      '按作品标题或演员名搜索': 'Buscar por título de la obra o nombre de la actriz',
      '页面不存在': 'Página no encontrada',
      '站点请求失败': 'La solicitud al sitio falló',
      '视频列表解析失败': 'Error al analizar la lista de vídeos',
      '视频详情解析失败': 'Error al analizar los detalles del vídeo',
      '播放地址解析失败': 'Error al resolver la dirección de reproducción',
      '演员列表地址无效': 'Dirección de la lista de actrices no válida',
    },
    ru: {
      '演员制成人视频站，支持最新、演员索引与搜索': 'Сайт взрослых видео по актрисам: свежие, индекс актрис и поиск',
      '按作品标题或演员名搜索': 'Поиск по названию работы или имени актрисы',
      '页面不存在': 'Страница не найдена',
      '站点请求失败': 'Не удалось выполнить запрос к сайту',
      '视频列表解析失败': 'Не удалось разобрать список видео',
      '视频详情解析失败': 'Не удалось разобрать данные видео',
      '播放地址解析失败': 'Не удалось разобрать адрес воспроизведения',
      '演员列表地址无效': 'Неверный адрес списка актрис',
    },
    ar: {
      '演员制成人视频站，支持最新、演员索引与搜索': 'موقع أفلام للبالغين حسب الممثلة، مع آخر التحديثات وفهرس الممثلات والبحث',
      '按作品标题或演员名搜索': 'ابحث بعنوان العمل أو اسم الممثلة',
      '页面不存在': 'الصفحة غير موجودة',
      '站点请求失败': 'فشل طلب الموقع',
      '视频列表解析失败': 'تعذر تحليل قائمة الفيديو',
      '视频详情解析失败': 'تعذر تحليل تفاصيل الفيديو',
      '播放地址解析失败': 'تعذر تحليل عنوان التشغيل',
      '演员列表地址无效': 'عنوان قائمة الممثيلات غير صالح',
    },
  },
  key: 'pornavhd',
  name: 'Pornavhd',
  version: '0.1.0',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  color: '#5F76E8',
  description: '演员制成人视频站，支持最新、演员索引与搜索',
  homepage: 'https://pornavhd.com',
  domains: ['pornavhd.com'],
  language: 'en',
  network: { mode: 'auto', origin: 'https://pornavhd.com', vpnHint: true },
  imageHeaders: { Referer: 'https://pornavhd.com/' },
  linkPatterns: ['pornavhd\\.com/(\\d{4}/\\d{2}/\\d{2}/[^\\/?#]+)\\/?'],
  defaultFeed: 'latest',
  feeds: [
    { key: 'latest', label: '最新' },
    { key: 'actors', label: '演员' },
  ],
  searchHint: '按作品标题或演员名搜索',
  BASE: 'https://pornavhd.com',
  ACTOR_PREFIX: 'a:',

  async getPage(url) {
    const r = await this.http.get(url, { timeout: 30000 });
    if (r.status === 404) throw Park.error('NOT_FOUND', '页面不存在');
    if (!r.ok) throw Park.error('HTTP', '站点请求失败', { status: r.status, url: r.url || url });
    const final = Park.url.response(this, r, url);
    return { html: r.body, doc: Park.html.parse(r.body), url: (final && final.href) || url };
  },

  meta(doc, selector) {
    const el = doc.querySelector(selector);
    return (el && el.getAttribute('content')) || '';
  },

  coverOf(article) {
    const img = article.querySelector && article.querySelector('img');
    const cover = (img && (img.getAttribute('src') || img.getAttribute('data-src')))
      || article.getAttribute('data-main-thumb') || '';
    return /^https:\/\//.test(cover) ? cover : '';
  },

  videoCard(a) {
    const href = a.getAttribute('href') || '';
    let u;
    try { u = new URL(href, this.BASE); } catch (_) { return null; }
    if (!Park.url.site(this, u.href)) return null;
    const m = /^\/(\d{4}\/\d{2}\/\d{2}\/[^\/]+)\/?$/.exec(u.pathname);
    if (!m) return null;
    const article = (a.closest && a.closest('article')) || a;
    const img = article.querySelector('img');
    const title = a.getAttribute('title') || (img && img.getAttribute('alt'))
      || Park.html.text(article.querySelector('.title')) || '';
    const duration = Park.html.text(article.querySelector('.duration')) || '';
    return {
      id: m[1],
      title: title.trim(),
      cover: this.coverOf(article),
      coverAspect: 16 / 9,
      ...(duration ? { duration } : {}),
    };
  },

  cards(doc) {
    const items = [], seen = new Set();
    for (const a of doc.querySelectorAll('article.thumb-block a[href]')) {
      const item = this.videoCard(a);
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      items.push(item);
    }
    return items;
  },

  actorCard(a) {
    const href = a.getAttribute('href') || '';
    let u;
    try { u = new URL(href, this.BASE); } catch (_) { return null; }
    if (!Park.url.site(this, u.href)) return null;
    let slug = '';
    const path = /^\/actor\/([^\/]+)\/?$/.exec(u.pathname);
    if (path) slug = decodeURIComponent(path[1]);
    else {
      const q = u.searchParams.get('actors');
      slug = q ? decodeURIComponent(q) : '';
    }
    if (!slug) return null;
    const article = (a.closest && a.closest('article')) || a;
    const title = Park.html.text(article.querySelector('.actor-title')) || decodeURIComponent(slug);
    return { id: this.ACTOR_PREFIX + slug, title: title.trim(), cover: this.coverOf(article), coverAspect: 16 / 9 };
  },

  actorCards(doc) {
    const items = [], seen = new Set();
    for (const a of doc.querySelectorAll('article.thumb-block a[href]')) {
      const item = this.actorCard(a);
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      items.push(item);
    }
    return items;
  },

  actorUrl(slug) {
    return this.BASE + '/actor/' + encodeURIComponent(slug) + '/';
  },

  listUrl(base, page) {
    if (page <= 1) return base;
    const u = new URL(base, this.BASE);
    const rest = u.pathname.replace(/\/$/, '');
    if (!rest) return u.origin + '/page/' + page + '/' + u.search;
    return u.origin + rest + '/page/' + page + '/' + u.search;
  },

  restOf(pathname) {
    return pathname.replace(/\/page\/\d+\/?$/, '').replace(/\/$/, '') || '/';
  },

  validCursor(cursor, base) {
    if (!cursor) return false;
    let u;
    try { u = new URL(cursor, this.BASE); } catch (_) { return false; }
    if (!Park.url.site(this, u.href)) return false;
    const baseRest = this.restOf(new URL(base, this.BASE).pathname);
    const rest = this.restOf(u.pathname);
    return rest === baseRest || rest === baseRest + '/';
  },

  paging(doc, base, finalUrl, page, query) {
    const baseRest = this.restOf(new URL(base, this.BASE).pathname);
    let cursor = null, later = false;
    for (const a of doc.querySelectorAll('.pagination a[href]')) {
      let u;
      try { u = new URL(a.getAttribute('href'), finalUrl); } catch (_) { continue; }
      if (!Park.url.site(this, u.href)) continue;
      if (this.restOf(u.pathname) !== baseRest) continue;
      if (query && u.searchParams.get('s') !== query) continue;
      const n = Number((/\/page\/(\d+)/.exec(u.pathname) || [])[1]);
      if (!Number.isInteger(n) || n <= 0) continue;
      if (n === page + 1) cursor = u.href;
      else if (n > page) later = true;
    }
    if (!cursor && later) cursor = this.listUrl(base, page + 1);
    return { hasNext: !!cursor, cursor };
  },

  async feed(key, req) {
    const page = Math.max(1, Math.floor(Number(req.page) || 1));
    let base;
    if (key === 'latest') base = this.BASE + '/';
    else if (key === 'actors') base = this.BASE + '/sample-page/actors/';
    else throw Park.error('CONFIG', '视频列表解析失败');
    const url = this.validCursor(req.cursor, base) ? req.cursor : this.listUrl(base, page);
    const { doc, url: finalUrl } = await this.getPage(url);
    const items = key === 'actors' ? this.actorCards(doc) : this.cards(doc);
    if (!items.length && !doc.querySelector('.pagination')) throw Park.error('PARSE', '视频列表解析失败');
    const pg = this.paging(doc, base, finalUrl, page, null);
    return { items, page, hasNext: pg.hasNext, cursor: pg.cursor };
  },

  async search(req) {
    const keyword = String(req.keyword || '').trim();
    if (!keyword) return { items: [], page: 1, hasNext: false };
    const page = Math.max(1, Math.floor(Number(req.page) || 1));
    const base = this.BASE + '/?s=' + encodeURIComponent(keyword);
    const url = this.validCursor(req.cursor, base) ? req.cursor : this.listUrl(base, page);
    const { doc, url: finalUrl } = await this.getPage(url);
    const items = this.cards(doc);
    const pg = this.paging(doc, base, finalUrl, page, keyword);
    return { items, page, hasNext: pg.hasNext, cursor: pg.cursor };
  },

  async detail(id) {
    const value = String(id);
    if (value.indexOf(this.ACTOR_PREFIX) === 0) return this.actorDetail(value.slice(this.ACTOR_PREFIX.length));
    if (!/^\d{4}\/\d{2}\/\d{2}\/[^\/]+$/.test(value)) throw Park.error('NOT_FOUND', '页面不存在');
    const { doc, url } = await this.getPage(this.BASE + '/' + value + '/');
    const title = Park.html.text(doc.querySelector('.video-infos h1')) || Park.html.text(doc.querySelector('h1'))
      || this.meta(doc, 'meta[property="og:title"]');
    if (!title) throw Park.error('PARSE', '视频详情解析失败');
    const cover = this.meta(doc, 'meta[itemprop="thumbnailUrl"]') || this.meta(doc, 'meta[property="og:image"]');
    const categories = [], actors = [], seenC = new Set(), seenA = new Set();
    for (const a of doc.querySelectorAll('.tags-list a[href]')) {
      const href = a.getAttribute('href') || '';
      const name = Park.html.text(a).trim();
      if (!name) continue;
      if (href.indexOf('/category/') >= 0 && !seenC.has(name)) {
        seenC.add(name);
        categories.push({ name, keyword: name });
      } else if (href.indexOf('/actor/') >= 0 && !seenA.has(name)) {
        seenA.add(name);
        let abs = '';
        const site = Park.url.site(this, href, url);
        if (site) abs = site.href;
        actors.push({ name, url: abs });
      }
    }
    const actorUrl = actors.map((a) => a.url).filter((u) => u && /^\/actor\//.test(new URL(u).pathname))[0] || '';
    return {
      id: value,
      title,
      cover: /^https:\/\//.test(cover) ? cover : '',
      coverAspect: 16 / 9,
      url,
      description: this.meta(doc, 'meta[itemprop="description"]') || this.meta(doc, 'meta[property="og:description"]') || '',
      uploaded: this.meta(doc, 'meta[itemprop="uploadDate"]') || undefined,
      duration: this.clock(this.meta(doc, 'meta[itemprop="duration"]')) || undefined,
      authors: actors.map((a) => a.name).filter(Boolean),
      ...(actorUrl ? { authorSearch: { url: actorUrl } } : {}),
      tags: categories.length ? [{ namespace: 'category', label: '分类', tags: categories }] : [],
      chapters: null,
    };
  },

  clock(iso) {
    const m = /^P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(String(iso || ''));
    if (!m) return '';
    const h = Number(m[2] || 0), mm = Number(m[3] || 0), s = Number(m[4] || 0);
    if (!h && !mm && !s) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return (h ? h + ':' + pad(mm) : pad(mm)) + ':' + pad(s);
  },

  async actorDetail(slug) {
    if (!slug) throw Park.error('NOT_FOUND', '页面不存在');
    const base = this.actorUrl(slug);
    const { doc, url } = await this.getPage(base);
    const title = Park.html.text(doc.querySelector('h1.widget-title')) || Park.html.text(doc.querySelector('h1')) || decodeURIComponent(slug);
    const items = this.cards(doc);
    return {
      id: this.ACTOR_PREFIX + slug,
      title,
      cover: items.length ? items[0].cover : '',
      url,
      description: '',
      chapters: null,
      related: items,
    };
  },

  async related(workId, req) {
    const value = String(workId);
    if (value.indexOf(this.ACTOR_PREFIX) !== 0) return { items: [], page: 1, hasNext: false };
    const base = this.actorUrl(value.slice(this.ACTOR_PREFIX.length));
    const page = Math.max(1, Math.floor(Number(req.page) || 1));
    const url = this.validCursor(req.cursor, base) ? req.cursor : this.listUrl(base, page);
    const { doc, url: finalUrl } = await this.getPage(url);
    const pg = this.paging(doc, base, finalUrl, page, null);
    return { items: this.cards(doc), page, hasNext: pg.hasNext, cursor: pg.cursor };
  },

  resolveContentLink(value) {
    const url = Park.url.site(this, value);
    if (!url) return null;
    if (!url.search && !url.hash) {
      if (/^\/actor\/[^\/]+\/?$/.test(url.pathname)) return { type: 'search', url: url.href, authorPlaylist: true };
      if (/^\/category\/[^\/]+\/?$/.test(url.pathname)) return { type: 'search', url: url.href };
    }
    return null;
  },

  async searchLink(value, req = {}) {
    const base = this.contentBase(value);
    const page = Math.max(1, Math.floor(Number(req.page) || 1));
    const url = this.validCursor(req.cursor, base) ? req.cursor : this.listUrl(base, page);
    const { doc, url: finalUrl } = await this.getPage(url);
    const pg = this.paging(doc, base, finalUrl, page, null);
    return { items: this.cards(doc), page, hasNext: pg.hasNext, cursor: pg.cursor };
  },

  contentBase(value) {
    const url = Park.url.site(this, value);
    if (!url) throw Park.error('CONFIG', '演员列表地址无效');
    if (!url.search && !url.hash) {
      const actor = /^\/actor\/([^\/]+)\/?$/.exec(url.pathname);
      if (actor) return this.actorUrl(decodeURIComponent(actor[1]));
      const category = /^\/category\/([^\/]+)\/?$/.exec(url.pathname);
      if (category) return this.BASE + '/category/' + category[1] + '/';
    }
    throw Park.error('CONFIG', '演员列表地址无效');
  },

  async webVideo(id) {
    const value = String(id);
    if (!/^\d{4}\/\d{2}\/\d{2}\/[^\/]+$/.test(value)) throw Park.error('NOT_FOUND', '页面不存在');
    const { doc } = await this.getPage(this.BASE + '/' + value + '/');
    const iframe = doc.querySelector('.video-player iframe[src]') || doc.querySelector('iframe[src*="playerrecord"]');
    const raw = (iframe && iframe.getAttribute('src')) || this.meta(doc, 'meta[itemprop="embedUrl"]');
    let u = null;
    try { u = raw ? new URL(raw, this.BASE) : null; } catch (_) { u = null; }
    if (!u || u.protocol !== 'https:') throw Park.error('PARSE', '播放地址解析失败');
    return { url: u.href, navigationDomains: ['streamorigin.cc'], frameDomains: [] };
  },
});

