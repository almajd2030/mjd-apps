# MJD UI — مكتبة الواجهة المشتركة

ملفين في جذر الريبو: `ui.css` (توكنز + كومبوننتس) و`ui.js` (أيقونات + أرقام عربية + حركة + راوتر).
أي تطبيق يستخدمها بسطرين:

```html
<link rel="stylesheet" href="ui.css">
<script src="ui.js"></script>
```

## الاستخدام الأدنى

```html
<script>
UI.shell({
  brand:{name:'مركز المجد', sub:'تدريب وتنمية مهارات · طنطا', go:'home', mark:'م'},
  actions:[{ic:'search', label:'بحث', go:'glossary'}],
  nav:[{go:'home', ic:'home', label:'الرئيسية'}, {go:'sections', ic:'grid', label:'الأقسام'}],
  boot:{name:'مركز المجد', mark:'م'}          // شاشة إقلاع (اختياري)
});

const views={};
views.home=(el)=>{ el.innerHTML='<h1>أهلًا</h1>'; };

UI.start({
  views, def:'home',
  depths:{home:0, sections:1},                 // للتحكم في اتجاه انتقال الشاشات
  subtitles:{home:'الرئيسية', sections:'الأقسام'}
});
</script>
```

`UI.shell` بيبني: شريط علوي (براند + أزرار) + `#view` + ناف بار بمؤشر متحرك + sheet + toast + طبقات الخلفية (aurora / noise / grid) + شريط تقدّم. مش محتاج تكتب أي HTML.

## المتغيرات العامة (بعد تحميل ui.js)

| الاسم | الوظيفة |
|---|---|
| `IC(name, size)` | أيقونة SVG. الأسماء: `home grid tools edit phone search book calc bulb chev chevR pin mail chat check copy share moon clock compass star refresh x plus minus ext users gear trash layers heart filter info award sparkle play sound mosque globe calendar list quote fire` |
| `ar(n)` / `UI.unar(s)` | أرقام عربية ٠١٢٣ ↔ لاتينية |
| `esc(s)` | تهريب HTML |
| `store.get/set/del` | تخزين محلي (`mjd.*`) |
| `toast(msg)` | رسالة قصيرة |
| `copyText(txt)` / `shareIt({title,text,url})` / `openExt(url)` | نسخ / مشاركة / فتح خارجي |
| `relTime(iso)` / `UI.todayAr()` / `UI.hijri()` | تواريخ عربية |
| `countUp(el, to)` | عدّاد متحرك |
| `openSheet(html)` / `closeSheet()` | لوحة سفلية |
| `go(route)` / `UI.render()` | تنقل / إعادة رسم |
| `$` `$$` | querySelector مختصرة |

## الكومبوننتس (classes في ui.css)

`hero` · `stats` + `stat` · `qgrid` + `q` · `sect-h` · `sec` (+ `sec-head`, `sec-ic`) · `card` (`accent`, `plain`, `tap`) · `li` + `list` · `btn` (`ghost`, `purple`, `sm`, `block`) · `chip` (+ `chips` فلتر) · `search` · `field` (+ `input-wrap`, `hint`) · `steps` + `step` · `tip` · `note` · `empty` · `skeleton` · `term` · `ring` · `gal` + `g` · `voice` · `cb` · `req` · `badge-st` · `msg-prev` · `grid2` `grid3` · `divider`

## الحركة

- `.stagger` على أي حاوية: أولادها بيدخلوا بالتتابع (المكتبة بتظبط `--i` أوتوماتيك).
- `.reveal` على أي عنصر: بيظهر عند السكرول.
- الكروت والـ`.sec` والـ`.hero` بتاخد وهج بيتحرك مع المؤشر تلقائي.
- الأزرار بتاخد ripple عند اللمس، والناف بار مؤشره بيتحرك لوحده.
- كل الحركة بتتقفل لو الجهاز مفعّل `prefers-reduced-motion`.

## التوكنز

الألوان والخطوط والأنصاف والحركة كلها في `:root` أول `ui.css`:
`--bg --bg-2 --ink --dim --cyan --purple --violet --glass --line --r-lg --pad --nav-h --ff-display --ff-body --e-out --t --sh-1 --sh-2`

الخطوط بتيجي من Google Fonts (Tajawal للعناوين + IBM Plex Sans Arabic للنص) — لازم تحمّلها في `<head>` بتاع التطبيق.

## نقل تطبيق قديم للمكتبة

1. شيل الـ`<style>` القديم واستبدله بـ`<link rel="stylesheet" href="ui.css">`.
2. استبدل الرندر/الراوتر القديم بـ`UI.shell` + `UI.start` (زي المثال فوق).
3. الأسماء القديمة اللي بتتغير: `.top` → `.topbar`، `.top-logo` → `.mark`، `.top-txt` → `.brand-txt`، `.screen` → `.view`، `.hero` زي ما هو، `.chip` زي ما هو، `.sec-ic` زي ما هو.
4. شيل الدوال المشتركة القديمة (`$`, `$$`, `esc`, `ar`, `toast`, `store`, `IC`) — بقت في المكتبة.
