const translations = {
  en: {
    navStory:"Story",navMenu:"Menu",navSake:"Sake",navVisit:"Visit",reserve:"Reserve",
    eyebrow:"RIVER VALLEY · SINGAPORE",heroCopy:"A tiny door. A warm counter. A night of Japanese food, sake and a little disco.",
    exploreMenu:"Explore menu",bookTable:"Book a table",storyEyebrow:"THE HIDDEN DOOR",storyTitle:"A little place with a big personality.",
    storyText:"Step through the tiny entrance and find an intimate Japanese bar built around an open kitchen and a U-shaped counter. Come for carefully selected sake and izakaya favourites; stay for the late-night lights.",
    statReviews:"Google reviews",statSeats:"approx. intimate seats",statHours:"PM · Mon–Sat",menuEyebrow:"FROM THE KITCHEN",menuTitle:"Izakaya, with a twist.",askMenu:"Ask about tonight's menu →",
    menuNote:"Menu items and availability change. Please confirm current offerings with the restaurant.",
    sakeEyebrow:"THE SAKE BAR",sakeTitle:"Tell us what you like. We'll pour from there.",
    sakeText:"Light, floral, dry, rich, warm or chilled — the sake list is part of the experience. Ask the bar for a recommendation to match your food and mood.",
    visitEyebrow:"FIND THE DOOR",visitTitle:"UE Square · River Valley"
  },
  ja: {
    navStory:"物語",navMenu:"お品書き",navSake:"日本酒",navVisit:"アクセス",reserve:"予約",
    eyebrow:"リバーバレー · シンガポール",heroCopy:"小さな扉の向こうに、温かなカウンター。日本料理と日本酒、そして少しのディスコ。",
    exploreMenu:"お品書きを見る",bookTable:"席を予約する",storyEyebrow:"隠れ家の入口",storyTitle:"小さな空間、大きな個性。",
    storyText:"小さな入口をくぐると、オープンキッチンとU字カウンターの親密な日本酒バー。こだわりの日本酒と居酒屋料理、夜の光をお楽しみください。",
    statReviews:"Google クチコミ",statSeats:"小さな店内",statHours:"17:00–22:30 · 月–土",menuEyebrow:"厨房から",menuTitle:"ひと味違う居酒屋。",askMenu:"今夜のお品書きを聞く →",
    menuNote:"料理内容や提供状況は変更される場合があります。最新情報は店舗へご確認ください。",
    sakeEyebrow:"日本酒バー",sakeTitle:"好みを教えてください。そこから一杯を。",
    sakeText:"軽やか、華やか、辛口、濃醇、燗、冷や。料理と気分に合わせて、スタッフがおすすめをご案内します。",
    visitEyebrow:"入口を探す",visitTitle:"UE Square · River Valley"
  },
  zh: {
    navStory:"关于",navMenu:"菜单",navSake:"日本酒",navVisit:"地址",reserve:"预约",
    eyebrow:"新加坡 · River Valley",heroCopy:"一扇小门，一张温暖的吧台，一晚日本料理、日本酒与一点迪斯科。",
    exploreMenu:"查看菜单",bookTable:"预约座位",storyEyebrow:"隐藏的小门",storyTitle:"空间不大，个性很大。",
    storyText:"穿过低调的小门，里面是一间围绕开放式厨房与U形吧台打造的日式酒吧。来喝精选日本酒、吃居酒屋料理，也留下来感受夜晚的灯光。",
    statReviews:"Google 评价",statSeats:"私密座位",statHours:"17:00–22:30 · 周一至周六",menuEyebrow:"厨房出品",menuTitle:"不一样的居酒屋。",askMenu:"询问今晚菜单 →",
    menuNote:"菜品和供应情况可能变化，请以店内最新信息为准。",
    sakeEyebrow:"日本酒吧",sakeTitle:"告诉我们你的口味，我们来为你选酒。",
    sakeText:"清爽、花香、辛口、浓郁、温饮或冰饮——日本酒本身就是体验的一部分。告诉吧台你的喜好，让我们为料理和心情搭配一杯。",
    visitEyebrow:"寻找这扇门",visitTitle:"UE Square · River Valley"
  }
};
const lang = document.getElementById("lang");
function applyLang(code){
  document.documentElement.lang = code === "ja" ? "ja" : code === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[code][key]) el.textContent = translations[code][key];
  });
  localStorage.setItem("mobomoga-lang", code);
}
lang.addEventListener("change", e=>applyLang(e.target.value));
const saved = localStorage.getItem("mobomoga-lang") || "en";
lang.value = saved; applyLang(saved);
