# CSS Kararlari

## 1. Breakpoint Secimi
- **Neden 640px ve 1024px sectim?**: Icerigin sikistigi ve okunabilirligin dustugu noktalari baz aldim. 640px tabletler, 1024px ise yatay tablet ve masaustu ekranlari icin standart ve guvenilir kirilim noktalaridir.

## 2. Layout Tercihleri
- **Header icin neden Flexbox sectim?**: Logoyu ve menuyu ayni eksende yatay hizalamak ve mobilde alt alta yigmak icin tek boyutlu Flexbox en uygun aracti.
- **Proje kartlari icin neden Grid sectim?**: Kartlarin hem satir hem de sutun olarak duzenli bir izgara yapisinda durmasi gerekiyordu, bu iki boyutlu duzen icin Grid ideal.
- **auto-fit mi auto-fill mi kullandim, neden?**: `auto-fit` kullandim cunku bos sutun kalmasi yerine kartlarin mevcut alani esnek bir sekilde doldurmasini istedim.

## 3. Design Tokens
- **Hangi renk paletini sectim ve neden?**: Okunabilirligi yuksek tutmak icin acik gri yuzey renkleri ve on plana cikmasi gereken yerlerde guven veren mavi tonlarini (primary) sectim.
- **Spacing skalasini nasil belirledim?**: Tutarlilik icin 4px (0.25rem) ve katlarina dayanan (8, 16, 24, 32px) standart bir bosluk skalasi olusturdum.
- **Fluid typography icin clamp degerlerini nasil ayarladim?**: Ekran kuculdugunde yazilarin cok ufalmamasini (min deger), buyudugunde ise cok patlamamasini (max deger) saglamak adina aradaki gecisi `vw` (viewport width) ile dinamiklestirdim.

## 4. Responsive Stratejiler
- **Mobile-first yaklasimini nasil uyguladim?**: Varsayilan CSS kodlarini direkt mobil icin yazdim. Sadece ekran buyudugunde devreye girecek kurallari `@media (min-width: ...)` icine ekledim.
- **Gorsel boyutlari nasil yonettim?**: Konteynerdan tasmamalari icin `max-width: 100%` ve oranlarin bozulmamasi icin `object-fit: cover` kullandim.