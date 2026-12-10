<!DOCTYPE html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dessert | حلويات مميزة</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header class="header">
      <a class="brand" href="#" aria-label="Dessert الرئيسية">
        <span class="brand-mark">D</span>
        <span>Dessert</span>
      </a>
      <nav class="nav" aria-label="التنقل الرئيسي">
        <a class="active" href="#home">الرئيسية</a>
        <a href="#menu">المنيو</a>
        <a href="#about">من نحن</a>
      </nav>
      <button class="cart-button" type="button" aria-label="السلة">
        <span>السلة</span>
        <span class="cart-count">0</span>
      </button>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero-copy">
          <p class="kicker">حلوى يومية طازجة</p>
          <h1>لحظة حلوة تستحقها</h1>
          <p>اختاري من تشكيلتنا الشهية المصنوعة بحب من أجود المكونات.</p>
          <a class="primary-button" href="#menu">تسوقي الآن</a>
        </div>
        <div class="hero-image" role="img" aria-label="تورتة بالشوكولاتة والفراولة">
          <span class="hero-badge"><strong>الطازج</strong><small>يوميًا</small></span>
        </div>
      </section>

      <section class="menu-section" id="menu">
        <div class="section-heading">
          <div>
            <p class="kicker">اختياراتنا المميزة</p>
            <h2>ألذ الحلويات</h2>
          </div>
          <div class="filters" aria-label="تصنيف الحلويات">
            <button class="filter active" type="button" data-filter="all">الكل</button>
            <button class="filter" type="button" data-filter="cake">كيك</button>
            <button class="filter" type="button" data-filter="pastry">معجنات</button>
          </div>
        </div>

        <div class="products">
          <article class="product" data-category="cake">
            <div class="product-image strawberry"><span>الأكثر طلبًا</span></div>
            <div class="product-info">
              <h3>كيك الفراولة</h3>
              <p>قطعة كيك طرية مع كريمة الفراولة</p>
              <div class="product-bottom"><strong>85 <small>جنيه</small></strong><button class="add-button" type="button" aria-label="إضافة كيك الفراولة للسلة">+</button></div>
            </div>
          </article>
          <article class="product" data-category="cake">
            <div class="product-image chocolate"></div>
            <div class="product-info">
              <h3>كيك الشوكولاتة</h3>
              <p>شوكولاتة غنية مع صوص التوفي</p>
              <div class="product-bottom"><strong>95 <small>جنيه</small></strong><button class="add-button" type="button" aria-label="إضافة كيك الشوكولاتة للسلة">+</button></div>
            </div>
          </article>
          <article class="product" data-category="pastry">
            <div class="product-image croissant"></div>
            <div class="product-info">
              <h3>كرواسون باللوز</h3>
              <p>عجينة مقرمشة محشوة بالكريمة اللذيذة</p>
              <div class="product-bottom"><strong>55 <small>جنيه</small></strong><button class="add-button" type="button" aria-label="إضافة كرواسون باللوز للسلة">+</button></div>
            </div>
          </article>
          <article class="product" data-category="pastry">
            <div class="product-image cupcake"></div>
            <div class="product-info">
              <h3>كب كيك الفانيلا</h3>
              <p>فانيلا ناعمة بكريمة الزبدة البلدي</p>
              <div class="product-bottom"><strong>45 <small>جنيه</small></strong><button class="add-button" type="button" aria-label="إضافة كب كيك الفانيلا للسلة">+</button></div>
            </div>
          </article>
          <article class="product" data-category="cake">
            <div class="product-image cheesecake"></div>
            <div class="product-info">
              <h3>تشيز كيك التوت</h3>
              <p>تشيز كيك كريمي بصلصة التوت الطازج</p>
              <div class="product-bottom"><strong>105 <small>جنيه</small></strong><button class="add-button" type="button" aria-label="إضافة تشيز كيك التوت للسلة">+</button></div>
            </div>
          </article>
          <article class="product" data-category="pastry">
            <div class="product-image donut"></div>
            <div class="product-info">
              <h3>دونات بالتوت</h3>
              <p>دونات هشة بطلاء التوت وحبيبات ملونة</p>
              <div class="product-bottom"><strong>40 <small>جنيه</small></strong><button class="add-button" type="button" aria-label="إضافة دونات بالتوت للسلة">+</button></div>
            </div>
          </article>
        </div>
      </section>

      <section class="about" id="about">
        <p class="kicker">من قلب المخبز</p>
        <h2>نصنعها طازجة لكِ كل يوم</h2>
      </section>
    </main>
    <script src="script.js"></script>
  </body>
</html>
