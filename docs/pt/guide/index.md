# Guia de gravação

O QuickEFI divide a mídia de instalação do macOS em três tipos; escolher o tipo errado é a causa mais comum de falha.

| Tipo | Estrutura da mídia | Requer | Indicado para |
| --- | --- | --- | --- |
| [Versão online (REC)](/pt/guide/online) | Partição única FAT32: `EFI` + `com.apple.recovery.boot` | Ter internet na hora da instalação | Máquinas com placa de rede, para economizar espaço no pendrive |
| [Versão offline (PKG)](/pt/guide/offline) | Duas partições: FAT32 (boot) + ExFAT (PKG + UnPlugged) | Pendrive de 16 GB (Tahoe 32 GB) | Sem placa de rede, instalação offline |
| [Versão de restauração (R-Drive)](/pt/guide/recovery) | Gravação do `.rdr` no disco inteiro | R-Drive Image, volumes de 8 GB+ | Restauração do disco inteiro, com migração de dados |

::: warning Não confunda os três conceitos
- **O PKG não inicializa sozinho**: o `InstallAssistant.pkg` é apenas um pacote de instalação; ele precisa ficar na partição de dados para o UnPlugged descompactá-lo dentro do Recovery.
- **DMG/ISO não são obrigatórios para gravar**: só são necessários para máquinas virtuais, veja [Conversão de formato](/pt/guide/convert).
- **A versão de restauração não é um disco de instalação**: o `.rdr` é uma imagem de disco do R-Drive e sobrescreve todas as partições do disco de destino.
:::

## Pré-requisitos gerais

- Um EFI do OpenCore funcional (pode ser gerado pelo QuickEFI).
- No Windows é preciso permissão de administrador; particionar/gravar apaga o disco de destino.
- Do Sonoma (14) em diante, o Recovery não monta FAT32/ExFAT por padrão; a versão offline precisa ser inicializada com um Recovery antigo (Monterey).
