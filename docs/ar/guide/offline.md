# النسخة دون اتصال (PKG + UnPlugged)

تضع النسخة دون اتصال حزمة `InstallAssistant.pkg` الرسمية من Apple كما هي في قسم البيانات على قرص USB، **دون أي تحويل للصيغة**. وبعد الإقلاع إلى Recovery، يفكّ سكربت UnPlugged ضغطها ويثبّتها في الموقع، دون الحاجة إلى شبكة طوال العملية.

## المبدأ

- لا يمكن الإقلاع من `InstallAssistant.pkg` نفسه، فهو مجرد حزمة تثبيت.
- يُقسَّم قرص USB إلى قسمين: FAT32 لبيئة الإقلاع والاستعادة من OpenCore، وExFAT لحزمة PKG والسكربتات.
- شغّل [UnPlugged](https://github.com/corpnewt/UnPlugged) داخل Recovery، ونفّذ `pkgutil --expand-full` لاستخراج `Install macOS.app`، ثم ابدأ المثبّت الرسمي.

## بنية الوسائط

```
U 盘
├─ 分区 1：FAT32，约 2GB（卷标 OPENCORE）
│  ├─ EFI/
│  └─ com.apple.recovery.boot/
│     ├─ BaseSystem.dmg
│     └─ BaseSystem.chunklist
└─ 分区 2：ExFAT，剩余空间（卷标 UNPLUGGED）
   ├─ InstallAssistant.pkg
   └─ UnPlugged.command
```

## السعة وقواعد الاقتران

| الإصدار | قرص USB | Recovery للإقلاع |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | Recovery من النسخة نفسها |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | `BaseSystem.dmg` من **Monterey** |

- يجب أن يكون Recovery وPKG من **الإصدار الرئيسي نفسه** (يكفي تطابق الإصدار الرئيسي، ويمكن اختلاف إصدار التصحيح).
- لا تستطيع إصدارات Recovery الجديدة (14 فما بعد) تركيب FAT32/ExFAT، لذا يجب وضع صورة استعادة Monterey في `com.apple.recovery.boot`، مع استخدام PKG الخاص بالإصدار المطلوب تثبيته.
- يجب أن يكون حجم وحدة التخصيص (cluster) في ExFAT ≤ 1024KB، وإلا فشل تركيب Recovery.

## استخدام QuickEFI

1. إدارة الصور → تنزيل الصور → وسّع الإصدار الرئيسي → «حزمة التثبيت دون اتصال (PKG)»، وانتظر اكتمال التنزيل.
2. تنتقل الصفحة تلقائيًا إلى «كتابة الصورة»؛ في «قرص التثبيت دون اتصال (كتابة PKG كما هي)» اختر قرص USB ومجلد `EFI` الموجود لـ OpenCore، ثم انقر «إنشاء قرص تثبيت بقسمين». استخدم مجلد EFI الذي أنشأه QuickEFI وفق إعدادات الجهاز.
3. ينفّذ البرنامج بالترتيب: إعادة بناء GPT بقسمين → كتابة `EFI` على FAT32 → تنزيل `com.apple.recovery.boot` وكتابته → نسخ PKG إلى قسم ExFAT. وبدءًا من 14 Sonoma فما بعد، يتحوّل تلقائيًا إلى Recovery من Monterey.
4. نزّل `UnPlugged.command` من [UnPlugged](https://github.com/corpnewt/UnPlugged)، وانسخه إلى جذر قسم ExFAT (لا يجلب البرنامج هذا السكربت عبر الشبكة).
5. أقلع من قرص USB → OpenCore → macOS Base System → امسح القرص الهدف في «أدوات القرص» (APFS / GUID) → ثم نفّذ في Terminal:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. اختر `Fully expand InstallAssistant.pkg`، ثم اختر وحدة التخزين الهدف، وأكّد بـ `y`، وانتظر بدء المثبّت.

## يدويًا (Windows)

```bat
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary size=2048
format fs=fat32 quick label=OPENCORE
assign letter=E
create partition primary
format fs=exfat quick label=UNPLUGGED unit=1024
assign letter=F
exit
```

ثم:

1. انسخ `EFI` و`com.apple.recovery.boot` (مع `BaseSystem.dmg` / `.chunklist`) إلى `E:\`.
2. انسخ `InstallAssistant.pkg` و`UnPlugged.command` إلى `F:\`.
3. أخرج قرص USB بأمان (تأكّد من كتابة الذاكرة المؤقتة).

::: warning مزالق شائعة
- نسيان `BaseSystem.chunklist` → لا يظهر خيار الإقلاع.
- استخدام الحجم الافتراضي 4096KB لوحدة تخصيص ExFAT → لا يظهر قسم البيانات في Recovery.
- استخدام Recovery من الإصدار نفسه مع 14+ → لا يمكن تركيب قسم البيانات بعد الدخول إلى Recovery، ولا يظهر `UNPLUGGED` تحت `/Volumes`.
:::
