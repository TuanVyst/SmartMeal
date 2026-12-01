// Single source of truth for the public landing page.
// Used by React (LandingPage) and by the build-time static shell generator
// (scripts/generate-seo-pages.mjs), so crawlers and users see the same content.

export const SITE_URL = 'https://smart-meal-three.vercel.app';
export const SITE_NAME = 'SmartMeal';
export const SITE_LOCALE = 'vi_VN';
export const OG_IMAGE = `${SITE_URL}/images/og-smartmeal.jpg`;

export const LANDING_TITLE =
  'SmartMeal – Gợi ý bữa ăn thông minh theo sức khỏe và ngân sách';

export const LANDING_DESCRIPTION =
  'SmartMeal gợi ý bữa ăn cá nhân hóa theo sức khỏe, ngân sách và nguyên liệu bạn có. Nhận diện nguyên liệu bằng AI, lập kế hoạch bữa ăn và theo dõi dinh dưỡng.';

export const AUTH_PAGE_META = {
  login: {
    path: '/login',
    title: 'Đăng nhập | SmartMeal',
    description:
      'Đăng nhập SmartMeal để xem gợi ý bữa ăn cá nhân hóa, nhật ký dinh dưỡng và kế hoạch bữa ăn của bạn.',
    robots: 'noindex, follow',
  },
  register: {
    path: '/register',
    title: 'Đăng ký miễn phí | SmartMeal',
    description:
      'Tạo tài khoản SmartMeal miễn phí để nhận gợi ý bữa ăn theo sức khỏe, ngân sách và nguyên liệu bạn có.',
    robots: 'index, follow, max-image-preview:large',
  },
  forgot: {
    path: '/forgot-password',
    title: 'Quên mật khẩu | SmartMeal',
    description: 'Khôi phục mật khẩu tài khoản SmartMeal của bạn.',
    robots: 'noindex, follow',
  },
};

const faq = [
  {
    question: 'SmartMeal là gì?',
    answer:
      'SmartMeal là ứng dụng web gợi ý bữa ăn và theo dõi dinh dưỡng dành cho người Việt. Ứng dụng phân tích hồ sơ sức khỏe, khẩu vị, ngân sách và nguyên liệu sẵn có để đề xuất món ăn phù hợp.',
  },
  {
    question: 'SmartMeal gợi ý bữa ăn như thế nào?',
    answer:
      'Bạn hoàn thành bản khảo sát sức khỏe, chọn nguyên liệu hoặc tải ảnh để AI nhận diện. SmartMeal tính toán dinh dưỡng và gợi ý công thức, thực đơn theo mục tiêu cân nặng và ngân sách.',
  },
  {
    question: 'SmartMeal có miễn phí không?',
    answer:
      'Có. SmartMeal có gói miễn phí với các tính năng khám phá món ăn, nhật ký dinh dưỡng và tra cứu nguyên liệu. Gói Pro mở khóa kế hoạch bữa ăn tuần và các tính năng nâng cao.',
  },
  {
    question: 'Dữ liệu sức khỏe của tôi có được bảo mật không?',
    answer:
      'SmartMeal chỉ dùng dữ liệu sức khỏe để cá nhân hóa gợi ý bữa ăn. Bạn có thể xem chính sách quyền riêng tư và yêu cầu xóa dữ liệu bất kỳ lúc nào.',
  },
];

export const LANDING_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: ['https://github.com/TuanVyst/SmartMeal'],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'support@smartmeal.vn',
      contactType: 'customer support',
      availableLanguage: ['Vietnamese'],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'vi-VN',
    description: LANDING_DESCRIPTION,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    url: SITE_URL,
    description: LANDING_DESCRIPTION,
    inLanguage: 'vi-VN',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'VND',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Gợi ý bữa ăn cá nhân hóa',
      'Nhận diện nguyên liệu bằng AI',
      'Nhật ký dinh dưỡng hằng ngày',
      'Kế hoạch bữa ăn theo tuần',
      'Tra cứu dinh dưỡng nguyên liệu',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
];

