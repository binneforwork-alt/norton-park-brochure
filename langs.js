/* Brochure languages.
   To add a language (e.g. Chinese):
   1. Put its page images in brochures/<code>/001.jpg, 002.jpg ... (same numbering).
   2. Add one entry below. The switcher, links (#zh) and page all update by themselves. */
window.BROCHURES = [
  { code: 'vi', label: 'Tiếng Việt', short: 'VI', pages: 86,
    ui: { tag: 'Tinh chọn chuẩn chuyên gia', read: 'Đọc brochure điện tử', page: 'Trang',
          prev: 'Trang trước', next: 'Trang sau', full: 'Toàn màn hình', lang: 'Ngôn ngữ',
          hint: 'Kéo góc trang, vuốt hoặc dùng phím ← → để lật.', other: 'Brochure bằng ngôn ngữ khác',
          open: 'Mở bản', loading: 'Đang tải trang…', first: 'Bìa', last: 'Bìa sau' } },
  { code: 'en', label: 'English', short: 'EN', pages: 86,
    ui: { tag: 'Curated living for global minds', read: 'Read the e-brochure', page: 'Page',
          prev: 'Previous page', next: 'Next page', full: 'Full screen', lang: 'Language',
          hint: 'Drag a page corner, swipe, or use the ← → keys to turn pages.', other: 'Brochure in other languages',
          open: 'Open', loading: 'Loading pages…', first: 'Cover', last: 'Back cover' } },
  { code: 'ko', label: '한국어', short: 'KO', pages: 86,
    ui: { tag: '글로벌 인재를 위한 엄선된 라이프스타일', read: '전자 브로슈어 보기', page: '페이지',
          prev: '이전 페이지', next: '다음 페이지', full: '전체 화면', lang: '언어',
          hint: '페이지 모서리를 드래그하거나 스와이프, ← → 키로 넘기세요.', other: '다른 언어 브로슈어',
          open: '열기', loading: '페이지 불러오는 중…', first: '표지', last: '뒤표지' } }
  /* Example for Chinese, once images are in brochures/zh/:
  ,{ code: 'zh', label: '中文', short: 'ZH', pages: 86,
    ui: { tag: '为全球精英甄选的生活', read: '阅读电子手册', page: '页', prev: '上一页', next: '下一页',
          full: '全屏', lang: '语言', hint: '拖动页角、滑动或使用 ← → 键翻页。', other: '其他语言版本',
          open: '打开', loading: '正在加载…', first: '封面', last: '封底' } } */
];
