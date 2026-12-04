# Versão offline (PKG + UnPlugged)

A versão offline coloca o `InstallAssistant.pkg` oficial da Apple como está na partição de dados do pendrive, **sem nenhuma conversão de formato**. Depois de inicializar no Recovery, o script UnPlugged descompacta e instala na hora, sem precisar de rede em momento algum.

## Como funciona

- O `InstallAssistant.pkg` não inicializa sozinho, é apenas um pacote de instalação.
- O pendrive é dividido em duas partições: a FAT32 guarda o boot do OpenCore e o ambiente de recuperação, a ExFAT guarda o PKG e os scripts.
- No Recovery, execute o [UnPlugged](https://github.com/corpnewt/UnPlugged) com `pkgutil --expand-full` para extrair o `Install macOS.app` e então inicie o instalador oficial.

## Estrutura da mídia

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

## Capacidade e regras de pareamento

| Versão | Pendrive | Recovery de boot |
| --- | --- | --- |
| 10.13 ~ 13 | 16GB | Recovery da mesma versão |
| 14 Sonoma / 15 Sequoia / 26 Tahoe | 32GB | **`BaseSystem.dmg` do Monterey** |

- O Recovery e o PKG precisam ser da **mesma versão principal** (basta a versão principal coincidir; as versões de atualização podem ser diferentes).
- Os Recovery novos do 14 em diante não montam FAT32/ExFAT, então o `com.apple.recovery.boot` precisa conter a imagem de recuperação do Monterey, e o PKG deve ser da versão que você quer instalar.
- O tamanho de cluster do ExFAT precisa ser ≤ 1024KB, senão a montagem no Recovery falha.

## Usando o QuickEFI

1. Gerenciamento de imagens → Download de imagens → expanda a versão principal → “Pacote de instalação offline (PKG)” e aguarde o download terminar.
2. A página passa automaticamente para “Gravação de imagem”; em “Disco de instalação offline (PKG gravado como está)”, escolha o pendrive e o diretório `EFI` do OpenCore já existente e clique em “Criar disco de instalação com duas partições”. Use o diretório EFI gerado pelo QuickEFI conforme a configuração desta máquina.
3. O programa faz na sequência: recria o GPT com duas partições → grava o `EFI` na FAT32 → baixa e grava o `com.apple.recovery.boot` → copia o PKG para a partição ExFAT. Do 14 Sonoma em diante, ele troca automaticamente para o Recovery do Monterey.
4. Baixe o `UnPlugged.command` do [UnPlugged](https://github.com/corpnewt/UnPlugged) e copie para a raiz da partição ExFAT (o programa não baixa esse script pela rede).
5. Na inicialização, escolha o pendrive → OpenCore → macOS Base System → apague o disco de destino com o Utilitário de Disco (APFS / GUID) → execute no Terminal:

```bash
cd /Volumes/UNPLUGGED
bash UnPlugged.command
```

6. Escolha `Fully expand InstallAssistant.pkg`, selecione o volume de destino, confirme com `y` e aguarde o instalador iniciar.

## Manual (Windows)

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

Depois:

1. Copie o `EFI` e o `com.apple.recovery.boot` (com `BaseSystem.dmg` / `.chunklist`) para `E:\`.
2. Copie o `InstallAssistant.pkg` e o `UnPlugged.command` para `F:\`.
3. Remova o pendrive com segurança (garanta que o cache foi gravado).

::: warning Armadilhas comuns
- Esqueceu o `BaseSystem.chunklist` → a entrada de boot não aparece.
- A ExFAT ficou com o cluster padrão de 4096KB → a partição de dados não aparece no Recovery.
- O 14+ usou o Recovery da mesma versão → depois de entrar no Recovery, a partição de dados não monta e o `UNPLUGGED` não aparece em `/Volumes`.
:::
