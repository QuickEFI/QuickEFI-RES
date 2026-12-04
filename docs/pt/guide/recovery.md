# Versão de restauração (R-Drive)

A versão de restauração é uma **imagem de disco do R-Drive Image** (`.rdr`) fornecida por sites de compartilhamento de terceiros, empacotada em volumes RAR. Ela sobrescreve o disco de destino inteiro, ou seja, é uma “restauração” e não uma “instalação”.

## Download

Procure a versão correspondente em [Download de recursos](/pt/downloads) e baixe os volumes um a um (`part1.rar`, `part2.rar`…). Os volumes precisam ficar no mesmo diretório.

## Extração

No Windows, extraia o primeiro volume com o 7-Zip ou o WinRAR para recuperar a imagem completa:

```bat
"C:\Program Files\7-Zip\7z.exe" x "macOS Tahoe 26.4 恢复版.part1.rar" -oD:\macos-rdr
```

## Gravação

1. Instale o R-Drive Image (o QuickEFI chama a linha de comando dele, `r-driveimagecl.exe`).
2. No QuickEFI, clique em “Versão de restauração (N volumes)”: o programa baixa todos os volumes, extrai o `.rdr` e passa automaticamente para a página “Gravação de imagem”.
3. Escolha o pendrive, confirme o número da partição de origem (o mais comum é `1:1`; use o R-Drive Image para abrir a imagem e conferir) e clique em “Iniciar gravação”.
4. Se você não tiver o R-Drive instalado, também pode executar manualmente:

```bat
"C:\Program Files\R-Drive Image\r-driveimagecl.exe" /a /o restore -s=1:1 -d=2 -a="D:\macos-rdr\xxx.rdr"
```

O `-d` é o número do disco físico de destino (veja com `diskpart` → `list disk`); **escolher errado apaga o disco inteiro**.

::: danger Atenção
- A versão de restauração sobrescreve todas as partições do disco de destino; faça backup dos dados antes.
- A variante “patch AVX2” substitui o kernel dentro da imagem de restauração e só é necessária em CPUs antigas (sem AVX2).
- Depois de extrair, o `.rdr` costuma ter mais de 10GB, então reserve pelo menos 20GB de espaço no disco.
:::
