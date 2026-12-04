# Conversão de formato (DMG / ISO / CDR)

::: tip Leia isto primeiro
**Criar uma mídia de instalação em pendrive não exige conversão.** Na versão offline basta colocar o PKG na partição de dados (veja [Versão offline](/pt/guide/offline)).
Só máquinas virtuais (VMware / Parallels / QEMU) precisam transformar o PKG em DMG/ISO.
:::

## Cadeia de conversão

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

## macOS (o mais simples)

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

Você também pode usar os scripts:

```bash
./scripts/pkg2dmg.sh InstallAssistant.pkg out/
./scripts/dmg2iso.sh out/InstallAssistant.dmg out/InstallAssistant.iso
```

## Linux / WSL

No Linux, recomendamos usar ferramentas prontas e não montar uma imagem HFS+ na mão:

```bash
git clone https://github.com/Cdude1909/PKG2DMG --recursive --remote-submodules
cd PKG2DMG
sudo chmod +x pkg2dmg.sh
sudo ./pkg2dmg.sh          # 需要 Python 3.12+、16GB 空间
```

Depois de gerar o DMG, converta para ISO:

```bash
sudo apt install dmg2img
dmg2img InstallAssistant.dmg InstallAssistant.iso
cp InstallAssistant.iso InstallAssistant.cdr   # CDR = ISO 改名
```

::: warning Restrições
- O PKG2DMG só funciona no Linux; no Windows não roda nativamente (o QuickEFI também não oferece uma opção de conversão no Windows).
- O pico de uso de disco durante a conversão é de aproximadamente `PKG + DMG + ISO ≈ 45GB`.
- O DMG/ISO gerado serve para máquinas virtuais; para gravar o pendrive, ainda recomendamos as opções online / offline.
:::
