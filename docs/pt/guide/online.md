# Versão online (REC)

A versão online grava apenas o ambiente de recuperação no pendrive; o corpo do macOS é baixado pela rede durante a instalação, então o pendrive ocupa pouco espaço (cerca de 700 MB a 1 GB).

## Estrutura da mídia

```
U 盘（FAT32，单分区即可）
├─ EFI/                      OpenCore 引导
└─ com.apple.recovery.boot/
   ├─ BaseSystem.dmg
   └─ BaseSystem.chunklist
```

## Usando o QuickEFI

1. Gerenciamento de imagens → Download de imagens → expanda a versão principal correspondente → clique em “Recuperação online (REC)”.
2. O programa chama o `macrecovery.py` que vem com o OpenCore para baixar `BaseSystem.dmg` / `.chunklist` e, ao terminar, passa automaticamente para “Gravação de imagem”.
3. Em “Recuperação REC”, escolha o ESP do pendrive ou qualquer partição FAT32 e clique em “Gravar REC na partição” (sem formatar).
4. Na página “Geração de boot”, grave o EFI gerado conforme a configuração desta máquina no ESP do mesmo pendrive.

## Manual (Windows)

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

Copie o diretório `com.apple.recovery.boot` inteiro para `E:\` e depois copie o diretório EFI para `E:\EFI`.

## board-id de cada versão

| Versão | board-id | MLB |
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

::: tip Versões antigas
O serviço de recuperação do 10.7 ao 10.12 costuma retornar vazio e a Apple já o desativou quase por completo; para essas versões, recomendamos usar diretamente o dmg offline.
:::