export const LANDING_HTML = `
<div class="sm-landing">
<header class="sm-header">
  <div class="sm-container sm-header-inner">
    <a class="sm-brand" href="/" aria-label="SmartMeal – Trang chủ">
      <img src="/logo.png" width="40" height="40" alt="Logo SmartMeal" />
      <span>SmartMeal</span>
    </a>
    <nav class="sm-nav" aria-label="Điều hướng chính">
      <a href="#tinh-nang">Tính năng</a>
      <a href="#cach-hoat-dong">Cách hoạt động</a>
      <a href="#faq">Câu hỏi thường gặp</a>
    </nav>
    <div class="sm-header-actions">
      <a class="sm-btn sm-btn-ghost" href="/login">Đăng nhập</a>
      <a class="sm-btn sm-btn-primary" href="/register">Dùng miễn phí</a>
    </div>
  </div>
</header>

<main>
  <section class="sm-hero">
    <div class="sm-container sm-hero-inner">
      <div class="sm-hero-copy">
        <p class="sm-eyebrow">Trợ lý bữa ăn thông minh cho người Việt</p>
        <h1>Ăn ngon, sống khỏe với gợi ý bữa ăn <span class="sm-highlight">cá nhân hóa</span></h1>
        <p class="sm-lead">
          SmartMeal phân tích hồ sơ sức khỏe, ngân sách và nguyên liệu bạn đang có để gợi ý món ăn phù hợp —
          kèm công thức, thông tin dinh dưỡng và kế hoạch bữa ăn cho cả tuần.
        </p>
        <div class="sm-cta">
          <a class="sm-btn sm-btn-primary sm-btn-lg" href="/register">Bắt đầu miễn phí</a>
          <a class="sm-btn sm-btn-outline sm-btn-lg" href="/login">Tôi đã có tài khoản</a>
        </div>
        <ul class="sm-trust">
          <li>Không cần thẻ tín dụng</li>
          <li>Gói miễn phí trọn đời</li>
          <li>Dữ liệu sức khỏe được bảo vệ</li>
        </ul>
      </div>
      <div class="sm-hero-media">
        <img
          src="/images/smartmeal-hero.webp"
          width="820"
          height="758"
          alt="Bát salad rau củ tươi ngon được SmartMeal gợi ý"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
  </section>

  <section id="tinh-nang" class="sm-section">
    <div class="sm-container">
      <h2>Tính năng nổi bật</h2>
      <p class="sm-section-lead">
        Mọi thứ bạn cần để ăn uống lành mạnh hơn, tiết kiệm hơn và ít phải suy nghĩ hơn.
      </p>
      <div class="sm-grid">
        <article class="sm-card">
          <h3>Gợi ý bữa ăn cá nhân hóa</h3>
          <p>
            Dựa trên hồ sơ sức khỏe, mục tiêu cân nặng, khẩu vị và ngân sách, SmartMeal đề xuất món ăn
            phù hợp với bạn mỗi ngày.
          </p>
        </article>
        <article class="sm-card">
          <h3>Nhận diện nguyên liệu bằng AI</h3>
          <p>
            Chụp hoặc tải ảnh nguyên liệu trong bếp, SmartMeal nhận diện và gợi ý ngay những món có thể nấu
            từ những gì bạn đang có.
          </p>
        </article>
        <article class="sm-card">
          <h3>Nhật ký dinh dưỡng hằng ngày</h3>
          <p>
            Ghi lại bữa ăn và theo dõi calo, protein, chất béo, carbohydrate cùng các vi chất quan trọng
            theo mục tiêu của bạn.
          </p>
        </article>
        <article class="sm-card">
          <h3>Kế hoạch bữa ăn theo tuần</h3>
          <p>
            Lên thực đơn cả tuần trong vài phút, cân bằng dinh dưỡng và hạn chế lãng phí nguyên liệu.
          </p>
        </article>
        <article class="sm-card">
          <h3>Tra cứu dinh dưỡng nguyên liệu</h3>
          <p>
            Tìm hiểu thành phần dinh dưỡng của thực phẩm Việt Nam để chọn nguyên liệu phù hợp với sức khỏe.
          </p>
        </article>
        <article class="sm-card">
          <h3>Phù hợp với nhiều chế độ ăn</h3>
          <p>
            SmartMeal tôn trọng dị ứng, hạn chế ăn uống và sở thích cá nhân để gợi ý an toàn hơn cho bạn.
          </p>
        </article>
      </div>
    </div>
  </section>

  <section id="cach-hoat-dong" class="sm-section sm-section-alt">
    <div class="sm-container">
      <h2>Bắt đầu trong 3 bước</h2>
      <ol class="sm-steps">
        <li>
          <strong>Tạo hồ sơ sức khỏe</strong>
          <p>Trả lời vài câu hỏi về chiều cao, cân nặng, mục tiêu và chế độ ăn để SmartMeal hiểu bạn.</p>
        </li>
        <li>
          <strong>Chọn nguyên liệu hoặc tải ảnh</strong>
          <p>Nhập nguyên liệu đang có, hoặc để AI nhận diện từ ảnh chụp trong bếp.</p>
        </li>
        <li>
          <strong>Nhận gợi ý và bắt đầu nấu</strong>
          <p>Xem công thức, dinh dưỡng và thực đơn gợi ý, sau đó lưu vào nhật ký để theo dõi tiến độ.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="sm-section">
    <div class="sm-container">
      <h2>SmartMeal dành cho ai?</h2>
      <div class="sm-grid sm-grid-3">
        <article class="sm-card">
          <h3>Người bận rộn</h3>
          <p>Không có nhiều thời gian nghĩ hôm nay ăn gì nhưng vẫn muốn bữa ăn cân bằng dinh dưỡng.</p>
        </article>
        <article class="sm-card">
          <h3>Người đang giảm cân</h3>
          <p>Cần kiểm soát calo và khẩu phần nhưng vẫn muốn món ăn ngon, dễ nấu, phù hợp ngân sách.</p>
        </article>
        <article class="sm-card">
          <h3>Gia đình có trẻ nhỏ</h3>
          <p>Muốn thực đơn đa dạng, an toàn với dị ứng và tận dụng nguyên liệu sẵn có trong bếp.</p>
        </article>
      </div>
    </div>
  </section>

  <section id="faq" class="sm-section sm-section-alt">
    <div class="sm-container">
      <h2>Câu hỏi thường gặp</h2>
      <div class="sm-faq">
        ${faq
          .map(
            (item) => `
        <details>
          <summary>${item.question}</summary>
          <p>${item.answer}</p>
        </details>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="sm-section sm-final-cta">
    <div class="sm-container">
      <h2>Sẵn sàng ăn ngon hơn mỗi ngày?</h2>
      <p>Tạo tài khoản miễn phí và nhận gợi ý bữa ăn đầu tiên chỉ trong vài phút.</p>
      <a class="sm-btn sm-btn-primary sm-btn-lg" href="/register">Tạo tài khoản miễn phí</a>
    </div>
  </section>
