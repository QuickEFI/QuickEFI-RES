# تحويل الصيغة (DMG / ISO / CDR)

::: tip اقرأ هذه الجملة أولًا
**إنشاء وسائط تثبيت على قرص USB لا يتطلب التحويل.** في النسخة دون اتصال ضع PKG مباشرة في قسم البيانات (انظر [النسخة دون اتصال](/ar/guide/offline)).
التحويل من PKG إلى DMG/ISO مطلوب فقط للأجهزة الافتراضية (VMware / Parallels / QEMU).
:::

## سلسلة التحويل

```
InstallAssistant.pkg
        │  pkgutil --expand-full（macOS）
        │  PKG2DMG（Linux）
        ▼
Install macOS.app  ──hdiutil create──▶  .dmg
        │  dmg2img / hdiutil convert
        ▼
      .iso（本质是 raw 光盘映像）
        │  改后缀
        ▼
      .cdr（与 ISO 完全相同，仅扩展名不同）
```

## macOS (الأبسط)

```bash
# 1. 解包（约需 25GB 空闲）
pkgutil --expand-full InstallAssistant.pkg expanded

# 2. 找到 app
APP=$(find expanded -maxdepth 2 -name "Install macOS*.app" | head -1)

# 3. 生成 DMG
hdiutil create -volname "Install macOS" -srcfolder "$APP" -ov -format UDZO "${APP%.app}.dmg"

# 4. 转 ISO / CDR
hdiutil convert "${APP%.app}.dmg" -format UDTO -o "${APP%.app}.cdr"
mv "${APP%.app}.cdr" "${APP%.app}.iso"   # 需要 ISO 时
```

يمكنك أيضًا استخدام السكربتات:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

يُفضّل على Linux استخدام الأدوات الجاهزة بدل تكوين صورة HFS+ يدويًا:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

بعد إنشاء DMG حوّله إلى ISO:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning قيود
- يدعم PKG2DMG نظام Linux فقط، ولا يعمل أصليًا على Windows (ولن يوفّر QuickEFI مدخل تحويل على Windows).
- يبلغ استهلاك القرص ذروته أثناء التحويل عند نحو `PKG + DMG + ISO ≈ 45GB`.
- تُستخدم صورة DMG/ISO الناتجة في الأجهزة الافتراضية؛ ولا يزال يُنصح باستخدام حل النسخة عبر الإنترنت / دون اتصال عند الكتابة على قرص USB.
:::
