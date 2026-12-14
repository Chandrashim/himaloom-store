/*
 * HIMALOOM storefront content
 * Edit this file to update the brand copy, collections, sample catalog,
 * destination settings, currencies and policy outlines.
 *
 * Demo items, prices, variants and exchange rates are illustrative only.
 * Confirm every item and commercial detail before accepting real orders.
 */
window.HIMALOOM_CONFIG = {
  brand: {
    name: "HIMALOOM",
    tagline: {
      en: "A little room to explore.",
      ar: "مساحة صغيرة للاكتشاف."
    },
    description: {
      en: "A flexible storefront concept for HIMALOOM, ready to grow with the product range.",
      ar: "تصور مرن لمتجر HIMALOOM، جاهز للنمو مع مجموعة المنتجات."
    },
    logo: "assets/himaloom-logo.png",
    campaignImage: "assets/himaloom-campaign.png",
    campaignAlt: {
      en: "HIMALOOM campaign image with mountain scenery and people in casual clothing",
      ar: "صورة لحملة HIMALOOM مع مشهد جبلي وأشخاص يرتدون ملابس يومية"
    },
    supportEmail: "[Add confirmed customer support email]",
    social: {
      instagram: "https://www.instagram.com/himaloomofficial/",
      tiktok: "https://www.tiktok.com/@himaloomofficial"
    }
  },
  previewNotice: {
    en: "Store preview · product details, prices, availability and policies need confirmation",
    ar: "معاينة المتجر · يجب تأكيد تفاصيل المنتجات والأسعار والتوفر والسياسات"
  },
  currencyRates: {
    // Indicative display multipliers only. Connect a live pricing/FX source before launch.
    base: "USD",
    rates: { USD: 1, GBP: 0.79, AUD: 1.52, AED: 3.67 },
    note: {
      en: "Currency conversions are illustrative previews, not live exchange rates.",
      ar: "تحويلات العملات للمعاينة فقط وليست أسعار صرف مباشرة."
    },
    options: ["GBP", "USD", "AUD", "AED"]
  },
  regions: [
    {
      code: "GB",
      name: { en: "United Kingdom", ar: "المملكة المتحدة" },
      currency: "GBP",
      locale: "en-GB",
      shipping: {
        en: "[Confirm UK shipping charges and estimated delivery window.]",
        ar: "[أضف رسوم الشحن ومدة التوصيل المتوقعة للمملكة المتحدة.]"
      },
      duties: {
        en: "[Confirm whether UK taxes and import duties are included or payable on delivery.]",
        ar: "[حدد ما إذا كانت ضرائب ورسوم الاستيراد في المملكة المتحدة مشمولة أو مستحقة عند التسليم.]"
      },
      paymentGuidance: {
        en: "[Choose a payment provider available in the UK. Confirm supported cards, wallets and any regional methods, settlement currency and authentication requirements.]",
        ar: "[اختر مزود دفع متاحاً في المملكة المتحدة. أكد البطاقات والمحافظ ووسائل الدفع الإقليمية المدعومة وعملة التسوية ومتطلبات المصادقة.]"
      },
      paymentMethods: []
    },
    {
      code: "US",
      name: { en: "United States", ar: "الولايات المتحدة" },
      currency: "USD",
      locale: "en-US",
      shipping: {
        en: "[Confirm US shipping charges and estimated delivery window.]",
        ar: "[أضف رسوم الشحن ومدة التوصيل المتوقعة للولايات المتحدة.]"
      },
      duties: {
        en: "[Confirm applicable US sales tax and any import duties.]",
        ar: "[حدد ضرائب المبيعات الأمريكية وأي رسوم استيراد.]"
      },
      paymentGuidance: {
        en: "[Choose a provider available to US shoppers. Confirm supported cards, wallets, settlement currency and the tax setup for your sales destinations.]",
        ar: "[اختر مزوداً متاحاً للمتسوقين في الولايات المتحدة. أكد البطاقات والمحافظ المدعومة وعملة التسوية وإعداد الضرائب لوجهات البيع.]"
      },
      paymentMethods: []
    },
    {
      code: "AU",
      name: { en: "Australia", ar: "أستراليا" },
      currency: "AUD",
      locale: "en-AU",
      shipping: {
        en: "[Confirm Australian shipping charges and estimated delivery window.]",
        ar: "[أضف رسوم الشحن ومدة التوصيل المتوقعة لأستراليا.]"
      },
      duties: {
        en: "[Confirm GST and any import duties for Australian orders.]",
        ar: "[حدد ضريبة السلع والخدمات وأي رسوم استيراد للطلبات الأسترالية.]"
      },
      paymentGuidance: {
        en: "[Choose a provider available in Australia. Confirm supported cards, wallets and regional methods, settlement currency and applicable tax setup.]",
        ar: "[اختر مزود دفع متاحاً في أستراليا. أكد البطاقات والمحافظ ووسائل الدفع الإقليمية المدعومة وعملة التسوية وإعداد الضرائب المناسب.]"
      },
      paymentMethods: []
    },
    {
      code: "AE",
      name: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" },
      currency: "AED",
      locale: "en-AE",
      shipping: {
        en: "[Confirm UAE shipping charges and estimated delivery window.]",
        ar: "[أضف رسوم الشحن ومدة التوصيل المتوقعة للإمارات العربية المتحدة.]"
      },
      duties: {
        en: "[Confirm UAE VAT and any import duties.]",
        ar: "[حدد ضريبة القيمة المضافة وأي رسوم استيراد في الإمارات العربية المتحدة.]"
      },
      paymentGuidance: {
        en: "[Choose a provider available in the UAE. Confirm supported cards, wallets and regional methods, AED settlement and applicable tax setup.]",
        ar: "[اختر مزود دفع متاحاً في الإمارات. أكد البطاقات والمحافظ ووسائل الدفع الإقليمية المدعومة والتسوية بالدرهم وإعداد الضرائب المناسب.]"
      },
      paymentMethods: []
    },
    {
      code: "INT",
      name: { en: "Other / international", ar: "دولي / وجهة أخرى" },
      currency: "USD",
      locale: "en",
      shipping: {
        en: "[Confirm supported countries, shipping charges and delivery estimates.]",
        ar: "[أكد البلدان المدعومة ورسوم الشحن ومواعيد التوصيل المتوقعة.]"
      },
      duties: {
        en: "[Explain how local taxes and import duties are handled for each destination.]",
        ar: "[وضح آلية التعامل مع الضرائب المحلية ورسوم الاستيراد لكل وجهة.]"
      },
      paymentGuidance: {
        en: "[Check provider coverage, supported methods, settlement currency and tax requirements separately for each country you serve.]",
        ar: "[تحقق من تغطية المزود ووسائل الدفع المدعومة وعملة التسوية والمتطلبات الضريبية بشكل منفصل لكل دولة تخدمها.]"
      },
      paymentMethods: []
    }
  ],
  categories: [
    {
      id: "home-living",
      name: { en: "Home & Living", ar: "المنزل والمعيشة" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "home",
      subcategories: ["Décor", "Kitchen", "Dining", "Storage", "Bedding", "Bath", "Lighting", "Garden"]
    },
    {
      id: "fashion-accessories",
      name: { en: "Fashion & Accessories", ar: "الأزياء والإكسسوارات" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "fashion",
      subcategories: ["Clothing", "Bags", "Jewelry", "Watches", "Footwear", "Travel accessories"]
    },
    {
      id: "beauty-personal-care",
      name: { en: "Beauty & Personal Care", ar: "الجمال والعناية الشخصية" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "beauty",
      subcategories: ["Skincare", "Haircare", "Grooming", "Wellness accessories"]
    },
    {
      id: "electronics-tech",
      name: { en: "Electronics & Tech Accessories", ar: "الإلكترونيات وإكسسوارات التقنية" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "spark",
      subcategories: ["Phone", "Computer", "Audio", "Charging", "Smart home"]
    },
    {
      id: "travel-outdoor",
      name: { en: "Travel & Outdoor", ar: "السفر والأنشطة الخارجية" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "travel",
      subcategories: ["Luggage", "Organizers", "Camping", "Hiking", "Outdoor living"]
    },
    {
      id: "sports-fitness",
      name: { en: "Sports & Fitness", ar: "الرياضة واللياقة" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "spark",
      subcategories: ["Exercise accessories", "Fitness gear", "Recovery"]
    },
    {
      id: "baby-kids",
      name: { en: "Baby & Kids", ar: "الأطفال والصغار" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "spark",
      subcategories: ["Toys", "Clothing", "Nursery", "School accessories"]
    },
    {
      id: "toys-hobbies-crafts",
      name: { en: "Toys, Hobbies & Crafts", ar: "الألعاب والهوايات والحرف" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "spark",
      subcategories: ["Games", "Collectibles", "Art supplies", "Craft supplies"]
    },
    {
      id: "books-stationery-office",
      name: { en: "Books, Stationery & Office", ar: "الكتب والقرطاسية والمكتب" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "spark",
      subcategories: ["Notebooks", "Writing tools", "Desk products", "Organization"]
    },
    {
      id: "food-drink-accessories",
      name: { en: "Food & Drink Accessories", ar: "إكسسوارات الطعام والشراب" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "gift",
      subcategories: ["Drinkware", "Lunch gear", "Coffee accessories", "Tea accessories"]
    },
    {
      id: "automotive-cycling",
      name: { en: "Automotive & Cycling", ar: "السيارات وركوب الدراجات" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "travel",
      subcategories: ["Car organization", "Cycling accessories"]
    },
    {
      id: "pets",
      name: { en: "Pets", ar: "الحيوانات الأليفة" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "spark",
      subcategories: ["Dogs", "Cats", "Small animals", "Birds", "Aquatics", "Toys", "Beds", "Feeding", "Grooming", "Travel", "Collars & accessories"]
    },
    {
      id: "gifts-seasonal",
      name: { en: "Gifts & Seasonal", ar: "الهدايا والمواسم" },
      description: { en: "A flexible category idea", ar: "فكرة فئة قابلة للتخصيص" },
      icon: "gift",
      subcategories: ["Occasions", "Gift sets", "Seasonal collections"]
    },
    {
      id: "new-arrivals",
      name: { en: "New Arrivals", ar: "وصل حديثاً" },
      description: { en: "Temporary collection idea", ar: "فكرة مجموعة مؤقتة" },
      icon: "spark",
      editorial: true
    },
    {
      id: "best-sellers",
      name: { en: "Best Sellers", ar: "الأكثر مبيعاً" },
      description: { en: "Temporary collection idea", ar: "فكرة مجموعة مؤقتة" },
      icon: "star",
      editorial: true
    }
  ],
  products: [
    {
      id: "sample-home-organizer",
      slug: "sample-home-organizer",
      name: { en: "Everyday Home Organizer", ar: "منظم منزلي يومي" },
      category: "home-living",
      subcategory: "home-living-storage",
      priceUSD: 24,
      sample: true,
      image: "assets/product-placeholder.svg",
      gallery: ["assets/product-placeholder.svg"],
      alt: {
        en: "Replaceable illustration for a sample home and living product",
        ar: "رسم مؤقت قابل للاستبدال لمنتج منزلي تجريبي"
      },
      description: {
        en: "Illustrative catalog placeholder only. Product identity, details, price and availability have not been confirmed.",
        ar: "مثال توضيحي للكتالوج فقط. لم يتم تأكيد هوية المنتج أو تفاصيله أو سعره أو توفره."
      },
      specifications: {
        en: "[Add verified materials, dimensions and specifications before publishing.]",
        ar: "[أضف المواد والأبعاد والمواصفات المؤكدة قبل النشر.]"
      },
      care: {
        en: "[Add verified care instructions, if applicable.]",
        ar: "[أضف تعليمات العناية المؤكدة، إن وجدت.]"
      },
      variants: {
        label: { en: "Size (sample options)", ar: "المقاس (خيارات تجريبية)" },
        options: ["S · sample", "M · sample", "L · sample", "XL · sample"]
      }
    },
    {
      id: "sample-fashion-accessory",
      slug: "sample-fashion-accessory",
      name: { en: "Daily Carry Pouch", ar: "حقيبة يومية صغيرة" },
      category: "fashion-accessories",
      subcategory: "fashion-accessories-bags",
      priceUSD: 32,
      sample: true,
      image: "assets/product-placeholder.svg",
      gallery: ["assets/product-placeholder.svg"],
      alt: {
        en: "Replaceable illustration for a sample fashion accessory",
        ar: "رسم مؤقت قابل للاستبدال لإكسسوار أزياء تجريبي"
      },
      description: {
        en: "Illustrative catalog placeholder only. Product identity, details, price and availability have not been confirmed.",
        ar: "مثال توضيحي للكتالوج فقط. لم يتم تأكيد هوية المنتج أو تفاصيله أو سعره أو توفره."
      },
      specifications: {
        en: "[Confirm materials, dimensions, fit and country of origin.]",
        ar: "[أكد المواد والأبعاد والمقاس وبلد المنشأ.]"
      },
      care: {
        en: "[Add verified care instructions, if applicable.]",
        ar: "[أضف تعليمات العناية المؤكدة، إن وجدت.]"
      },
      variants: {
        label: { en: "Size (sample options)", ar: "المقاس (خيارات تجريبية)" },
        options: ["S · sample", "M · sample", "L · sample", "XL · sample"]
      }
    },
    {
      id: "sample-tech-accessory",
      slug: "sample-tech-accessory",
      name: { en: "Cable & Device Organizer", ar: "منظم للكابلات والأجهزة" },
      category: "electronics-tech",
      subcategory: "electronics-tech-charging",
      priceUSD: 16,
      sample: true,
      image: "assets/product-placeholder.svg",
      gallery: ["assets/product-placeholder.svg"],
      alt: {
        en: "Replaceable illustration for a sample technology accessory",
        ar: "رسم مؤقت قابل للاستبدال لإكسسوار تقني تجريبي"
      },
      description: {
        en: "Illustrative catalog placeholder only. Compatibility, specifications, price and availability have not been confirmed.",
        ar: "مثال توضيحي للكتالوج فقط. لم يتم تأكيد التوافق أو المواصفات أو السعر أو التوفر."
      },
      specifications: {
        en: "[Confirm compatibility, technical specifications and applicable safety requirements.]",
        ar: "[أكد التوافق والمواصفات الفنية ومتطلبات السلامة ذات الصلة.]"
      },
      care: {
        en: "[Add verified care instructions, if applicable.]",
        ar: "[أضف تعليمات العناية المؤكدة، إن وجدت.]"
      },
      variants: {
        label: { en: "Size (sample options)", ar: "المقاس (خيارات تجريبية)" },
        options: ["M · sample", "L · sample", "XL · sample"]
      }
    },
    {
      id: "sample-beauty-accessory",
      slug: "sample-beauty-accessory",
      name: { en: "Personal Care Accessory", ar: "إكسسوار للعناية الشخصية" },
      category: "beauty-personal-care",
      subcategory: "beauty-personal-care-grooming",
      priceUSD: 18,
      sample: true,
      image: "assets/product-placeholder.svg",
      gallery: ["assets/product-placeholder.svg"],
      alt: {
        en: "Replaceable illustration for a sample personal care accessory",
        ar: "رسم مؤقت قابل للاستبدال لإكسسوار عناية شخصية تجريبي"
      },
      description: {
        en: "Illustrative catalog placeholder only. No skincare or wellness claims are made. Confirm product identity and applicable requirements before publication.",
        ar: "مثال توضيحي للكتالوج فقط. لا توجد ادعاءات عن العناية بالبشرة أو الصحة. أكد هوية المنتج والمتطلبات ذات الصلة قبل النشر."
      },
      specifications: {
        en: "[Confirm ingredients or materials, size, manufacturer and required compliance information.]",
        ar: "[أكد المكونات أو المواد والحجم والشركة المصنعة ومعلومات الامتثال المطلوبة.]"
      },
      care: {
        en: "[Add verified usage and storage guidance if applicable.]",
        ar: "[أضف إرشادات الاستخدام والتخزين المؤكدة إن وجدت.]"
      },
      variants: null
    }
  ],
  pages: {
    about: {
      title: { en: "About HIMALOOM", ar: "نبذة عن HIMALOOM" },
      intro: {
        en: "A storefront with room to grow.",
        ar: "متجر لديه مساحة للنمو."
      },
      paragraphs: [
        {
          en: "HIMALOOM is shaping an online home for its evolving product range. This flexible storefront keeps discovery simple while the right categories and products take shape.",
          ar: "تعمل HIMALOOM على بناء مساحة إلكترونية لمجموعة منتجاتها المتطورة. يحافظ هذا المتجر المرن على سهولة التصفح بينما تتضح الفئات والمنتجات المناسبة."
        },
        {
          en: "The products currently shown here are preview entries, not a confirmed catalog. Product facts, availability, prices and policies should be reviewed and replaced before launch.",
          ar: "المنتجات المعروضة هنا أمثلة للمعاينة وليست قائمة مؤكدة. يجب مراجعة معلومات المنتجات والتوفر والأسعار والسياسات واستبدالها قبل الإطلاق."
        }
      ]
    },
    faq: {
      title: { en: "Frequently asked questions", ar: "الأسئلة الشائعة" },
      intro: {
        en: "Helpful answers will live here. Replace each placeholder with confirmed store information.",
        ar: "ستجد هنا إجابات مفيدة. استبدل كل عنصر مؤقت بمعلومات مؤكدة عن المتجر."
      },
      items: [
        {
          question: { en: "Where does HIMALOOM ship?", ar: "إلى أين تشحن HIMALOOM؟" },
          answer: {
            en: "[Confirm the countries and regions HIMALOOM can serve. Do not promise delivery to a destination until rates and logistics are configured.]",
            ar: "[أكد البلدان والمناطق التي يمكن لـ HIMALOOM خدمتها. لا تعد بالتوصيل إلى وجهة قبل إعداد الأسعار والخدمات اللوجستية.]"
          }
        },
        {
          question: { en: "How long will delivery take?", ar: "كم يستغرق التوصيل؟" },
          answer: {
            en: "[Add realistic delivery estimates by destination, including processing time and any customs delays.]",
            ar: "[أضف مواعيد توصيل واقعية حسب الوجهة، بما يشمل وقت المعالجة وأي تأخير جمركي.]"
          }
        },
        {
          question: { en: "What payment methods are available?", ar: "ما طرق الدفع المتاحة؟" },
          answer: {
            en: "[List only payment methods enabled with the selected payment provider and appropriate for the shopper's region.]",
            ar: "[أدرج فقط طرق الدفع المفعلة مع مزود الدفع والمناسبة لمنطقة المتسوق.]"
          }
        },
        {
          question: { en: "What is the returns policy?", ar: "ما سياسة الإرجاع؟" },
          answer: {
            en: "[Publish the confirmed return window, eligibility, process, costs and refund timing, consistent with local law.]",
            ar: "[انشر مدة الإرجاع وشروط الأهلية والإجراءات والتكاليف وموعد استرداد المبلغ المؤكدة والمتوافقة مع القوانين المحلية.]"
          }
        },
        {
          question: { en: "Are the products shown available to buy?", ar: "هل المنتجات المعروضة متاحة للشراء؟" },
          answer: {
            en: "No purchase is available in this storefront preview. Every listing is an editable sample and its stock status is unconfirmed.",
            ar: "الشراء غير متاح في معاينة المتجر هذه. كل قائمة نموذج قابل للتعديل وحالة مخزونها غير مؤكدة."
          }
        }
      ]
    },
    contact: {
      title: { en: "Contact HIMALOOM", ar: "تواصل مع HIMALOOM" },
      intro: {
        en: "Add your confirmed customer-care details before launch.",
        ar: "أضف بيانات خدمة العملاء المؤكدة قبل الإطلاق."
      },
      emailLabel: { en: "Customer support email", ar: "البريد الإلكتروني لخدمة العملاء" },
      emailValue: "[Add confirmed support email]",
      responseTime: {
        en: "[Add support hours, time zone and expected response time.]",
        ar: "[أضف ساعات الدعم والمنطقة الزمنية ووقت الاستجابة المتوقع.]"
      }
    },
    shipping: {
      title: { en: "Shipping & delivery", ar: "الشحن والتوصيل" },
      intro: {
        en: "Destination availability, shipping charges and delivery estimates have not been confirmed.",
        ar: "لم يتم تأكيد توفر الوجهات أو رسوم الشحن أو مواعيد التوصيل."
      },
      sections: [
        {
          title: { en: "Destinations", ar: "الوجهات" },
          body: {
            en: "[Confirm supported countries and any excluded regions. Review this list against your carrier and fulfillment setup.]",
            ar: "[أكد البلدان المدعومة وأي مناطق مستثناة. راجع هذه القائمة مع إعدادات شركة الشحن والتنفيذ.]"
          }
        },
        {
          title: { en: "Charges & delivery estimates", ar: "الرسوم ومواعيد التوصيل" },
          body: {
            en: "[Add shipping charges, free-shipping thresholds if any, dispatch times and realistic delivery windows for each destination.]",
            ar: "[أضف رسوم الشحن وحدود الشحن المجاني إن وجدت وأوقات الإرسال ومواعيد توصيل واقعية لكل وجهة.]"
          }
        },
        {
          title: { en: "Taxes & import duties", ar: "الضرائب ورسوم الاستيراد" },
          body: {
            en: "[Explain which taxes are collected at checkout and whether import duties may be payable on delivery. Confirm arrangements separately for the UK, US, Australia, UAE and other markets.]",
            ar: "[وضح الضرائب التي يتم تحصيلها عند الدفع وما إذا كانت رسوم الاستيراد مستحقة عند التسليم. أكد الترتيبات بشكل منفصل للمملكة المتحدة والولايات المتحدة وأستراليا والإمارات والأسواق الأخرى.]"
          }
        }
      ]
    },
    returns: {
      title: { en: "Returns & refunds", ar: "الإرجاع واسترداد الأموال" },
      intro: {
        en: "Return terms are not confirmed. Replace this outline with the approved policy before taking orders.",
        ar: "لم يتم تأكيد شروط الإرجاع. استبدل هذا المخطط بالسياسة المعتمدة قبل استقبال الطلبات."
      },
      sections: [
        {
          title: { en: "What to confirm", ar: "ما يجب تأكيده" },
          body: {
            en: "[Set the return period, eligible and excluded items, item condition, return authorization process, return address, who pays return postage, exchange availability and refund timing. Check consumer rights in every market you serve.]",
            ar: "[حدد مدة الإرجاع والمنتجات المؤهلة والمستثناة وحالة المنتج وإجراءات الموافقة وعنوان الإرجاع ومن يتحمل تكلفة الإعادة وتوفر الاستبدال وموعد استرداد الأموال. راجع حقوق المستهلك في كل سوق تخدمه.]"
          }
        }
      ]
    },
    privacy: {
      title: { en: "Privacy policy", ar: "سياسة الخصوصية" },
      intro: {
        en: "This outline is not a legal privacy notice. Publish a policy that reflects the data and services actually used by HIMALOOM.",
        ar: "هذا المخطط ليس إشعار خصوصية قانونياً. انشر سياسة تعكس البيانات والخدمات التي تستخدمها HIMALOOM فعلياً."
      },
      sections: [
        {
          title: { en: "Information to include", ar: "المعلومات المطلوب تضمينها" },
          body: {
            en: "[Identify the legal business, personal data collected, purposes and lawful bases, processors and international transfers, retention periods, cookies/analytics, customer rights by jurisdiction, security approach and a privacy contact. Update this after selecting ecommerce, payment, email and analytics providers.]",
            ar: "[حدد الكيان القانوني والبيانات الشخصية التي يتم جمعها وأغراضها وأسسها القانونية ومعالجي البيانات والتحويلات الدولية وفترات الاحتفاظ وملفات تعريف الارتباط والتحليلات وحقوق العملاء حسب الاختصاص القضائي وإجراءات الأمان ووسيلة التواصل بشأن الخصوصية. حدّثها بعد اختيار مزودي التجارة والدفع والبريد والتحليلات.]"
          }
        }
      ]
    },
    terms: {
      title: { en: "Terms of service", ar: "شروط الخدمة" },
      intro: {
        en: "This outline is not legal advice. Have final terms reviewed for the markets where HIMALOOM operates.",
        ar: "هذا المخطط ليس استشارة قانونية. اطلب مراجعة الشروط النهائية للأسواق التي تعمل فيها HIMALOOM."
      },
      sections: [
        {
          title: { en: "Information to confirm", ar: "المعلومات المطلوب تأكيدها" },
          body: {
            en: "[Add the legal seller name and address, customer eligibility, product and pricing terms, order acceptance and cancellation, payment, shipping, returns, intellectual property, liability, governing law, dispute process and required statutory rights. Check all provisions with qualified counsel.]",
            ar: "[أضف الاسم والعنوان القانونيين للبائع وأهلية العملاء وشروط المنتجات والأسعار وقبول الطلبات وإلغائها والدفع والشحن والإرجاع والملكية الفكرية والمسؤولية والقانون الحاكم وتسوية النزاعات والحقوق النظامية المطلوبة. راجع الأحكام مع مستشار مؤهل.]"
          }
        }
      ]
    }
  }
};