</main>

<footer class="sm-footer">
  <div class="sm-container sm-footer-inner">
    <div class="sm-footer-brand">
      <img src="/logo.png" width="32" height="32" alt="Logo SmartMeal" loading="lazy" />
      <span>SmartMeal</span>
    </div>
    <nav aria-label="Liên kết chân trang">
      <a href="/login">Đăng nhập</a>
      <a href="/register">Đăng ký</a>
      <a href="/privacy-policy.html">Chính sách quyền riêng tư</a>
      <a href="https://github.com/TuanVyst/SmartMeal" rel="noopener noreferrer">GitHub</a>
      <a href="mailto:support@smartmeal.vn">support@smartmeal.vn</a>
    </nav>
    <p>© 2026 SmartMeal. Gợi ý bữa ăn thông minh cho người Việt.</p>
  </div>
</footer>
</div>
`;

export const AUTH_FALLBACK_HTML = {
  login: `
<main class="seo-fallback">
  <img src="/logo.png" width="64" height="64" alt="Logo SmartMeal" />
  <h1>Đăng nhập SmartMeal</h1>
  <p>Đăng nhập để xem gợi ý bữa ăn cá nhân hóa, nhật ký dinh dưỡng và kế hoạch bữa ăn của bạn.</p>
  <p><a href="/register">Tạo tài khoản miễn phí</a> hoặc <a href="/">về trang chủ</a>.</p>
</main>`,
  register: `
<main class="seo-fallback">
  <img src="/logo.png" width="64" height="64" alt="Logo SmartMeal" />
  <h1>Đăng ký SmartMeal miễn phí</h1>
  <p>Tạo tài khoản để nhận gợi ý bữa ăn theo sức khỏe, ngân sách và nguyên liệu bạn có.</p>
  <p>Đã có tài khoản? <a href="/login">Đăng nhập</a> hoặc <a href="/">về trang chủ</a>.</p>
</main>`,
  forgot: `
<main class="seo-fallback">
  <img src="/logo.png" width="64" height="64" alt="Logo SmartMeal" />
  <h1>Quên mật khẩu SmartMeal</h1>
  <p>Nhập email đã đăng ký để nhận hướng dẫn khôi phục mật khẩu.</p>
  <p><a href="/login">Quay lại đăng nhập</a> hoặc <a href="/">về trang chủ</a>.</p>
</main>`,
};
