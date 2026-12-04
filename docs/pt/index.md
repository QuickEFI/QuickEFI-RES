---
layout: home

hero:
  name: Recursos QuickEFI
  text: Imagens de instalação do macOS e recursos para gravação em USB
  tagline: Recuperação online, PKG offline e versões de restauração R-Drive, tudo em link direto; além dos scripts de gravação em USB e conversão de formato do OpenCore
  actions:
    - theme: brand
      text: Ver todos os recursos
      link: /pt/downloads
    - theme: alt
      text: Como fazer um disco de instalação offline
      link: /pt/guide/offline

features:
  - title: Três tipos de imagem
    details: A versão online usa o macrecovery para recuperar pela rede; a versão offline é o InstallAssistant.pkg oficial da Apple; a versão de restauração são os volumes .rdr do R-Drive, cobrindo do Lion ao Tahoe.
  - title: Temas prontos
    details: O ModernView, o céu noturno de Skadi e o AsusROG da linha Republic of Gamers já estão organizados como pacotes de tema do OC e podem ser instalados direto no mercado de temas do QuickEFI.
  - title: Também funciona no Windows
    details: "A versão offline não converte o formato: basta colocar o PKG na partição de dados do pendrive e, ao entrar no Recovery, o UnPlugged descompacta e instala na hora."
  - title: Só um índice
    details: Todos os arquivos vêm do CDN da Apple ou de sites de compartilhamento; este site não hospeda as imagens, apenas mantém os links diretos, as informações de verificação e as instruções de uso.
  - title: Dados da mesma fonte
    details: O cliente QuickEFI e este site compartilham o mesmo releases.json, então basta atualizar o índice uma vez para que os dois passem a valer ao mesmo tempo.
---

## Como escolher

| Necessidade | Qual escolher | Observações |
| --- | --- | --- |
| A máquina tem uma placa de rede utilizável | Versão online (REC) | Cerca de 700 MB; durante a instalação o restante é baixado pela rede |
| A máquina não tem placa de rede utilizável / você quer instalar offline | Versão offline (PKG) | 12–19 GB; o pendrive precisa ter 16 GB no mínimo, para o Tahoe recomendamos 32 GB |
| Você quer restaurar o disco inteiro (incluindo o sistema já instalado) | Versão de restauração (R-Drive) | Volumes de 8–14 GB; é preciso ter o R-Drive Image instalado |
| Criar uma máquina virtual (VMware/PD) | Converter a versão offline para DMG/ISO | Os scripts de conversão só rodam em macOS/Linux, veja [Conversão de formato](/pt/guide/convert) |

## Cobertura de versões

- **10.7 – 10.12**: dmg oficiais da Apple (`InstallMacOSX.dmg` / `InstallOS.dmg`), o 10.9 Mavericks já foi retirado pela Apple
- **10.13 – 10.15**: a Apple não oferece link direto público, só a versão de restauração está disponível
- **11 – 26**: `InstallAssistant.pkg` oficial da Apple, com a versão de restauração disponível também

::: warning Validade dos links diretos
Os links diretos do `swcdn.apple.com` da Apple tiram os pacotes antigos do ar conforme novas versões são lançadas. Os links inválidos do índice retornam 403; se isso acontecer, troque para outro build da mesma versão ou atualize o índice no [QuickEFI](https://github.com/QuickEFI/QuickEFI).
:::
