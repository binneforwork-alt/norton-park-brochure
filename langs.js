/* Brochure languages.
   To add a language (e.g. Chinese), for code "zh":
   1. Put page images in brochures/zh/001.jpg ... (1100px wide), brochures/zh/hd/ (1800px, for zoom)
      and brochures/zh/th/ (240px thumbnails), same numbering as the other languages.
   2. Add one entry below (a ready template is at the bottom). Switcher, links (#zh) and page update by themselves. */
window.BROCHURES = [
  { code: 'vi', label: 'Tiếng Việt', short: 'VI', pages: 86,
    ui: { tag: 'Tinh chọn chuẩn chuyên gia', page: 'Trang', prev: 'Trang trước', next: 'Trang sau',
          full: 'Toàn màn hình', lang: 'Ngôn ngữ', all: 'Tất cả trang', zoom: 'Phóng to',
          zin: 'Phóng to', zout: 'Thu nhỏ', close: 'Đóng', reset: 'Vừa màn hình',
          rotate: 'Xoay ngang điện thoại để xem trang lớn hơn.',
          hint: 'Vuốt hoặc kéo góc trang để lật. Chạm hai lần vào trang để phóng to.',
          zhint: 'Chụm hai ngón, cuộn chuột hoặc chạm hai lần để phóng to. Kéo để di chuyển.',
          other: 'Brochure bằng ngôn ngữ khác', open: 'Mở bản', loading: 'Đang tải trang…',
          first: 'Bìa', last: 'Bìa sau' } },
  { code: 'en', label: 'English', short: 'EN', pages: 86,
    ui: { tag: 'Curated living for global minds', page: 'Page', prev: 'Previous page', next: 'Next page',
          full: 'Full screen', lang: 'Language', all: 'All pages', zoom: 'Zoom',
          zin: 'Zoom in', zout: 'Zoom out', close: 'Close', reset: 'Fit to screen',
          rotate: 'Turn your phone sideways for bigger pages.',
          hint: 'Swipe or drag a page corner to turn. Double-tap a page to zoom.',
          zhint: 'Pinch, scroll or double-tap to zoom. Drag to move around.',
          other: 'Brochure in other languages', open: 'Open', loading: 'Loading pages…',
          first: 'Cover', last: 'Back cover' } },
  { code: 'ko', label: '한국어', short: 'KO', pages: 86,
    ui: { tag: '글로벌 인재를 위한 엄선된 라이프스타일', page: '페이지', prev: '이전 페이지', next: '다음 페이지',
          full: '전체 화면', lang: '언어', all: '전체 페이지', zoom: '확대',
          zin: '확대', zout: '축소', close: '닫기', reset: '화면에 맞추기',
          rotate: '휴대폰을 가로로 돌리면 더 크게 볼 수 있습니다.',
          hint: '스와이프하거나 페이지 모서리를 끌어 넘기세요. 두 번 탭하면 확대됩니다.',
          zhint: '두 손가락으로 벌리거나, 스크롤 또는 두 번 탭하여 확대하세요. 끌어서 이동합니다.',
          other: '다른 언어 브로슈어', open: '열기', loading: '페이지 불러오는 중…',
          first: '표지', last: '뒤표지' } }
  /* Chinese template, once images are in brochures/zh/:
  ,{ code: 'zh', label: '中文', short: 'ZH', pages: 86,
    ui: { tag: '为全球精英甄选的生活', page: '页', prev: '上一页', next: '下一页',
          full: '全屏', lang: '语言', all: '全部页面', zoom: '放大',
          zin: '放大', zout: '缩小', close: '关闭', reset: '适应屏幕',
          rotate: '横屏查看可获得更大页面。',
          hint: '滑动或拖动页角翻页。双击页面可放大。',
          zhint: '双指缩放、滚动鼠标或双击放大。拖动可移动。',
          other: '其他语言版本', open: '打开', loading: '正在加载…',
          first: '封面', last: '封底' } } */
];
