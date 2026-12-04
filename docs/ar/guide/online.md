# النسخة عبر الإنترنت (REC)

تكتب النسخة عبر الإنترنت بيئة الاستعادة فقط على قرص USB، ثم تنزّل نظام macOS نفسه عبر الشبكة أثناء التثبيت، لذا تكون المساحة المستخدمة على قرص USB صغيرة (نحو 700MB~1GB).

## بنية الوسائط

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## استخدام QuickEFI

1. إدارة الصور → تنزيل الصور → وسّع الإصدار الرئيسي المطلوب → انقر «الاستعادة عبر الإنترنت (REC)».
2. يستدعي البرنامج `macrecovery.py` المضمّن في OpenCore لتنزيل `BaseSystem.dmg` / `.chunklist`، ثم ينتقل تلقائيًا إلى «كتابة الصورة» بعد الانتهاء.
3. في «استعادة REC» اختر ESP على قرص USB أو أي قسم FAT32، ثم انقر «كتابة REC إلى القسم» (دون تهيئة).
4. انتقل إلى صفحة «إنشاء الإقلاع» واكتب ملف EFI الناتج وفق إعدادات الجهاز على ESP للقرص نفسه.

## يدويًا (Windows)

```bat
:: 1. 准备 U 盘（管理员）
diskpart
list disk
select disk 1
clean
convert gpt
create partition primary
format fs=fat32 quick
assign letter=E
exit

:: 2. 下载恢复镜像（需 Python）
python macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

انسخ مجلد `com.apple.recovery.boot` الناتج كاملًا إلى `E:\`، ثم انسخ مجلد EFI إلى `E:\EFI`.

## board-id لكل إصدار

| الإصدار | board-id | MLB |
| --- | --- | --- |
| Lion 10.7 | `Mac-2E6FAB96566FE58C` | `00000000000F25Y00` |
| Mountain Lion 10.8 | `Mac-7DF2A3B5E5D671ED` | `00000000000F65100` |
| Mavericks 10.9 | `Mac-F60DEB81FF30ACF6` | `00000000000FNN100` |
| Yosemite 10.10 | `Mac-E43C1C25D4880AD6` | `00000000000GDVW00` |
| El Capitan 10.11 | `Mac-FFE5EF870D7BA81A` | `00000000000GQRX00` |
| Sierra 10.12 | `Mac-77F17D7DA9285301` | `00000000000J0DX00` |
| High Sierra 10.13 | `Mac-7BA5B2D9E42DDD94` | `00000000000J80300` |
| Mojave 10.14 | `Mac-7BA5B2DFE22DDD8C` | `00000000000KXPG00` |
| Catalina 10.15 | `Mac-CFF7D910A743CAAF` | `00000000000PHCD00` |
| Big Sur 11 | `Mac-2BD1B31983FE1663` | `00000000000000000` |
| Monterey 12 | `Mac-E43C1C25D4880AD6` | `00000000000000000` |
| Ventura 13 | `Mac-B4831CEBD52A0C4C` | `00000000000000000` |
| Sonoma 14 | `Mac-827FAC58A8FDFA22` | `00000000000000000` |
| Sequoia 15 | `Mac-7BA5B2D9E42DDD94` | `00000000000000000` |
| Tahoe 26 | `Mac-CFF7D910A743CAAF` | `00000000000000000` + `-os latest` |

::: tip الإصدارات القديمة
غالبًا ما تعيد خدمة الاستعادة لإصدارات 10.7~10.12 نتيجة فارغة، وقد أوقفتها Apple تقريبًا؛ يُنصح باستخدام dmg دون اتصال مباشرة لهذه الإصدارات.
:::
