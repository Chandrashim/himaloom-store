(() => {
  "use strict";

  const config = window.HIMALOOM_CONFIG;
  const app = document.getElementById("app");
  const ui = {
    en: {
      home: "Home",
      shop: "Shop by category",
      allCollections: "Shop all",
      searchPlaceholder: "Search the sample catalog",
      region: "Country / region",
      currency: "Currency",
      language: "Language",
      menu: "Open menu",
      closeMenu: "Close menu",
      heroEyebrow: "A flexible storefront concept",
      heroTitle: "Good finds. Room to explore.",
      heroBody: "Discover a little inspiration across an evolving mix of everyday categories.",
      shopCollections: "Explore collections",
      aboutBrand: "Meet HIMALOOM",
      signIn: "Sign in",
      working: "Working…",
      createAccount: "Create account",
      account: "My account",
      signOut: "Sign out",
      accountIntro: "Your details, saved addresses and order history.",
      name: "Full name",
      defaultAddress: "Set as default address",
      isoCountryCode: "ISO code",
      password: "Password",
      confirmPassword: "Confirm password",
      passwordMismatch: "Passwords do not match.",
      developmentResetLink: "Development-only reset link",
      showPassword: "Show password",
      hidePassword: "Hide password",
      passwordGuidance: "Use at least 12 characters. Avoid a password you use elsewhere.",
      marketingConsent: "Email me occasional HIMALOOM updates (optional).",
      accountLegal: "By creating an account, you agree to the Terms and acknowledge the Privacy Policy.",
      forgotPassword: "Forgot password?",
      resetPassword: "Reset password",
      sendReset: "Send reset link",
      setNewPassword: "Choose a new password",
      backToSignIn: "Back to sign in",
      accountCreated: "Your account is ready.",
      signedIn: "You are signed in.",
      signedOut: "You have been signed out.",
      resetRequested: "If an account matches that email, reset instructions will be sent.",
      resetComplete: "Password updated. You can now sign in.",
      profile: "Profile",
      saveProfile: "Save profile",
      addresses: "Saved addresses",
      addAddress: "Add an address",
      saveAddress: "Save address",
      orders: "Order history",
      noOrders: "No orders are available on this account yet.",
      noAddresses: "No saved addresses yet.",
      accountUnavailable: "Your account details could not be loaded. Try again.",
      authUnavailable: "The account service is unavailable. Start the store server and try again.",
      adminConsole: "Store admin",
      childCategory: "Browse this category",
      categoriesTitle: "A world of possibilities",
      categoriesBody: "Temporary category ideas — easy to rename, remove or reorganize.",
      featuredTitle: "A few things to explore",
      featuredBody: "Sample catalog entries only. Product details, prices and availability are unconfirmed.",
      seeAll: "See all samples",
      categoryIdea: "Flexible category idea",
      temporaryIdea: "Temporary collection idea",
      storyEyebrow: "A brand with room to grow",
      storyTitle: "The next chapter is yours to shape.",
      storyBody: "This adaptable storefront keeps discovery simple while HIMALOOM’s product range takes shape. Replace the demo catalog and policy notes with confirmed details before launch.",
      storyLink: "Read about HIMALOOM",
      trustTitle: "Clarity comes first",
      trustBody: "Useful details belong up front — and unconfirmed details stay clearly marked.",
      trust1Title: "A flexible catalog",
      trust1Body: "Collections can grow, change or focus as the product direction becomes clear.",
      trust2Title: "Regional details",
      trust2Body: "Choose a destination and currency; shipping, tax and duty terms still need confirmation.",
      trust3Title: "Preview, not promises",
      trust3Body: "Sample products and prices are not live inventory or an offer to purchase.",
      newsletterTitle: "A note from HIMALOOM",
      newsletterBody: "Add your email platform and approved signup copy here when you're ready.",
      newsletterConsent: "I agree to receive occasional marketing emails. I can unsubscribe at any time.",
      email: "Email address",
      joinList: "Join the list",
      signupNote: "Preview form only. No address is saved or sent.",
      sampleBadge: "Preview only · not for sale",
      samplePrice: "Sample price · unconfirmed",
      addDemo: "Add sample to demo bag",
      viewSample: "View sample",
      browse: "Browse",
      collectionIntro: "Explore the current sample catalog. Every listing is an editable placeholder.",
      searchResults: "Search results",
      searchLabel: "Search products",
      category: "Collection",
      sort: "Sort by",
      chooseOption: "Choose a sample option",
      sortFeatured: "Featured",
      sortName: "Name A–Z",
      sortLow: "Price: low to high",
      sortHigh: "Price: high to low",
      allCategories: "All collections",
      results: "sample items",
      reset: "Clear filters",
      emptyTitle: "Nothing in this collection yet",
      emptyBody: "This is a flexible placeholder collection. Add confirmed products in Store admin, or keep it empty until the range is decided.",
      searchEmptyBody: "Try another search or clear your filters to explore the sample catalog.",
      detailsEyebrow: "Sample product · availability unconfirmed",
      priceReminder: "Illustrative price only. Confirm the product, price and stock status before publishing.",
      optionNote: "Options shown are samples only; confirm actual variants before publishing.",
      noVariants: "No product options have been confirmed yet.",
      availability: "Availability",
      unconfirmed: "Not confirmed for sale or in stock",
      description: "Product details",
      specifications: "Materials & specifications",
      care: "Care instructions",
      shippingReturns: "Shipping & returns",
      related: "You may also want to explore",
      bagTitle: "Your demo bag",
      bagEmpty: "Your bag is empty",
      bagEmptyBody: "Explore the sample catalog and add an item to preview the cart flow.",
      continueShopping: "Continue exploring",
      itemSubtotal: "Sample item subtotal",
      shipping: "Shipping",
      dutiesTaxes: "Taxes & duties",
      notConfigured: "Not configured",
      notCalculated: "Not calculated",
      subtotalOnly: "Subtotal only",
      totalNote: "Only a sample item subtotal is shown. Shipping, applicable tax, duties and final order total cannot be calculated in this preview.",
      checkoutPreview: "Continue to checkout preview",
      discount: "Discount code",
      discountPlaceholder: "Enter a code",
      apply: "Apply",
      discountNote: "Discounts are not configured in this preview.",
      sampleItem: "Sample item · not confirmed for sale",
      remove: "Remove",
      checkoutTitle: "Checkout preview",
      progressBag: "Bag",
      progressDetails: "Details",
      progressDelivery: "Delivery",
      progressPayment: "Payment",
      checkoutContact: "Contact details",
      checkoutAddress: "Delivery address",
      firstName: "First name",
      lastName: "Last name",
      phone: "Phone (optional)",
      address: "Address",
      apartment: "Apartment, suite, etc. (optional)",
      city: "City",
      postal: "Postcode / ZIP",
      destination: "Destination",
      continueReview: "Continue to delivery & payment",
      noDataSaved: "Preview only. This form does not send or save the details you enter.",
      reviewTitle: "Delivery & payment setup",
      shippingTo: "Shipping to",
      paymentSetup: "Payment methods",
      paymentMessage: "No payment methods are active yet. Configure them with your chosen provider before launch.",
      shippingPlaceholder: "Delivery estimate and charge",
      dutiesPlaceholder: "Taxes and import duties",
      finishPreview: "Finish checkout preview",
      backToBag: "Back to bag",
      noOrder: "Preview complete — no order was placed and no payment was taken.",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
      shippingPage: "Shipping",
      returnsPage: "Returns",
      privacy: "Privacy",
      terms: "Terms",
      policies: "Policies",
      contactEmail: "Customer support email",
      contactTimes: "Support hours",
      contactFormTitle: "Send a message",
      message: "Message",
      sendMessage: "Preview contact form",
      contactNotSent: "Preview only — this message was not sent. Connect a support inbox before launch.",
      signupNotSent: "Preview only — this address was not saved or subscribed.",
      aboutIntro: "A storefront with room to grow.",
      footerPreview: "Store preview · sample content requires confirmation",
      currencyNote: "Currency conversions are illustrative previews, not live exchange rates.",
      policyNotice: "Editable policy outline — replace bracketed notes with approved, market-specific information before launch.",
      back: "Back",
      noImage: "Product photo",
      deliveryRegion: "Delivery details for your selected destination",
      checkoutUnavailable: "Real checkout is not active in this preview.",
      editBeforeLaunch: "Edit before launch"
    },
    ar: {
      home: "الرئيسية",
      shop: "تسوق حسب الفئة",
      allCollections: "تسوق الكل",
      searchPlaceholder: "ابحث في قائمة المنتجات التجريبية",
      region: "الدولة / المنطقة",
      currency: "العملة",
      language: "اللغة",
      menu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      heroEyebrow: "تصور مرن لمتجر إلكتروني",
      heroTitle: "اكتشافات جميلة. ومساحة للاستكشاف.",
      heroBody: "اكتشف بعض الأفكار الملهمة ضمن فئات يومية تتطور باستمرار.",
      shopCollections: "استكشف المجموعات",
      aboutBrand: "تعرّف على HIMALOOM",
      signIn: "تسجيل الدخول",
      working: "جارٍ المعالجة…",
      createAccount: "إنشاء حساب",
      account: "حسابي",
      signOut: "تسجيل الخروج",
      accountIntro: "بياناتك وعناوينك المحفوظة وسجل الطلبات.",
      name: "الاسم الكامل",
      defaultAddress: "تعيين كعنوان افتراضي",
      isoCountryCode: "رمز ISO",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      passwordMismatch: "كلمتا المرور غير متطابقتين.",
      developmentResetLink: "رابط إعادة تعيين للاختبار فقط",
      showPassword: "إظهار كلمة المرور",
      hidePassword: "إخفاء كلمة المرور",
      passwordGuidance: "استخدم 12 حرفاً على الأقل. تجنب كلمة المرور التي تستخدمها في مكان آخر.",
      marketingConsent: "أرسلوا إليّ تحديثات HIMALOOM من حين لآخر (اختياري).",
      accountLegal: "بإنشاء حساب، فإنك توافق على الشروط وتقر بقراءة سياسة الخصوصية.",
      forgotPassword: "هل نسيت كلمة المرور؟",
      resetPassword: "إعادة تعيين كلمة المرور",
      sendReset: "إرسال رابط إعادة التعيين",
      setNewPassword: "اختر كلمة مرور جديدة",
      backToSignIn: "العودة إلى تسجيل الدخول",
      accountCreated: "تم إنشاء حسابك.",
      signedIn: "تم تسجيل الدخول.",
      signedOut: "تم تسجيل الخروج.",
      resetRequested: "إذا كان البريد مرتبطاً بحساب، فسيتم إرسال تعليمات إعادة التعيين.",
      resetComplete: "تم تحديث كلمة المرور. يمكنك تسجيل الدخول الآن.",
      profile: "الملف الشخصي",
      saveProfile: "حفظ الملف الشخصي",
      addresses: "العناوين المحفوظة",
      addAddress: "إضافة عنوان",
      saveAddress: "حفظ العنوان",
      orders: "سجل الطلبات",
      noOrders: "لا توجد طلبات متاحة لهذا الحساب بعد.",
      noAddresses: "لا توجد عناوين محفوظة بعد.",
      accountUnavailable: "تعذر تحميل بيانات حسابك. حاول مرة أخرى.",
      authUnavailable: "خدمة الحساب غير متاحة. شغّل خادم المتجر وحاول مجدداً.",
      adminConsole: "إدارة المتجر",
      childCategory: "تصفح هذه الفئة",
      categoriesTitle: "عالم من الاحتمالات",
      categoriesBody: "أفكار فئات مؤقتة — يسهل تغيير أسمائها أو حذفها أو تنظيمها.",
      featuredTitle: "بعض المنتجات للاستكشاف",
      featuredBody: "هذه أمثلة تجريبية فقط. تفاصيل المنتجات والأسعار والتوفر غير مؤكدة.",
      seeAll: "عرض كل الأمثلة",
      categoryIdea: "فئة مرنة قابلة للتخصيص",
      temporaryIdea: "فكرة مجموعة مؤقتة",
      storyEyebrow: "علامة تجارية لديها مساحة للنمو",
      storyTitle: "الفصل التالي تحدده أنت.",
      storyBody: "يحافظ هذا المتجر القابل للتكيف على سهولة الاستكشاف بينما تتضح مجموعة منتجات HIMALOOM. استبدل المنتجات التجريبية وملاحظات السياسات بتفاصيل مؤكدة قبل الإطلاق.",
      storyLink: "اقرأ عن HIMALOOM",
      trustTitle: "الوضوح أولاً",
      trustBody: "من المهم إظهار التفاصيل المفيدة بوضوح، مع تمييز المعلومات غير المؤكدة.",
      trust1Title: "كتالوج مرن",
      trust1Body: "يمكن تطوير المجموعات أو تغييرها أو تخصيصها بعد تحديد توجه المنتجات.",
      trust2Title: "تفاصيل حسب المنطقة",
      trust2Body: "اختر وجهة وعملة؛ لا تزال شروط الشحن والضرائب والرسوم بحاجة إلى تأكيد.",
      trust3Title: "معاينة وليست وعوداً",
      trust3Body: "المنتجات والأسعار التجريبية ليست مخزوناً فعلياً أو عرضاً للشراء.",
      newsletterTitle: "رسالة من HIMALOOM",
      newsletterBody: "أضف منصة البريد الإلكتروني ونص الاشتراك المعتمد عندما تكون جاهزاً.",
      newsletterConsent: "أوافق على تلقي رسائل تسويقية من حين لآخر. يمكنني إلغاء الاشتراك في أي وقت.",
      email: "البريد الإلكتروني",
      joinList: "الاشتراك في القائمة",
      signupNote: "نموذج معاينة فقط. لن يتم حفظ البريد أو إرساله.",
      sampleBadge: "للمعاينة فقط · غير متاح للبيع",
      samplePrice: "سعر تجريبي · غير مؤكد",
      addDemo: "أضف عينة إلى حقيبة المعاينة",
      viewSample: "عرض العينة",
      browse: "تصفح",
      collectionIntro: "استكشف قائمة المنتجات التجريبية. كل منتج عنصر مؤقت قابل للتعديل.",
      searchResults: "نتائج البحث",
      searchLabel: "ابحث عن المنتجات",
      category: "المجموعة",
      sort: "ترتيب حسب",
      chooseOption: "اختر خياراً تجريبياً",
      sortFeatured: "مميز",
      sortName: "الاسم أ–ي",
      sortLow: "السعر: من الأقل للأعلى",
      sortHigh: "السعر: من الأعلى للأقل",
      allCategories: "كل المجموعات",
      results: "منتجات تجريبية",
      reset: "مسح عوامل التصفية",
      emptyTitle: "لا توجد منتجات في هذه المجموعة بعد",
      emptyBody: "هذه مجموعة مؤقتة قابلة للتخصيص. أضف المنتجات المؤكدة من إدارة المتجر أو اتركها فارغة حتى تتضح التشكيلة.",
      searchEmptyBody: "جرّب بحثاً آخر أو امسح عوامل التصفية لاستكشاف المنتجات التجريبية.",
      detailsEyebrow: "منتج تجريبي · التوفر غير مؤكد",
      priceReminder: "السعر للمعاينة فقط. أكد المنتج والسعر وحالة المخزون قبل النشر.",
      optionNote: "الخيارات المعروضة أمثلة فقط؛ أكد الخيارات الفعلية قبل النشر.",
      noVariants: "لم يتم تأكيد خيارات المنتج بعد.",
      availability: "التوفر",
      unconfirmed: "غير مؤكد للبيع أو التوفر في المخزون",
      description: "تفاصيل المنتج",
      specifications: "المواد والمواصفات",
      care: "تعليمات العناية",
      shippingReturns: "الشحن والإرجاع",
      related: "منتجات أخرى للاستكشاف",
      bagTitle: "حقيبة المعاينة",
      bagEmpty: "حقيبتك فارغة",
      bagEmptyBody: "استكشف المنتجات التجريبية وأضف منتجاً لمعاينة خطوات السلة.",
      continueShopping: "متابعة الاستكشاف",
      itemSubtotal: "المجموع الفرعي للعينات",
      shipping: "الشحن",
      dutiesTaxes: "الضرائب والرسوم",
      notConfigured: "غير مُعد",
      notCalculated: "غير محسوب",
      subtotalOnly: "المجموع الفرعي فقط",
      totalNote: "المعروض هو المجموع الفرعي للعينات فقط. لا يمكن احتساب الشحن والضرائب والرسوم والإجمالي النهائي في هذه المعاينة.",
      checkoutPreview: "متابعة إلى معاينة الدفع",
      discount: "رمز الخصم",
      discountPlaceholder: "أدخل الرمز",
      apply: "تطبيق",
      discountNote: "الخصومات غير مُعدة في هذه المعاينة.",
      sampleItem: "عينة تجريبية · غير مؤكدة للبيع",
      remove: "إزالة",
      checkoutTitle: "معاينة إتمام الشراء",
      progressBag: "الحقيبة",
      progressDetails: "التفاصيل",
      progressDelivery: "التوصيل",
      progressPayment: "الدفع",
      checkoutContact: "بيانات التواصل",
      checkoutAddress: "عنوان التوصيل",
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      phone: "الهاتف (اختياري)",
      address: "العنوان",
      apartment: "الشقة أو الجناح وما إلى ذلك (اختياري)",
      city: "المدينة",
      postal: "الرمز البريدي",
      destination: "الوجهة",
      continueReview: "متابعة إلى التوصيل والدفع",
      noDataSaved: "للمعاينة فقط. لا يرسل هذا النموذج البيانات التي تدخلها ولا يحفظها.",
      reviewTitle: "إعداد التوصيل والدفع",
      shippingTo: "الشحن إلى",
      paymentSetup: "طرق الدفع",
      paymentMessage: "لم يتم تفعيل أي طريقة دفع بعد. أعد إعدادها مع مزود الدفع المختار قبل الإطلاق.",
      shippingPlaceholder: "مدة التوصيل والرسوم",
      dutiesPlaceholder: "الضرائب ورسوم الاستيراد",
      finishPreview: "إنهاء معاينة الدفع",
      backToBag: "العودة إلى الحقيبة",
      noOrder: "اكتملت المعاينة — لم يتم تقديم طلب أو تحصيل أي مبلغ.",
      about: "عن HIMALOOM",
      faq: "الأسئلة الشائعة",
      contact: "تواصل معنا",
      shippingPage: "الشحن",
      returnsPage: "الإرجاع",
      privacy: "الخصوصية",
      terms: "الشروط",
      policies: "السياسات",
      contactEmail: "البريد الإلكتروني لخدمة العملاء",
      contactTimes: "ساعات الدعم",
      contactFormTitle: "أرسل رسالة",
      message: "الرسالة",
      sendMessage: "نموذج تواصل تجريبي",
      contactNotSent: "للمعاينة فقط — لم يتم إرسال الرسالة. أضف صندوق دعم قبل الإطلاق.",
      signupNotSent: "للمعاينة فقط — لم يتم حفظ البريد أو الاشتراك.",
      aboutIntro: "متجر لديه مساحة للنمو.",
      footerPreview: "معاينة المتجر · يتطلب المحتوى التجريبي التأكيد",
      currencyNote: "تحويلات العملات للمعاينة فقط وليست أسعار صرف مباشرة.",
      policyNotice: "مخطط سياسة قابل للتعديل — استبدل الملاحظات بين الأقواس بمعلومات معتمدة لكل سوق قبل الإطلاق.",
      back: "رجوع",
      noImage: "صورة المنتج",
      deliveryRegion: "تفاصيل التوصيل للوجهة المحددة",
      checkoutUnavailable: "الدفع الفعلي غير متاح في هذه المعاينة.",
      editBeforeLaunch: "عدّل قبل الإطلاق"
    }
  };

  const iconPaths = {
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path>',
    bag: '<path d="M5 8h14l1 13H4L5 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"></path>',
    close: '<path d="m6 6 12 12M18 6 6 18"></path>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"></path>',
    home: '<path d="m4 10 8-6 8 6"></path><path d="M6 9v11h12V9M10 20v-6h4v6"></path>',
    fashion: '<path d="M7 8h10l1 12H6L7 8Z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path>',
    beauty: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"></path><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"></path>',
    travel: '<rect x="7" y="3" width="10" height="18" rx="2"></rect><path d="M10 6h4M11 18h2"></path>',
    gift: '<path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15"></path><path d="M12 6H8.5a2.5 2.5 0 1 1 2.5-2.5V6Zm0 0h3.5a2.5 2.5 0 1 0-2.5-2.5V6Z"></path>',
    spark: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"></path><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"></path>',
    star: '<path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9L12 3Z"></path>'
  };

  const state = {
    language: readPref("language", "en"),
    region: readPref("region", "US"),
    currency: readPref("currency", "USD"),
    cart: readCart(),
    mobileMenuOpen: false,
    mobileSearchOpen: false,
    collectionFilters: { query: "", category: "", sort: "featured" },
    galleryIndex: 0,
    checkoutStep: 1,
    customer: null,
    accountData: null,
    accountLoading: false,
    notice: ""
  };
  let cartSync = Promise.resolve();

  if (!ui[state.language]) state.language = "en";
  if (!config.regions.some((region) => region.code === state.region)) state.region = "US";
  if (!config.currencyRates.options.includes(state.currency)) state.currency = "USD";

  function readPref(key, fallback) {
    try {
      return localStorage.getItem(`himaloom-${key}`) || fallback;
    } catch {
      return fallback;
    }
  }

  function savePref(key, value) {
    try {
      localStorage.setItem(`himaloom-${key}`, value);
    } catch {
      // Private browsing or a file:// origin may not allow local storage.
    }
  }

  function readCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem("himaloom-cart") || "[]");
      return Array.isArray(parsed) ? parsed.filter((item) => item && item.id && item.qty > 0) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("himaloom-cart", JSON.stringify(state.cart));
      if (state.customer) {
        localStorage.setItem("himaloom-cart-owner", String(state.customer.id));
      }
    } catch {
      // The cart will still work for the current page session.
    }
    const payload = JSON.stringify({ items: state.cart });
    cartSync = cartSync.catch(() => {}).then(() => fetch("/api/cart", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: payload
    })).catch(() => {
      // A local file preview has no same-origin cart API.
    });
  }

  function t(key) {
    return (ui[state.language] && ui[state.language][key]) || ui.en[key] || key;
  }

  function loc(value) {
    if (value && typeof value === "object") {
      return value[state.language] || value.en || "";
    }
    return value || "";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function routeInfo() {
    const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
    const productMatch = pathname.match(/^\/products\/([^/]+)$/);
    if (productMatch && !window.location.hash) {
      const path = `/product/${decodeURIComponent(productMatch[1])}`;
      return { path, parts: path.split("/").filter(Boolean), params: new URLSearchParams() };
    }
    const hash = window.location.hash || "#/";
    const raw = hash.slice(1);
    const [pathRaw, queryRaw = ""] = raw.split("?");
    const params = new URLSearchParams(queryRaw);
    const path = pathRaw.replace(/\/+$/, "") || "/";
    const parts = path.split("/").filter(Boolean);
    return { path, parts, params };
  }

  function go(path) {
    const productMatch = path.match(/^\/product\/(.+)$/);
    if (productMatch) {
      const productPath = `/products/${encodeURIComponent(decodeURIComponent(productMatch[1]))}`;
      window.history.pushState({}, "", productPath);
      state.mobileMenuOpen = false;
      state.mobileSearchOpen = false;
      state.checkoutStep = 1;
      window.scrollTo(0, 0);
      render();
      return;
    }
    const hash = `#${path.startsWith("/") ? path : `/${path}`}`;
    if (window.location.hash === hash) {
      render();
    } else {
      window.location.hash = hash;
    }
  }

  function currentRegion() {
    return config.regions.find((region) => region.code === state.region) || config.regions[1];
  }

  function formatMoney(priceUSD) {
    const multiplier = config.currencyRates.rates[state.currency] || 1;
    const value = Number(priceUSD) * multiplier;
    const region = currentRegion();
    const locale = state.language === "ar" ? "ar-AE" : (region.locale || "en");
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: state.currency,
        maximumFractionDigits: 2
      }).format(value);
    } catch {
      return `${state.currency} ${value.toFixed(2)}`;
    }
  }

  function setDocumentLanguage() {
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
  }

  function icon(name, extraClass = "") {
    const path = iconPaths[name] || iconPaths.spark;
    return `<svg class="icon-svg ${extraClass}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`;
  }

  function selectorControl(type, suffix = "desktop") {
    if (type === "region") {
      const labelId = `label-region-${suffix}`;
      return `<div class="locale-select">
        <label id="${labelId}" for="region-${suffix}">${esc(t("region"))}</label>
        <select id="region-${suffix}" data-control="region" aria-labelledby="${labelId}">
          ${config.regions.map((region) => `<option value="${esc(region.code)}" ${region.code === state.region ? "selected" : ""}>${esc(loc(region.name))}</option>`).join("")}
        </select>
      </div>`;
    }
    if (type === "currency") {
      const labelId = `label-currency-${suffix}`;
      return `<div class="locale-select">
        <label id="${labelId}" for="currency-${suffix}">${esc(t("currency"))}</label>
        <select id="currency-${suffix}" data-control="currency" aria-labelledby="${labelId}">
          ${config.currencyRates.options.map((currency) => `<option value="${esc(currency)}" ${currency === state.currency ? "selected" : ""}>${esc(currency)}</option>`).join("")}
        </select>
      </div>`;
    }
    const labelId = `label-language-${suffix}`;
    return `<div class="locale-select">
      <label id="${labelId}" for="language-${suffix}">${esc(t("language"))}</label>
      <select id="language-${suffix}" data-control="language" aria-labelledby="${labelId}">
        <option value="en" ${state.language === "en" ? "selected" : ""}>English</option>
        <option value="ar" ${state.language === "ar" ? "selected" : ""}>العربية</option>
      </select>
    </div>`;
  }

  function categoryHref(categoryId) {
    return `#/collection/${encodeURIComponent(categoryId)}`;
  }

  function productHref(product) {
    return `/products/${encodeURIComponent(product.slug)}`;
  }

  function renderHeader(route) {
    const currentCollection = route.parts[0] === "collection" ? route.parts[1] : "";
    const currentRegionName = loc(currentRegion().name);
    const menuClass = state.mobileMenuOpen ? " is-open" : "";
    const searchClass = state.mobileSearchOpen ? " is-open" : "";
    const shopCategories = config.categories.filter((category) => !category.editorial);
    const megaMenu = shopCategories.map((category) => {
      const children = (category.subcategories || []).map((child) => {
        const childId = typeof child === "string" ? child.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : child.id;
        const childName = typeof child === "string" ? child : loc(child.name);
        return `<li><a href="${categoryHref(category.id)}?subcategory=${encodeURIComponent(child.id || `${category.id}-${childId}`)}">${esc(childName)}</a></li>`;
      }).join("");
      return `<section class="mega-category">
        <h3><a href="${categoryHref(category.id)}">${esc(loc(category.name))}</a></h3>
        ${children ? `<ul>${children}</ul>` : ""}
      </section>`;
    }).join("");
    const navItems = [
      `<a href="#/" ${route.path === "/" ? 'aria-current="page"' : ""}>${esc(t("home"))}</a>`,
      `<details class="nav-mega">
        <summary>${esc(t("shop"))}</summary>
        <div class="mega-menu">
          <div class="mega-menu-intro"><p class="eyebrow">${esc(t("browse"))}</p><h2>${esc(t("categoriesTitle"))}</h2><a class="text-link" href="#/collection/all">${esc(t("allCollections"))} ${icon("arrow")}</a></div>
          <div class="mega-menu-categories">${megaMenu}</div>
        </div>
      </details>`,
      ...(config.collections && config.collections.length
        ? config.collections.slice(0, 2).map((collection) => `<a href="${categoryHref(collection.id)}" ${currentCollection === collection.id ? 'aria-current="page"' : ""}>${esc(loc(collection.name))}</a>`)
        : config.categories.filter((category) => category.editorial).map((category) => `<a href="${categoryHref(category.id)}" ${currentCollection === category.id ? 'aria-current="page"' : ""}>${esc(loc(category.name))}</a>`)),
      `<a href="#/pages/about">${esc(t("about"))}</a>`,
      state.customer
        ? `<a href="#/account">${esc(t("account"))}</a><button class="nav-signout" type="button" data-action="sign-out">${esc(t("signOut"))}</button>`
        : `<a href="#/account/sign-in">${esc(t("signIn"))}</a><a class="nav-create-account" href="#/account/register">${esc(t("createAccount"))}</a>`
    ].join("");
    return `<div class="preview-strip">${esc(loc(config.previewNotice))}</div>
      <header class="site-header">
        <div class="header-main">
          <a class="brand-mark" href="#/" aria-label="${esc(config.brand.name)} home">
            <img src="${esc(config.brand.logo)}" alt="${esc(config.brand.name)} logo">
          </a>
          <form class="search-form" data-form="search" role="search">
            <label class="sr-only" for="header-search">${esc(t("searchLabel"))}</label>
            <input id="header-search" name="q" type="search" list="header-suggestions" placeholder="${esc(t("searchPlaceholder"))}" autocomplete="off">
            <datalist id="header-suggestions">${config.products.slice(0, 30).map((product) => `<option value="${esc(loc(product.name))}">`).join("")}</datalist>
            <button type="submit" aria-label="${esc(t("searchLabel"))}">${icon("search")}</button>
          </form>
          <div class="header-actions">
            ${selectorControl("region", "desktop")}
            ${selectorControl("currency", "desktop")}
            ${selectorControl("language", "desktop")}
            <a class="bag-link" href="#/cart">
              ${icon("bag")}<span class="bag-text">${esc(t("bagTitle"))}</span><span class="bag-count">${cartCount()}</span>
            </a>
            <button class="icon-button mobile-search-toggle" type="button" data-action="mobile-search" aria-label="${esc(t("searchLabel"))}" aria-expanded="${state.mobileSearchOpen}">
              ${icon("search")}
            </button>
            <button class="icon-button mobile-menu-toggle" type="button" data-action="mobile-menu" aria-label="${esc(state.mobileMenuOpen ? t("closeMenu") : t("menu"))}" aria-expanded="${state.mobileMenuOpen}" aria-controls="category-navigation">
              ${icon(state.mobileMenuOpen ? "close" : "menu")}
            </button>
          </div>
        </div>
        <form class="search-form mobile-search-form${searchClass}" data-form="search" role="search">
          <label class="sr-only" for="mobile-search">${esc(t("searchLabel"))}</label>
          <input id="mobile-search" name="q" type="search" list="mobile-suggestions" placeholder="${esc(t("searchPlaceholder"))}" autocomplete="off">
          <datalist id="mobile-suggestions">${config.products.slice(0, 30).map((product) => `<option value="${esc(loc(product.name))}">`).join("")}</datalist>
          <button type="submit" aria-label="${esc(t("searchLabel"))}">${icon("search")}</button>
        </form>
        <nav id="category-navigation" class="category-nav${menuClass}" aria-label="${esc(t("allCategories"))}">
          ${navItems}
          <div class="mobile-locale mobile-only">
            ${selectorControl("region", "mobile")}
            ${selectorControl("currency", "mobile")}
            ${selectorControl("language", "mobile")}
          </div>
        </nav>
        <span class="sr-only">${esc(currentRegionName)} · ${esc(state.currency)}</span>
      </header>`;
  }

  function footerLink(path, label) {
    return `<a href="#/pages/${path}">${esc(label)}</a>`;
  }

  function renderFooter() {
    const featuredCategories = config.categories.filter((category) => !category.editorial).slice(0, 5);
    return `<footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-main">
          <div class="footer-brand">
            <a class="brand-mark" href="#/" aria-label="${esc(config.brand.name)} home">
              <img src="${esc(config.brand.logo)}" alt="${esc(config.brand.name)} logo">
            </a>
            <p>${esc(loc(config.brand.description))}</p>
          </div>
          <div class="footer-column">
            <h2>${esc(t("browse"))}</h2>
            <div class="footer-links">
              ${featuredCategories.map((category) => `<a href="${categoryHref(category.id)}">${esc(loc(category.name))}</a>`).join("")}
              <a href="#/collection/all">${esc(t("allCollections"))}</a>
            </div>
          </div>
          <div class="footer-column">
            <h2>${esc(t("aboutBrand"))}</h2>
            <div class="footer-links">
              ${footerLink("about", t("about"))}
              ${footerLink("faq", t("faq"))}
              ${footerLink("contact", t("contact"))}
            </div>
          </div>
          <div class="footer-column">
            <h2>${esc(t("account"))}</h2>
            <div class="footer-links">
              <a href="#/account/sign-in">${esc(t("signIn"))}</a>
              <a href="#/account/register">${esc(t("createAccount"))}</a>
              <a href="#/account">${esc(t("account"))}</a>
              <a href="admin.html">${esc(t("adminConsole"))}</a>
            </div>
          </div>
          <div class="footer-column">
            <h2>${esc(t("policies"))}</h2>
            <div class="footer-links">
              ${footerLink("shipping", t("shippingPage"))}
              ${footerLink("returns", t("returnsPage"))}
              ${footerLink("privacy", t("privacy"))}
              ${footerLink("terms", t("terms"))}
            </div>
          </div>
          <div class="footer-column">
            <h2>${esc(t("region"))} & ${esc(t("currency"))}</h2>
            <div class="footer-locale">
              ${selectorControl("region", "footer")}
              ${selectorControl("currency", "footer")}
              ${selectorControl("language", "footer")}
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} ${esc(config.brand.name)}</p>
          <p class="footer-preview">${esc(t("footerPreview"))}</p>
          <p>${esc(t("currencyNote"))}</p>
        </div>
      </div>
    </footer>`;
  }

  function renderShell(route, content) {
    app.innerHTML = `${renderHeader(route)}<main id="main" class="main-content" tabindex="-1">${content}</main>${renderFooter()}`;
    setDocumentLanguage();
  }

  function categoryFor(id) {
    return config.categories.find((category) => category.id === id);
  }

  function collectionFor(id) {
    return (config.collections || []).find((collection) => collection.id === id);
  }

  function childCategories(category) {
    return (category && category.subcategories ? category.subcategories : []).map((child) => {
      if (typeof child === "string") {
        const slug = child.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        return { id: `${category.id}-${slug}`, name: { en: child } };
      }
      return child;
    });
  }

  function categoryIcon(name) {
    return `<span class="category-icon">${icon(name)}</span>`;
  }

  function productCard(product) {
    const category = categoryFor(product.category);
    const hasOptions = Boolean(product.variants?.options?.length);
    return `<article class="product-card">
      <a class="product-card-image" href="${productHref(product)}">
        <img src="${esc(product.image)}" alt="${esc(loc(product.alt) || t("noImage"))}" loading="lazy">
        <span class="sample-label">${esc(t("sampleBadge"))}</span>
      </a>
      <div class="product-card-body">
        <p class="product-category">${esc(category ? loc(category.name) : "")}</p>
        <h3 class="product-card-title"><a href="${productHref(product)}">${esc(loc(product.name))}</a></h3>
        <p class="product-price">${esc(formatMoney(product.priceUSD))}<span class="price-note">${esc(t("samplePrice"))}</span></p>
        <div class="product-card-actions">
          ${hasOptions
            ? `<a class="button button-small" href="${productHref(product)}">${esc(t("chooseOption"))}</a>`
            : `<button class="button button-small" type="button" data-action="add-cart" data-id="${esc(product.id)}">${esc(t("addDemo"))}</button>
               <a class="text-link" href="${productHref(product)}">${esc(t("viewSample"))} ${icon("arrow")}</a>`}
        </div>
      </div>
    </article>`;
  }

  function renderProductGrid(products) {
    if (!products.length) return "";
    return `<div class="product-grid">${products.map(productCard).join("")}</div>`;
  }

  function renderHome() {
    const categories = config.categories.filter((category) => !category.editorial).slice(0, 6).map((category) => `<a class="category-card" href="${categoryHref(category.id)}">
      ${categoryIcon(category.icon)}
      <span class="category-copy">
        <strong>${esc(loc(category.name))}</strong>
        <span>${esc(category.editorial ? t("temporaryIdea") : t("categoryIdea"))}</span>
      </span>
    </a>`).join("");
    const featured = config.products.slice(0, 4);
    const collections = (config.collections || []).slice(0, 3).map((collection) => `<a class="editorial-collection-card" href="${categoryHref(collection.id)}">
      <span class="eyebrow">${esc(t("categoryIdea"))}</span>
      <strong>${esc(loc(collection.name))}</strong>
      <span>${esc(loc(collection.description) || t("categoriesBody"))}</span>
      <span class="text-link">${esc(t("browse"))} ${icon("arrow")}</span>
    </a>`).join("");
    return `<div class="page-width home-page">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow">${esc(t("heroEyebrow"))}</p>
          <h1 id="hero-title">${esc(t("heroTitle"))}</h1>
          <p>${esc(t("heroBody"))}</p>
          <div class="hero-actions">
            <a class="button" href="#/collection/all">${esc(t("shopCollections"))} ${icon("arrow")}</a>
            <a class="button button-secondary" href="#/pages/about">${esc(t("aboutBrand"))}</a>
          </div>
        </div>
        <div class="hero-image">
          <img src="${esc(config.brand.campaignImage)}" alt="${esc(loc(config.brand.campaignAlt))}" fetchpriority="high">
          <span class="hero-stamp">HIMALOOM · ${esc(t("heroEyebrow"))}</span>
        </div>
      </section>

      <section class="section" aria-labelledby="categories-heading">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${esc(t("browse"))}</p>
            <h2 id="categories-heading">${esc(t("categoriesTitle"))}</h2>
            <p>${esc(t("categoriesBody"))}</p>
          </div>
          <a class="text-link" href="#/collection/all">${esc(t("allCollections"))} ${icon("arrow")}</a>
        </div>
        <div class="category-grid">${categories}</div>
      </section>

      ${collections ? `<section class="section featured-collections" aria-labelledby="collections-heading">
        <div class="section-heading"><div><p class="eyebrow">${esc(t("browse"))}</p><h2 id="collections-heading">${esc(t("temporaryIdea"))}</h2><p>${esc(t("categoriesBody"))}</p></div></div>
        <div class="editorial-collection-grid">${collections}</div>
      </section>` : ""}

      <section class="section" aria-labelledby="featured-heading">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${esc(t("sampleBadge"))}</p>
            <h2 id="featured-heading">${esc(t("featuredTitle"))}</h2>
            <p>${esc(t("featuredBody"))}</p>
          </div>
          <a class="text-link" href="#/collection/all">${esc(t("seeAll"))} ${icon("arrow")}</a>
        </div>
        ${renderProductGrid(featured)}
      </section>

      <section class="section story-panel" aria-labelledby="story-heading">
        <div class="story-copy">
          <p class="eyebrow">${esc(t("storyEyebrow"))}</p>
          <h2 id="story-heading">${esc(t("storyTitle"))}</h2>
          <p>${esc(t("storyBody"))}</p>
          <a class="button button-secondary" href="#/pages/about">${esc(t("storyLink"))} ${icon("arrow")}</a>
        </div>
        <div class="story-art">
          <img src="${esc(config.brand.campaignImage)}" alt="${esc(loc(config.brand.campaignAlt))}" loading="lazy">
        </div>
      </section>

      <section class="section" aria-labelledby="trust-heading">
        <div class="section-heading">
          <div>
            <h2 id="trust-heading">${esc(t("trustTitle"))}</h2>
            <p>${esc(t("trustBody"))}</p>
          </div>
        </div>
        <div class="trust-grid">
          <article class="trust-card"><span class="trust-icon" aria-hidden="true">↗</span><h3>${esc(t("trust1Title"))}</h3><p>${esc(t("trust1Body"))}</p></article>
          <article class="trust-card"><span class="trust-icon" aria-hidden="true">◎</span><h3>${esc(t("trust2Title"))}</h3><p>${esc(t("trust2Body"))}</p></article>
          <article class="trust-card"><span class="trust-icon" aria-hidden="true">✓</span><h3>${esc(t("trust3Title"))}</h3><p>${esc(t("trust3Body"))}</p></article>
        </div>
      </section>

      <section class="section newsletter" aria-labelledby="newsletter-heading">
        <div>
          <p class="eyebrow">${esc(t("aboutBrand"))}</p>
          <h2 id="newsletter-heading">${esc(t("newsletterTitle"))}</h2>
          <p>${esc(t("newsletterBody"))}</p>
        </div>
        <form class="newsletter-form" data-form="newsletter">
          <label class="sr-only" for="newsletter-email">${esc(t("email"))}</label>
          <input id="newsletter-email" type="email" name="email" placeholder="${esc(t("email"))}" required autocomplete="email">
          <label class="consent-check"><input type="checkbox" name="consent" required><span>${esc(t("newsletterConsent"))}</span></label>
          <button class="button" type="submit">${esc(t("joinList"))}</button>
        </form>
        <p class="form-note">${esc(t("signupNote"))}</p>
      </section>
    </div>`;
  }

  function renderCollection(route) {
    const isSearch = route.parts[0] === "search";
    const categoryId = isSearch ? "" : (route.parts[1] && route.parts[1] !== "all" ? decodeURIComponent(route.parts[1]) : "");
    const category = categoryFor(categoryId);
    const collection = collectionFor(categoryId);
    const query = route.params.get("q") || "";
    const subcategoryId = route.params.get("subcategory") || "";
    state.collectionFilters = {
      query,
      category: categoryId,
      subcategory: subcategoryId,
      sort: "featured"
    };
    const title = isSearch ? t("searchResults") : (collection ? loc(collection.name) : (category ? loc(category.name) : t("allCollections")));
    const lead = isSearch ? `${t("searchResults")}: “${query}”` : t("collectionIntro");
    const categoryOptions = config.categories.map((item) => `<option value="${esc(item.id)}" ${item.id === categoryId ? "selected" : ""}>${esc(loc(item.name))}</option>`).join("");
    const subcategoryOptions = config.categories.filter((item) => !item.editorial).flatMap((item) => childCategories(item)).map((item) =>
      `<option value="${esc(item.id)}" ${item.id === subcategoryId ? "selected" : ""}>${esc(loc(item.name))}</option>`
    ).join("");
    return `<div class="page-width">
      <div class="page-intro collection-heading">
        <div>
          <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(title)}</span></nav>
          <h1>${esc(title)}</h1>
          <p>${esc(lead)}</p>
        </div>
        <span class="result-count" id="collection-count"></span>
      </div>
      <div class="preview-callout"><span aria-hidden="true">ⓘ</span><span><strong>${esc(t("sampleBadge"))}.</strong> ${esc(t("featuredBody"))}</span></div>
      <form class="filter-panel" id="collection-filter-form" data-form="collection-filters">
        <div class="field search-field">
          <label for="collection-search">${esc(t("searchLabel"))}</label>
          <input id="collection-search" type="search" data-filter="query" value="${esc(query)}" placeholder="${esc(t("searchPlaceholder"))}">
        </div>
        <div class="field">
          <label for="collection-select">${esc(t("category"))}</label>
          <select id="collection-select" data-filter="category">
            <option value="">${esc(t("allCategories"))}</option>${categoryOptions}
          </select>
        </div>
        <div class="field">
          <label for="subcategory-select">${esc("Subcategory")}</label>
          <select id="subcategory-select" data-filter="subcategory">
            <option value="">${esc(t("allCategories"))}</option>${subcategoryOptions}
          </select>
        </div>
        <div class="field">
          <label for="sort-select">${esc(t("sort"))}</label>
          <select id="sort-select" data-filter="sort">
            <option value="featured">${esc(t("sortFeatured"))}</option>
            <option value="name">${esc(t("sortName"))}</option>
            <option value="low">${esc(t("sortLow"))}</option>
            <option value="high">${esc(t("sortHigh"))}</option>
          </select>
        </div>
        <button class="button button-secondary button-small" type="button" data-action="reset-filters">${esc(t("reset"))}</button>
        <span class="result-count" id="collection-count-mobile"></span>
      </form>
      <div id="collection-results" aria-live="polite"></div>
    </div>`;
  }

  function matchingProducts() {
    const filters = state.collectionFilters;
    const query = filters.query.trim().toLocaleLowerCase();
    const collection = collectionFor(filters.category);
    let products = config.products.filter((product) => {
      const categoryMatch = !filters.category || (collection
        ? (collection.products || []).includes(product.id)
        : product.category === filters.category);
      const subcategoryMatch = !filters.subcategory || product.subcategory === filters.subcategory;
      const words = `${loc(product.name)} ${loc(product.description)} ${loc(categoryFor(product.category)?.name)}`.toLocaleLowerCase();
      return categoryMatch && subcategoryMatch && (!query || words.includes(query));
    });
    if (filters.sort === "name") {
      products = [...products].sort((a, b) => loc(a.name).localeCompare(loc(b.name), state.language));
    } else if (filters.sort === "low") {
      products = [...products].sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (filters.sort === "high") {
      products = [...products].sort((a, b) => b.priceUSD - a.priceUSD);
    }
    return products;
  }

  function refreshCollectionResults() {
    const container = document.getElementById("collection-results");
    if (!container) return;
    const products = matchingProducts();
    const counts = [document.getElementById("collection-count"), document.getElementById("collection-count-mobile")];
    counts.forEach((node) => {
      if (node) node.textContent = `${products.length} ${t("results")}`;
    });
    if (products.length) {
      container.innerHTML = renderProductGrid(products);
      return;
    }
    const emptyBody = state.collectionFilters.query ? t("searchEmptyBody") : t("emptyBody");
    container.innerHTML = `<div class="empty-state">
      <span class="empty-state-icon" aria-hidden="true">⌕</span>
      <div><h2>${esc(t("emptyTitle"))}</h2><p>${esc(emptyBody)}</p>
        <button class="button button-secondary button-small" type="button" data-action="reset-filters">${esc(t("reset"))}</button>
      </div>
    </div>`;
  }

  function findProduct(slug) {
    return config.products.find((product) => product.slug === slug || product.id === slug);
  }

  function renderProductPage(product) {
    if (!product) return renderNotFound();
    state.galleryIndex = 0;
    const category = categoryFor(product.category);
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    const options = product.variants && product.variants.options ? product.variants.options : [];
    const relatedProducts = config.products.filter((item) => item.category === product.category && item.id !== product.id);
    const region = currentRegion();
    return `<div class="page-width">
      <nav class="breadcrumbs" aria-label="${esc(t("browse"))}">
        <a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span>
        <a href="${categoryHref(product.category)}">${esc(category ? loc(category.name) : t("allCollections"))}</a><span aria-hidden="true">/</span>
        <span>${esc(loc(product.name))}</span>
      </nav>
      <div class="product-detail">
        <div class="product-gallery">
          <div class="gallery-main">
            <img id="gallery-main-image" src="${esc(gallery[0])}" alt="${esc(loc(product.alt) || t("noImage"))}">
            <span class="sample-label">${esc(t("sampleBadge"))}</span>
          </div>
          ${gallery.length > 1 ? `<div class="gallery-thumbs" aria-label="${esc(t("description"))}">
            ${gallery.map((image, index) => `<button class="gallery-thumb" type="button" data-action="gallery" data-index="${index}" aria-label="${esc(`${t("viewSample")} ${index + 1}`)}" aria-pressed="${index === 0}">
              <img src="${esc(image)}" alt="" loading="lazy">
            </button>`).join("")}
          </div>` : ""}
        </div>
        <section class="detail-copy" aria-labelledby="product-title">
          <p class="product-category">${esc(category ? loc(category.name) : "")}</p>
          <p class="eyebrow">${esc(t("detailsEyebrow"))}</p>
          <h1 id="product-title">${esc(loc(product.name))}</h1>
          <p class="detail-price">${esc(formatMoney(product.priceUSD))}</p>
          <p class="detail-price-note">${esc(t("samplePrice"))}</p>
          <p class="detail-description">${esc(loc(product.description))}</p>
          ${options.length ? `<div class="field option-field">
            <label for="product-option">${esc(loc(product.variants.label))}</label>
            <select id="product-option" data-control="variant">
              <option value="">${esc(t("chooseOption"))}</option>
              ${options.map((option) => `<option value="${esc(option)}">${esc(option)}</option>`).join("")}
            </select>
            <span class="price-note">${esc(t("optionNote"))}</span>
          </div>` : `<p class="sample-reminder">${esc(t("noVariants"))}</p>`}
          <button class="button" type="button" data-action="add-cart" data-id="${esc(product.id)}">${esc(t("addDemo"))}</button>
          <p class="sample-reminder">${esc(t("priceReminder"))}</p>
          <div class="detail-accordions">
            <details open><summary>${esc(t("description"))}</summary><p>${esc(loc(product.description))}</p></details>
            <details><summary>${esc(t("specifications"))}</summary><p>${esc(loc(product.specifications))}</p></details>
            <details><summary>${esc(t("care"))}</summary><p>${esc(loc(product.care))}</p></details>
            <details><summary>${esc(t("availability"))} & ${esc(t("shippingReturns"))}</summary>
              <p><strong>${esc(t("unconfirmed"))}.</strong> ${esc(loc(region.shipping))} ${esc(loc(region.duties))}</p>
              <p><a class="text-link" href="#/pages/shipping">${esc(t("shippingPage"))}</a> · <a class="text-link" href="#/pages/returns">${esc(t("returnsPage"))}</a></p>
            </details>
          </div>
        </section>
      </div>
      ${relatedProducts.length ? `<section class="section" aria-labelledby="related-products"><div class="section-heading"><div><p class="eyebrow">${esc(t("sampleBadge"))}</p><h2 id="related-products">${esc(t("related"))}</h2></div></div>${renderProductGrid(relatedProducts)}</section>` : ""}
    </div>`;
  }

  function cartCount() {
    return state.cart.reduce((total, item) => total + item.qty, 0);
  }

  function addToCart(id, variant = "") {
    const product = config.products.find((item) => item.id === id);
    if (!product) return;
    const options = product.variants && Array.isArray(product.variants.options)
      ? product.variants.options
      : [];
    if (options.length && !options.includes(variant)) {
      showToast(t("chooseOption"));
      document.getElementById("product-option")?.focus();
      return;
    }
    const key = `${id}::${variant}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) existing.qty += 1;
    else state.cart.push({ key, id, variant, qty: 1 });
    saveCart();
    render();
    showToast(t("sampleItem"));
  }

  function cartLines() {
    return state.cart
      .map((item) => ({ ...item, product: config.products.find((product) => product.id === item.id) }))
      .filter((item) => item.product);
  }

  function cartSubtotal() {
    return cartLines().reduce((sum, item) => sum + item.product.priceUSD * item.qty, 0);
  }

  function renderCart() {
    const lines = cartLines();
    if (!lines.length) {
      return `<div class="page-width cart-page">
        <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(t("bagTitle"))}</span></nav>
        <h1>${esc(t("bagEmpty"))}</h1>
        <div class="empty-state">
          <span class="empty-state-icon" aria-hidden="true">${icon("bag")}</span>
          <div><h2>${esc(t("bagEmpty"))}</h2><p>${esc(t("bagEmptyBody"))}</p><a class="button" href="#/collection/all">${esc(t("continueShopping"))}</a></div>
        </div>
      </div>`;
    }
    const items = lines.map(({ key, product, qty, variant }) => `<article class="cart-item">
        <a class="cart-item-image" href="${productHref(product)}"><img src="${esc(product.image)}" alt="${esc(loc(product.alt))}" loading="lazy"></a>
      <div class="cart-item-info">
        <h2><a href="${productHref(product)}">${esc(loc(product.name))}</a></h2>
        <p>${esc(t("sampleItem"))}${variant ? ` · ${esc(variant)}` : ""}</p>
        <div class="quantity-control" aria-label="${esc(loc(product.name))} quantity">
          <button type="button" data-action="quantity" data-key="${esc(key)}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button type="button" data-action="quantity" data-key="${esc(key)}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
        <button class="remove-link" type="button" data-action="remove-cart" data-key="${esc(key)}">${esc(t("remove"))}</button>
      </div>
      <div class="cart-item-price">${esc(formatMoney(product.priceUSD * qty))}</div>
    </article>`).join("");
    const region = currentRegion();
    const total = formatMoney(cartSubtotal());
    return `<div class="page-width cart-page">
      <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(t("bagTitle"))}</span></nav>
      <div class="page-intro"><p class="eyebrow">${esc(t("sampleBadge"))}</p><h1>${esc(t("bagTitle"))}</h1><p>${esc(t("featuredBody"))}</p></div>
      <div class="cart-layout">
        <div class="cart-items">${items}</div>
        <aside class="summary-card" aria-labelledby="summary-title">
          <h2 id="summary-title">${esc(t("bagTitle"))}</h2>
          <div class="summary-row"><span>${esc(t("itemSubtotal"))}</span><strong>${esc(total)}</strong></div>
          <div class="summary-row"><span>${esc(t("shipping"))}</span><strong>${esc(t("notConfigured"))}</strong></div>
          <div class="summary-row"><span>${esc(t("dutiesTaxes"))}</span><strong>${esc(t("notCalculated"))}</strong></div>
          <div class="summary-row total"><span>${esc(t("subtotalOnly"))}</span><strong>${esc(total)}</strong></div>
          <p class="summary-note">${esc(t("totalNote"))}</p>
          <p class="summary-note"><strong>${esc(loc(region.name))}:</strong> ${esc(loc(region.shipping))}</p>
          <a class="button" href="#/checkout">${esc(t("checkoutPreview"))}</a>
          <form class="discount-form" data-form="discount">
            <div class="field"><label for="discount-code">${esc(t("discount"))}</label><input id="discount-code" name="discount" placeholder="${esc(t("discountPlaceholder"))}" autocomplete="off"></div>
            <button class="button button-secondary button-small" type="submit">${esc(t("apply"))}</button>
            <p class="summary-note">${esc(t("discountNote"))}</p>
          </form>
        </aside>
      </div>
      <div class="preview-callout"><span aria-hidden="true">ⓘ</span><span>${esc(t("checkoutUnavailable"))} <a class="text-link" href="#/pages/shipping">${esc(t("shippingPage"))}</a> · <a class="text-link" href="#/pages/returns">${esc(t("returnsPage"))}</a></span></div>
    </div>`;
  }

  function checkoutProgress() {
    const active = state.checkoutStep === 1 ? "details" : "payment";
    const steps = [
      ["bag", t("progressBag")],
      ["details", t("progressDetails")],
      ["delivery", t("progressDelivery")],
      ["payment", t("progressPayment")]
    ];
    return `<div class="checkout-progress" aria-label="${esc(t("checkoutTitle"))}">
      ${steps.map(([id, label], index) => `<span class="${id === active || (active === "payment" && id === "delivery") ? "active" : ""}">${esc(label)}</span>${index < steps.length - 1 ? "<i aria-hidden=\"true\"></i>" : ""}`).join("")}
    </div>`;
  }

  function renderCheckout() {
    if (!cartLines().length) {
      return `<div class="page-width checkout-page">
        <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(t("checkoutTitle"))}</span></nav>
        <h1>${esc(t("bagEmpty"))}</h1>
        <div class="empty-state"><div><p>${esc(t("bagEmptyBody"))}</p><a class="button" href="#/collection/all">${esc(t("continueShopping"))}</a></div></div>
      </div>`;
    }
    const region = currentRegion();
    const total = formatMoney(cartSubtotal());
    const formStep = state.checkoutStep === 1;
    const configuredPaymentMethods = (region.paymentMethods || []).map((method) => esc(loc(method))).join(", ");
    const body = formStep ? `<form class="checkout-form" data-form="checkout">
        <div class="field full"><span class="field-label">${esc(t("checkoutContact"))}</span></div>
        <div class="field full"><label for="checkout-email">${esc(t("email"))}</label><input id="checkout-email" name="email" type="email" required autocomplete="email"></div>
        <div class="field"><label for="checkout-first">${esc(t("firstName"))}</label><input id="checkout-first" name="given-name" required autocomplete="given-name"></div>
        <div class="field"><label for="checkout-last">${esc(t("lastName"))}</label><input id="checkout-last" name="family-name" required autocomplete="family-name"></div>
        <div class="field full"><label for="checkout-phone">${esc(t("phone"))}</label><input id="checkout-phone" name="tel" type="tel" autocomplete="tel"></div>
        <div class="field full"><span class="field-label">${esc(t("checkoutAddress"))}</span></div>
        <div class="field full"><label for="checkout-address">${esc(t("address"))}</label><input id="checkout-address" name="address-line1" required autocomplete="address-line1"></div>
        <div class="field full"><label for="checkout-apartment">${esc(t("apartment"))}</label><input id="checkout-apartment" name="address-line2" autocomplete="address-line2"></div>
        <div class="field"><label for="checkout-city">${esc(t("city"))}</label><input id="checkout-city" name="address-level2" required autocomplete="address-level2"></div>
        <div class="field"><label for="checkout-postal">${esc(t("postal"))}</label><input id="checkout-postal" name="postal-code" required autocomplete="postal-code"></div>
        <div class="field full"><span class="field-label">${esc(t("destination"))}: ${esc(loc(region.name))} · ${esc(state.currency)}</span><p class="summary-note">${esc(loc(region.shipping))}</p></div>
        <button class="button" type="submit">${esc(t("continueReview"))}</button>
        <p class="form-privacy">${esc(t("noDataSaved"))}</p>
      </form>` : `<div class="checkout-review">
        <h2>${esc(t("reviewTitle"))}</h2>
        <p>${esc(t("deliveryRegion"))}: <strong>${esc(loc(region.name))} · ${esc(state.currency)}</strong></p>
        <p><strong>${esc(t("shippingPlaceholder"))}:</strong> ${esc(loc(region.shipping))}</p>
        <p><strong>${esc(t("dutiesPlaceholder"))}:</strong> ${esc(loc(region.duties))}</p>
        <p><strong>${esc(t("paymentSetup"))}:</strong> ${configuredPaymentMethods || esc(t("paymentMessage"))}</p>
        <p>${esc(loc(region.paymentGuidance))}</p>
        <p>${esc(t("totalNote"))}</p>
        <div class="button-row">
          <button class="button" type="button" data-action="finish-checkout">${esc(t("finishPreview"))}</button>
          <button class="button button-secondary" type="button" data-action="back-checkout">${esc(t("backToBag"))}</button>
        </div>
      </div>`;
    const lines = cartLines();
    return `<div class="page-width checkout-page">
      <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><a href="#/cart">${esc(t("bagTitle"))}</a><span aria-hidden="true">/</span><span>${esc(t("checkoutTitle"))}</span></nav>
      <div class="page-intro"><p class="eyebrow">${esc(t("checkoutUnavailable"))}</p><h1>${esc(t("checkoutTitle"))}</h1></div>
      ${checkoutProgress()}
      <div class="checkout-layout">
        <section aria-label="${esc(formStep ? t("checkoutContact") : t("reviewTitle"))}">${body}</section>
        <aside class="summary-card" aria-labelledby="checkout-summary-title">
          <h2 id="checkout-summary-title">${esc(t("bagTitle"))} · ${lines.length}</h2>
          ${lines.map(({ product, qty }) => `<div class="summary-row"><span>${esc(loc(product.name))} × ${qty}</span><strong>${esc(formatMoney(product.priceUSD * qty))}</strong></div>`).join("")}
          <div class="summary-row"><span>${esc(t("itemSubtotal"))}</span><strong>${esc(total)}</strong></div>
          <div class="summary-row"><span>${esc(t("shipping"))}</span><strong>${esc(t("notConfigured"))}</strong></div>
          <div class="summary-row"><span>${esc(t("dutiesTaxes"))}</span><strong>${esc(t("notCalculated"))}</strong></div>
          <div class="summary-row total"><span>${esc(t("subtotalOnly"))}</span><strong>${esc(total)}</strong></div>
          <p class="summary-note">${esc(t("totalNote"))}</p>
        </aside>
      </div>
    </div>`;
  }

  function infoSection(section) {
    return `<section class="info-section"><h2>${esc(loc(section.title))}</h2><p>${esc(loc(section.body))}</p></section>`;
  }

  function renderInfo(slug) {
    const page = config.pages[slug];
    if (!page) return renderNotFound();
    let extra = "";
    if (slug === "about") {
      extra = `<div class="info-copy">${page.paragraphs.map((paragraph) => `<p>${esc(loc(paragraph))}</p>`).join("")}</div>`;
    } else if (slug === "faq") {
      extra = `<div class="faq-list">${page.items.map((item) => `<details><summary>${esc(loc(item.question))}</summary><p>${esc(loc(item.answer))}</p></details>`).join("")}</div>`;
    } else if (slug === "contact") {
      extra = `<div class="contact-card">
        <p><strong>${esc(t("contactEmail"))}:</strong><br>${esc(loc(page.emailValue))}</p>
        <p><strong>${esc(t("contactTimes"))}:</strong><br>${esc(loc(page.responseTime))}</p>
        <p>${esc(loc(page.intro))}</p>
        <form class="checkout-form" data-form="contact">
          <div class="field"><label for="contact-name">${esc(t("firstName"))}</label><input id="contact-name" name="name" required autocomplete="name"></div>
          <div class="field"><label for="contact-email">${esc(t("email"))}</label><input id="contact-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field full"><label for="contact-message">${esc(t("message"))}</label><textarea id="contact-message" name="message" required></textarea></div>
          <button class="button" type="submit">${esc(t("sendMessage"))}</button>
          <p class="form-privacy">${esc(t("contactNotSent"))}</p>
        </form>
      </div>`;
    } else if (slug === "shipping") {
      const region = currentRegion();
      extra = `<div class="preview-callout"><span aria-hidden="true">ⓘ</span><span>${esc(t("policyNotice"))}</span></div>
        <section class="info-section"><h2>${esc(t("deliveryRegion"))}: ${esc(loc(region.name))}</h2>
          <p><strong>${esc(t("shippingPlaceholder"))}:</strong> ${esc(loc(region.shipping))}<br><strong>${esc(t("dutiesPlaceholder"))}:</strong> ${esc(loc(region.duties))}</p>
        </section>
        ${(page.sections || []).map(infoSection).join("")}
        <section class="info-section"><h2>${esc(t("region"))}</h2><p>${config.regions.map((item) => `<strong>${esc(loc(item.name))}:</strong> ${esc(loc(item.shipping))} ${esc(loc(item.duties))}`).join("<br>")}</p></section>`;
    } else {
      extra = `<div class="preview-callout"><span aria-hidden="true">ⓘ</span><span>${esc(t("policyNotice"))}</span></div>${(page.sections || []).map(infoSection).join("")}`;
    }
    return `<div class="page-width info-page">
      <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(loc(page.title))}</span></nav>
      <p class="eyebrow">${esc(t("editBeforeLaunch"))}</p>
      <h1>${esc(loc(page.title))}</h1>
      <p class="page-lede">${esc(loc(page.intro))}</p>
      ${extra}
    </div>`;
  }

  function renderNotFound() {
    return `<div class="page-width info-page"><p class="eyebrow">${esc(t("browse"))}</p><h1>${esc(t("emptyTitle"))}</h1><p class="page-lede">${esc(t("emptyBody"))}</p><a class="button" href="#/collection/all">${esc(t("allCollections"))}</a></div>`;
  }

  async function apiRequest(path, options = {}) {
    const response = await fetch(path, {
      method: options.method || "GET",
      credentials: "same-origin",
      headers: options.body ? { "Content-Type": "application/json" } : {},
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    let result = {};
    try {
      result = await response.json();
    } catch {
      result = {};
    }
    if (!response.ok) {
      const error = new Error(result.error || "The request could not be completed.");
      error.status = response.status;
      throw error;
    }
    return result;
  }

  function messageBox(message, kind = "status") {
    return message ? `<p class="form-message ${kind === "error" ? "is-error" : "is-success"}" role="${kind}" aria-live="polite">${esc(message)}</p>` : "";
  }

  function passwordField(id, label, autocomplete) {
    return `<div class="field password-field">
      <label for="${id}">${esc(label)}</label>
      <div class="password-control">
        <input id="${id}" name="${id}" type="password" required minlength="12" maxlength="128" autocomplete="${autocomplete}">
        <button class="password-toggle" type="button" data-action="password-visibility" data-target="${id}" aria-label="${esc(t("showPassword"))}">${esc(t("showPassword"))}</button>
      </div>
    </div>`;
  }

  function renderAuth(route) {
    const kind = route.parts[1] || (state.customer ? "profile" : "sign-in");
    const token = route.params.get("token") || "";
    let title = t("signIn");
    let intro = t("accountIntro");
    let form = "";
    if (kind === "register") {
      title = t("createAccount");
      form = `<form class="account-form" data-form="auth-register">
        <div class="field"><label for="auth-name">${esc(t("name"))}</label><input id="auth-name" name="name" required maxlength="100" autocomplete="name"></div>
        <div class="field"><label for="auth-email">${esc(t("email"))}</label><input id="auth-email" name="email" type="email" required maxlength="254" autocomplete="email"></div>
        ${passwordField("auth-password", t("password"), "new-password")}
        <p class="form-hint">${esc(t("passwordGuidance"))}</p>
        <label class="consent-check"><input type="checkbox" name="marketingConsent"><span>${esc(t("marketingConsent"))}</span></label>
        <p class="form-privacy">${esc(t("accountLegal"))} <a href="#/pages/privacy">${esc(t("privacy"))}</a> · <a href="#/pages/terms">${esc(t("terms"))}</a></p>
        <button class="button" type="submit">${esc(t("createAccount"))}</button>
        <p class="form-privacy">${esc(t("signIn"))}? <a class="text-link" href="#/account/sign-in">${esc(t("signIn"))}</a></p>
      </form>`;
    } else if (kind === "forgot-password") {
      title = t("forgotPassword");
      form = `<form class="account-form" data-form="auth-forgot">
        <div class="field"><label for="auth-email">${esc(t("email"))}</label><input id="auth-email" name="email" type="email" required maxlength="254" autocomplete="email"></div>
        <button class="button" type="submit">${esc(t("sendReset"))}</button>
        <p class="form-privacy"><a class="text-link" href="#/account/sign-in">${esc(t("backToSignIn"))}</a></p>
      </form>`;
    } else if (kind === "reset-password") {
      title = t("resetPassword");
      intro = t("setNewPassword");
      form = token ? `<form class="account-form" data-form="auth-reset">
        <input type="hidden" name="token" value="${esc(token)}">
        ${passwordField("auth-password", t("password"), "new-password")}
        ${passwordField("auth-confirm-password", t("confirmPassword"), "new-password")}
        <p class="form-hint">${esc(t("passwordGuidance"))}</p>
        <button class="button" type="submit">${esc(t("resetPassword"))}</button>
      </form>` : `<div class="empty-state"><div><p>${esc(t("emptyBody"))}</p><a class="button" href="#/account/forgot-password">${esc(t("forgotPassword"))}</a></div></div>`;
    } else {
      title = t("signIn");
      form = `<form class="account-form" data-form="auth-login">
        <div class="field"><label for="auth-email">${esc(t("email"))}</label><input id="auth-email" name="email" type="email" required maxlength="254" autocomplete="email"></div>
        ${passwordField("auth-password", t("password"), "current-password")}
        <p class="form-privacy"><a class="text-link" href="#/account/forgot-password">${esc(t("forgotPassword"))}</a></p>
        <button class="button" type="submit">${esc(t("signIn"))}</button>
        <p class="form-privacy">${esc(t("createAccount"))}? <a class="text-link" href="#/account/register">${esc(t("createAccount"))}</a></p>
      </form>`;
    }
    const notice = state.notice;
    const devLink = state.resetDevUrl
      ? `<p class="form-privacy">${esc(t("developmentResetLink"))}: <a class="text-link" href="${esc(state.resetDevUrl)}">${esc(t("resetPassword"))}</a></p>`
      : "";
    return `<div class="page-width account-page">
      <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(title)}</span></nav>
      <section class="account-card" aria-labelledby="account-heading">
        <p class="eyebrow">${esc(t("account"))}</p><h1 id="account-heading">${esc(title)}</h1><p class="page-lede">${esc(intro)}</p>
        ${messageBox(notice, notice && /could not|invalid|error|unavailable|expired/i.test(notice) ? "error" : "status")}
        ${devLink}${form}
      </section>
    </div>`;
  }

  function renderCustomerAccount() {
    if (!state.customer) {
      return `<div class="page-width account-page">
        <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(t("account"))}</span></nav>
        <section class="account-card"><p class="eyebrow">${esc(t("account"))}</p><h1>${esc(t("account"))}</h1><p class="page-lede">${esc(t("accountIntro"))}</p>
          <div class="button-row"><a class="button" href="#/account/sign-in">${esc(t("signIn"))}</a><a class="button button-secondary" href="#/account/register">${esc(t("createAccount"))}</a></div>
        </section>
      </div>`;
    }
    const data = state.accountData;
    if (!data || state.accountLoading) {
      return `<div class="page-width account-page"><div class="account-card" role="status" aria-live="polite"><h1>${esc(t("account"))}</h1><p>${esc("Loading account details…")}</p></div></div>`;
    }
    if (data.error) {
      return `<div class="page-width account-page"><div class="account-card">${messageBox(t("accountUnavailable"), "error")}<button class="button" type="button" data-action="retry-account">${esc(t("accountUnavailable"))}</button></div></div>`;
    }
    const addresses = (data.addresses || []).map((address) => `<article class="address-card">
      <p><strong>${esc(address.firstName)} ${esc(address.lastName)}</strong>${address.isDefault ? ` · ${esc("Default")}` : ""}</p>
      <p>${esc(address.line1)}${address.line2 ? `, ${esc(address.line2)}` : ""}<br>${esc(address.city)}${address.region ? `, ${esc(address.region)}` : ""} ${esc(address.postalCode)}<br>${esc(address.countryCode)}</p>
      <div class="admin-record-actions"><button class="remove-link" type="button" data-action="edit-address" data-id="${esc(address.id)}">${esc("Edit")}</button><button class="remove-link" type="button" data-action="delete-address" data-id="${esc(address.id)}">${esc(t("remove"))}</button></div>
    </article>`).join("");
    const orders = (data.orders || []).map((order) => `<article class="order-card">
      <div><strong>${esc(order.id)}</strong><span>${esc(new Date(order.createdAt).toLocaleDateString())}</span></div>
      <p>${esc(order.status)} · ${esc(order.fulfillmentStatus)}</p>
      ${(order.items || []).map((item) => `<p>${esc(item.name)}${item.variant ? ` · ${esc(item.variant)}` : ""} × ${Number(item.quantity)}</p>`).join("")}
      <strong>${esc(formatMoney(order.total))}</strong>
    </article>`).join("");
    return `<div class="page-width account-page">
      <nav class="breadcrumbs" aria-label="${esc(t("browse"))}"><a href="#/">${esc(t("home"))}</a><span aria-hidden="true">/</span><span>${esc(t("account"))}</span></nav>
      <div class="account-heading"><div><p class="eyebrow">${esc(t("account"))}</p><h1>${esc(t("account"))}</h1><p class="page-lede">${esc(t("accountIntro"))}</p></div><button class="button button-secondary button-small" type="button" data-action="sign-out">${esc(t("signOut"))}</button></div>
      <div class="account-layout">
        <section class="account-panel"><h2>${esc(t("profile"))}</h2>
          <form class="account-form" data-form="account-profile">
            <div class="field"><label for="profile-name">${esc(t("name"))}</label><input id="profile-name" name="name" required maxlength="100" autocomplete="name" value="${esc(state.customer.name)}"></div>
            <div class="field"><label for="profile-email">${esc(t("email"))}</label><input id="profile-email" value="${esc(state.customer.email)}" readonly autocomplete="email"></div>
            <button class="button button-small" type="submit">${esc(t("saveProfile"))}</button>
          </form>
        </section>
        <section class="account-panel"><h2>${esc(t("addresses"))}</h2>
          ${addresses || `<p class="form-privacy">${esc(t("noAddresses"))}</p>`}
          <details class="address-editor"><summary>${esc(t("addAddress"))}</summary>
            <form class="account-form address-form" data-form="account-address">
              <input type="hidden" name="id">
              <div class="field"><label for="address-first">${esc(t("firstName"))}</label><input id="address-first" name="firstName" required autocomplete="given-name"></div>
              <div class="field"><label for="address-last">${esc(t("lastName"))}</label><input id="address-last" name="lastName" required autocomplete="family-name"></div>
              <div class="field full"><label for="address-line1">${esc(t("address"))}</label><input id="address-line1" name="line1" required autocomplete="address-line1"></div>
              <div class="field full"><label for="address-line2">${esc(t("apartment"))}</label><input id="address-line2" name="line2" autocomplete="address-line2"></div>
              <div class="field"><label for="address-city">${esc(t("city"))}</label><input id="address-city" name="city" required autocomplete="address-level2"></div>
              <div class="field"><label for="address-region">${esc("State / region")}</label><input id="address-region" name="region" autocomplete="address-level1"></div>
              <div class="field"><label for="address-postal">${esc(t("postal"))}</label><input id="address-postal" name="postalCode" required autocomplete="postal-code"></div>
              <div class="field"><label for="address-country">${esc(t("destination"))} · ${esc(t("isoCountryCode"))}</label><input id="address-country" name="countryCode" list="account-countries" minlength="2" maxlength="2" pattern="[A-Za-z]{2}" placeholder="GB, US, AU, AE" required autocomplete="country"><datalist id="account-countries"><option value="GB">United Kingdom</option><option value="US">United States</option><option value="AU">Australia</option><option value="AE">United Arab Emirates</option><option value="CA">Canada</option><option value="NZ">New Zealand</option><option value="IN">India</option><option value="SG">Singapore</option><option value="JP">Japan</option><option value="DE">Germany</option><option value="FR">France</option></datalist></div>
              <label class="consent-check"><input type="checkbox" name="isDefault"><span>${esc(t("defaultAddress"))}</span></label>
              <button class="button button-small" type="submit">${esc(t("saveAddress"))}</button>
            </form>
          </details>
        </section>
        <section class="account-panel account-orders"><h2>${esc(t("orders"))}</h2>${orders || `<p class="form-privacy">${esc(t("noOrders"))}</p>`}</section>
      </div>
    </div>`;
  }

  async function loadAccountDetails() {
    if (!state.customer || state.accountLoading || state.accountData) return;
    state.accountLoading = true;
    try {
      const [profile, addresses, orders] = await Promise.all([
        apiRequest("/api/account/profile"),
        apiRequest("/api/account/addresses"),
        apiRequest("/api/account/orders")
      ]);
      state.customer = profile.customer;
      state.accountData = { addresses: addresses.items || [], orders: orders.items || [] };
    } catch {
      state.accountData = { error: true };
    } finally {
      state.accountLoading = false;
      if (routeInfo().parts[0] === "account" && !routeInfo().parts[1]) render();
    }
  }

  async function loadSession() {
    try {
      const result = await apiRequest("/api/auth/me");
      if (!result.customer) {
        const guest = await apiRequest("/api/cart");
        const remoteItems = Array.isArray(guest.items) ? guest.items : [];
        if (!state.cart.length) {
          state.cart = remoteItems;
        } else if (remoteItems.length) {
          const merged = new Map();
          [...remoteItems, ...state.cart].forEach((item) => {
            const key = item.key || `${item.id}::${item.variant || ""}`;
            const previous = merged.get(key);
            merged.set(key, { ...item, key, qty: Math.max(Number(item.qty) || 0, Number(previous?.qty) || 0) });
          });
          state.cart = [...merged.values()];
        }
        saveCart();
        render();
        return;
      }
      state.customer = result.customer;
      const owner = readPref("cart-owner", "");
      if (owner && owner === String(state.customer.id)) {
        state.cart = Array.isArray(result.cart) ? result.cart : state.cart;
      } else {
        const merged = await apiRequest("/api/cart/merge", { method: "POST", body: { items: state.cart } });
        state.cart = merged.items || [];
      }
      saveCart();
      render();
    } catch {
      // Authentication endpoints require the Python server; the public preview still renders without it.
    }
  }

  async function applyAuthentication(result, successMessage) {
    state.customer = result.customer;
    state.cart = Array.isArray(result.cart) ? result.cart : state.cart;
    state.accountData = null;
    state.notice = "";
    state.resetDevUrl = "";
    try {
      localStorage.setItem("himaloom-cart-owner", String(state.customer.id));
    } catch {}
    saveCart();
    showToast(successMessage);
    go("/account");
  }

  async function submitAccountForm(form) {
    const type = form.dataset.form;
    const submitButton = form.querySelector('[type="submit"]');
    const originalLabel = submitButton ? submitButton.textContent : "";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = t("working");
    }
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      if (type === "auth-register") {
        if (String(values["auth-password"] || "").length < 12) throw new Error(t("passwordGuidance"));
        const result = await apiRequest("/api/auth/register", {
          method: "POST",
          body: { name: values.name, email: values.email, password: values["auth-password"],
            marketingConsent: form.elements.marketingConsent.checked, cart: state.cart }
        });
        await applyAuthentication(result, t("accountCreated"));
      } else if (type === "auth-login") {
        const owner = readPref("cart-owner", "");
        const result = await apiRequest("/api/auth/login", {
          method: "POST",
          body: { email: values.email, password: values["auth-password"],
            cart: state.cart, cartOwner: owner }
        });
        await applyAuthentication(result, t("signedIn"));
      } else if (type === "auth-forgot") {
        const result = await apiRequest("/api/auth/forgot-password", {
          method: "POST", body: { email: values.email }
        });
        state.notice = result.message || t("resetRequested");
        state.resetDevUrl = result.developmentResetUrl || "";
        render();
      } else if (type === "auth-reset") {
        if (values["auth-password"] !== values["auth-confirm-password"]) throw new Error(t("passwordMismatch"));
        await apiRequest("/api/auth/reset-password", {
          method: "POST", body: { token: values.token, password: values["auth-password"] }
        });
        state.notice = t("resetComplete");
        go("/account/sign-in");
      } else if (type === "account-profile") {
        const result = await apiRequest("/api/account/profile", { method: "POST", body: { name: values.name } });
        state.customer = result.customer;
        showToast(t("saveProfile"));
      } else if (type === "account-address") {
        const result = await apiRequest("/api/account/addresses", {
          method: "POST",
          body: { ...values, id: values.id ? Number(values.id) : undefined, isDefault: form.elements.isDefault.checked }
        });
        state.accountData.addresses = result.items || [];
        render();
        showToast(t("saveAddress"));
      }
    } catch (error) {
      if (type.startsWith("auth-")) {
        state.notice = error.message || t("authUnavailable");
        if (!error.status) state.notice = t("authUnavailable");
        render();
      } else {
        showToast(error.message || t("accountUnavailable"));
      }
    } finally {
      if (submitButton && document.body.contains(submitButton)) {
        submitButton.disabled = false;
        submitButton.textContent = originalLabel;
      }
    }
  }

  async function signOut() {
    try {
      await apiRequest("/api/auth/logout", { method: "POST", body: {} });
    } catch {}
    state.customer = null;
    state.accountData = null;
    state.notice = "";
    state.cart = [];
    try {
      localStorage.setItem("himaloom-cart", "[]");
      localStorage.removeItem("himaloom-cart-owner");
    } catch {}
    saveCart();
    render();
    showToast(t("signedOut"));
  }

  async function initializeStoreApi() {
    try {
      const store = await apiRequest("/api/storefront");
      if (Array.isArray(store.categories)) config.categories = store.categories;
      if (Array.isArray(store.products)) config.products = store.products;
      if (Array.isArray(store.collections)) config.collections = store.collections;
      if (store.brand) config.brand = { ...config.brand, ...store.brand };
      if (store.previewNotice) config.previewNotice = store.previewNotice;
      if (store.settings && store.settings.currencyRates) {
        config.currencyRates = { ...config.currencyRates, ...store.settings.currencyRates };
        config.currencyRates.options = store.settings.currencies || config.currencyRates.options;
      }
      if (store.settings && Array.isArray(store.settings.regions)) {
        config.regions = store.settings.regions.map((region) => {
          const existing = config.regions.find((item) => item.code === region.code) || {};
          const name = typeof region.name === "string" ? { en: region.name } : region.name;
          return { ...existing, ...region, name: name || existing.name };
        });
      }
      render();
    } catch {
      // Static preview data remains available; backend features stay visibly unconfigured.
    }
    await loadSession();
  }

  function updateMeta(title, description) {
    document.title = `${config.brand.name} — ${title}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }

  function render() {
    const route = routeInfo();
    let content = "";
    let title = config.brand.tagline.en;
    let description = config.brand.description.en;

    if (route.path === "/") {
      content = renderHome();
    } else if (route.parts[0] === "collection" || route.parts[0] === "search") {
      content = renderCollection(route);
      title = route.parts[0] === "search" ? t("searchResults") : t("allCollections");
      if (route.parts[1]) {
        const cat = categoryFor(decodeURIComponent(route.parts[1]));
        if (cat) title = loc(cat.name);
      }
      description = t("collectionIntro");
    } else if (route.parts[0] === "product") {
      const product = findProduct(decodeURIComponent(route.parts[1] || ""));
      content = renderProductPage(product);
      title = product ? loc(product.name) : t("emptyTitle");
      description = product ? loc(product.description) : t("emptyBody");
    } else if (route.parts[0] === "cart") {
      content = renderCart();
      title = t("bagTitle");
      description = t("totalNote");
    } else if (route.parts[0] === "checkout") {
      content = renderCheckout();
      title = t("checkoutTitle");
      description = t("checkoutUnavailable");
    } else if (route.parts[0] === "account") {
      if (route.parts.length === 1) {
        content = renderCustomerAccount();
        title = t("account");
        description = t("accountIntro");
      } else {
        content = renderAuth(route);
        title = route.parts[1] === "register" ? t("createAccount")
          : route.parts[1] === "forgot-password" ? t("forgotPassword")
            : route.parts[1] === "reset-password" ? t("resetPassword") : t("signIn");
        description = t("accountIntro");
      }
    } else if (route.parts[0] === "pages") {
      const page = config.pages[route.parts[1]];
      content = renderInfo(route.parts[1]);
      title = page ? loc(page.title) : t("emptyTitle");
      description = page ? loc(page.intro) : t("emptyBody");
    } else {
      content = renderNotFound();
      title = t("emptyTitle");
      description = t("emptyBody");
    }

    updateMeta(title, description);
    renderShell(route, content);
    if (route.parts[0] === "collection" || route.parts[0] === "search") {
      refreshCollectionResults();
    }
    if (route.parts[0] === "account" && route.parts.length === 1 && state.customer) {
      loadAccountDetails();
    }
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3600);
  }

  function updateGallery(index) {
    const route = routeInfo();
    const product = route.parts[0] === "product" ? findProduct(decodeURIComponent(route.parts[1] || "")) : null;
    if (!product) return;
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    const boundedIndex = Math.max(0, Math.min(index, gallery.length - 1));
    state.galleryIndex = boundedIndex;
    const image = document.getElementById("gallery-main-image");
    if (image) image.src = gallery[boundedIndex];
    document.querySelectorAll(".gallery-thumb").forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === boundedIndex));
    });
  }

  function setRegion(code) {
    const region = config.regions.find((item) => item.code === code);
    if (!region) return;
    state.region = region.code;
    state.currency = region.currency;
    savePref("region", state.region);
    savePref("currency", state.currency);
    render();
  }

  document.addEventListener("click", (event) => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    const action = control.dataset.action;

    if (action === "mobile-menu") {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
    } else if (action === "mobile-search") {
      state.mobileSearchOpen = !state.mobileSearchOpen;
      render();
      if (state.mobileSearchOpen) document.getElementById("mobile-search")?.focus();
    } else if (action === "add-cart") {
      const option = document.getElementById("product-option");
      const variant = option ? option.value : "";
      addToCart(control.dataset.id, variant);
    } else if (action === "quantity") {
      const item = state.cart.find((line) => line.key === control.dataset.key);
      if (item) {
        item.qty += Number(control.dataset.delta || 0);
        if (item.qty <= 0) state.cart = state.cart.filter((line) => line.key !== item.key);
        saveCart();
        render();
      }
    } else if (action === "remove-cart") {
      state.cart = state.cart.filter((line) => line.key !== control.dataset.key);
      saveCart();
      render();
    } else if (action === "gallery") {
      updateGallery(Number(control.dataset.index || 0));
    } else if (action === "reset-filters") {
      state.collectionFilters = { query: "", category: "", subcategory: "", sort: "featured" };
      const search = document.getElementById("collection-search");
      const category = document.getElementById("collection-select");
      const subcategory = document.getElementById("subcategory-select");
      const sort = document.getElementById("sort-select");
      if (search) search.value = "";
      if (category) category.value = "";
      if (subcategory) subcategory.value = "";
      if (sort) sort.value = "featured";
      refreshCollectionResults();
    } else if (action === "finish-checkout") {
      showToast(t("noOrder"));
    } else if (action === "back-checkout") {
      state.checkoutStep = 1;
      go("/cart");
    } else if (action === "sign-out") {
      signOut();
    } else if (action === "password-visibility") {
      const input = document.getElementById(control.dataset.target);
      if (input) {
        input.type = input.type === "password" ? "text" : "password";
        control.textContent = input.type === "password" ? t("showPassword") : t("hidePassword");
        control.setAttribute("aria-label", control.textContent);
      }
    } else if (action === "retry-account") {
      state.accountData = null;
      loadAccountDetails();
    } else if (action === "edit-address") {
      const address = state.accountData?.addresses?.find((item) => String(item.id) === control.dataset.id);
      const form = document.querySelector('[data-form="account-address"]');
      const details = document.querySelector(".address-editor");
      if (address && form) {
        Object.entries({
          id: address.id, firstName: address.firstName, lastName: address.lastName,
          line1: address.line1, line2: address.line2, city: address.city,
          region: address.region, postalCode: address.postalCode, countryCode: address.countryCode
        }).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value || ""; });
        form.elements.isDefault.checked = address.isDefault;
        if (details) details.open = true;
      }
    } else if (action === "delete-address") {
      if (window.confirm(t("remove") + "?")) {
        apiRequest(`/api/account/addresses/${encodeURIComponent(control.dataset.id)}`, { method: "DELETE", body: {} })
          .then((result) => {
            state.accountData.addresses = result.items || [];
            render();
          })
          .catch((error) => showToast(error.message || t("accountUnavailable")));
      }
    }
  });

  document.addEventListener("input", (event) => {
    const filter = event.target.dataset.filter;
    if (filter === "query") {
      state.collectionFilters.query = event.target.value;
      refreshCollectionResults();
    }
  });

  document.addEventListener("change", (event) => {
    const control = event.target.dataset.control;
    if (control === "region") {
      setRegion(event.target.value);
    } else if (control === "currency") {
      state.currency = config.currencyRates.options.includes(event.target.value) ? event.target.value : "USD";
      savePref("currency", state.currency);
      render();
    } else if (control === "language") {
      state.language = event.target.value === "ar" ? "ar" : "en";
      savePref("language", state.language);
      render();
    } else if (control === "variant") {
      state.selectedVariant = event.target.value;
    }

    const filter = event.target.dataset.filter;
    if (filter === "category") {
      state.collectionFilters.category = event.target.value;
      refreshCollectionResults();
    } else if (filter === "subcategory") {
      state.collectionFilters.subcategory = event.target.value;
      refreshCollectionResults();
    } else if (filter === "sort") {
      state.collectionFilters.sort = event.target.value;
      refreshCollectionResults();
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target;
    const type = form.dataset.form;
    if (!type) return;
    event.preventDefault();
    if (type.startsWith("auth-") || type.startsWith("account-")) {
      submitAccountForm(form);
    } else if (type === "search") {
      const value = new FormData(form).get("q") || "";
      state.mobileSearchOpen = false;
      state.mobileMenuOpen = false;
      go(`/search?q=${encodeURIComponent(String(value).trim())}`);
    } else if (type === "newsletter") {
      form.reset();
      showToast(t("signupNotSent"));
    } else if (type === "contact") {
      form.reset();
      showToast(t("contactNotSent"));
    } else if (type === "discount") {
      showToast(t("discountNote"));
    } else if (type === "checkout") {
      state.checkoutStep = 2;
      render();
      document.getElementById("main")?.focus();
    }
  });

  window.addEventListener("hashchange", () => {
    state.mobileMenuOpen = false;
    state.mobileSearchOpen = false;
    state.checkoutStep = 1;
    window.scrollTo(0, 0);
    render();
  });
  window.addEventListener("popstate", () => {
    state.mobileMenuOpen = false;
    state.mobileSearchOpen = false;
    state.checkoutStep = 1;
    window.scrollTo(0, 0);
    render();
  });

  render();
  initializeStoreApi();
})();
