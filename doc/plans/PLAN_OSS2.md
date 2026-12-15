# Pracovní plán: Operační systémy 2 (OSS 2)

**Cílový ročník:** 2. ročník SŠ (Obor 18-20-M/01 Informační technologie)  
**Hodinová dotace:** 66 vyučovacích hodin (2 hodiny týdně, 33 týdnů)  
**Výchozí routa v IntLab:** `/specializovana/operacni-systemy-2`  
**Odpovídající profil kurikula:** [`doc/curriculum/OSS2.md`](../curriculum/OSS2.md)

---

## 🎯 Hlavní pedagogický cíl
Posunout žáka do role **pokročilého administrátora klientských systémů (Windows 11 Pro) a bezpečnostního technika**. Těžiště výuky leží v zabezpečení koncových zařízení (endpoint security), forenzní analýze procesů, registru a žurnálů událostí, automatizaci přes objektový shell (PowerShell), síťovém sdílení SMB/RDP a integraci klientské stanice do podnikové domény včetně uplatňování centrálních bezpečnostních politik (GPO).

> **Důležitá koncepční poznámka:**  
> Předmět **NEOBSAHUJE** instalaci Windows Serveru, doménového řadiče DC, IIS webového serveru ani MS SQL Serveru (tyto role byly záměrně vyřazeny). Veškerá výuka probíhá na klientských Windows 11 Pro a zaměřuje se na správu koncových stanic v podnikovém prostředí.

---

## 📊 Stav realizace na portálu IntLab (4 ucelené bloky, 66 h)

| Blok | Měsíce & Týdny | Tematický celek | Dotace | Stav na portálu | Odkaz na webu |
|:---:|:---:|---|:---:|:---:|---|
| **1** | **Září – Říjen** (1.–5. týden) | **Správa podnikových dat a zálohování** | 10 h | ✅ Hotovo (Pravidlo 3-2-1, robocopy, VSS stínové kopie, cloud, Cobian) | `/zalohovani/*` (B1–B5) |
| **2** | **Říjen – Leden** (6.–15. týden) | **Bezpečnost koncových zařízení, inspekce a audit** | 20 h | ✅ 10 podtémat (BZ1–BZ6 plné moduly, BZ7–BZ10 osnovy) | `/bezpecnost/*` (BZ1–BZ10) |
| **3** | **Únor – Březen** (16.–23. týden) | **Systémové služby a administrační skriptování v PowerShellu** | 16 h | ✅ 5 kapitol s osnovami (služby, MMC, cmdlety, skripty .ps1, reporty) | `/pokrocila-konfigurace/*` (PK1–PK5) |
| **4** | **Duben – Červen** (24.–33. týden) | **Síťové sdílení prostředků, vzdálená správa a doména** | 20 h | ✅ 7 kapitol s osnovami (SMB, RDP, OpenSSH, doména, klient, GPO, projekt) | `/active-directory/*` (AD1–AD7) |
| **Σ** | **Celý školní rok (33 týdnů)** | **Celkem** | **66 h** | **100% soulad s ŠVP InspIS** | |

---

## 🔍 Detailní rozpis kapitol a podtémat

### Blok 1: Správa podnikových dat a zálohování (10 h)
* [x] **B1 Úvod do zálohování a pravidlo 3-2-1** (`/zalohovani/uvod`, 2 h)
* [x] **B2 Manuální záloha a robocopy** (`/zalohovani/manualni`, 2 h)
* [x] **B3 Systémové nástroje ve Windows a stínové kopie VSS** (`/zalohovani/system`, 2 h)
* [x] **B4 Cloudová synchronizace vs. nezávislá neměnná záloha** (`/zalohovani/cloud`, 2 h)
* [x] **B5 Automatizované zálohování službou (Cobian Reflector)** (`/zalohovani/cobian`, 2 h)
* [x] **Hodnocená práce: Výpočet kapacity záloh** (`/zalohovani/test`, PINy: `ZAK2026` / `OS2026`)

### Blok 2: Bezpečnost koncových zařízení, inspekce a audit (20 h)
* [x] **BZ1 Úvod do malwaru a principy nákazy** (`/bezpecnost/malware`, 2 h) – *Plně interaktivní modul (dekomponováno v podsložce `malware/`)*
* [x] **BZ2 Správa procesů & Certifikáty** (`/bezpecnost/procesy-a-certifikaty`, 2 h) – *Plně interaktivní modul (dekomponováno v podsložce `procesy/`)*
* [x] **Hodnocená práce: Malware a správa procesů** (`/bezpecnost/test`, PINy: `ZAK2026` / `OS2026`, 6 úloh, 20 b)
* [x] **BZ3 Systémový registr a automatické spouštění po startu** (`/bezpecnost/registr`, 2 h) – *Plně interaktivní modul (dekomponováno v podsložce `registr/`)*
* [x] **BZ4 Systémový žurnál událostí a bezpečnostní audit** (`/bezpecnost/udalosti`, 2 h) – *Plně interaktivní modul (teorie, CLI simulátor bezpečnostního logu a 10úlohový praktický list s detektivní analýzou a 2 bonusy `9*` `runas` / `10*` `hlidac.bat` v `udalosti/`)*
* [x] **BZ5 Antivirus** (`/bezpecnost/antivirus`, 2 h) – *Plně interaktivní modul v `izolace/` (Teorie: 3 ochranné vrstvy, diagram Statická analýza ➔ Heuristika ➔ Behaviorální analýza, karanténa & výjimky, Tamper Protection, Řízený přístup ke složkám, Windows vs. Online Sandbox, EICAR; Praktický list pro vlastní NB Home i Pro: audit AV, EICAR + Event ID 1116/1117, experiment výjimek, VirusTotal, bonusy `5*` živý Sandbox pro Pro a `6*` Řízený přístup ke složkám)*
* [x] **BZ6 Paketový firewall na koncovém zařízení** (`/bezpecnost/firewall`, 2 h) – *Plně interaktivní 3záložkový modul v `firewall/` (Teorie & Schémata: firewall uvnitř OS, zápis `IP:port`, schéma třídění dle portu a známé porty, Příchozí vs. Odchozí, Stavový firewall, 3 síťové profily, `resmon.exe`; Simulátor HTTPS: 5kroková komunikace z pohledu klienta s dočasným portem `:54321` a stavovou tabulkou; Praktický list: 1. audit v Zabezpečení Windows, 2. příchozí pravidlo `wf.msc` + `ping`, 3. odchozí blokace druhého prohlížeče, 4. `resmon.exe`, 5. AI audit příchozích pravidel z `wf.msc`, 6. rozhodovací tabulka a bonus `7*` souboj pravidel)*
* [x] **BZ7 Diskové šifrování a TPM čip** (`/bezpecnost/sifrovani`, 2 h) – *BitLocker, ochrana klíčů čipem TPM 2.0, obnovovací klíče*
* [x] **BZ8 Správa aktualizací a bezpečnostní záplaty** (`/bezpecnost/ucty`, 2 h) – *Záplaty, servisní cykly, balíčkovač winget*
* [x] **BZ9 Webový klient, ochrana identity a obrana proti phishingu** (`/bezpecnost/sit-hesla`, 2 h) – *Konfigurace a zabezpečení prohlížeče, MFA, správci hesel*
* [x] **BZ10 Řešení bezpečnostního incidentu a protokol o zásahu** (`/bezpecnost/ctf`, 2 h) – *Detekce hrozby, izolace stanice, odstranění škůdce, technická zpráva o incidentu*

### Blok 3: Systémové služby a skriptování v PowerShellu (16 h)
* [x] **PK1 Systémové služby Windows na pozadí** (`/pokrocila-konfigurace/sluzby`, 4 h) – *Účet SYSTEM, typy spouštění, závislosti a obnova*
* [x] **PK2 Konzole správce (MMC) a centrální správa** (`/pokrocila-konfigurace/mmc`, 2 h) – *Doplňkové snap-iny, autorský vs. uživatelský režim*
* [x] **PK3 PowerShell: Objektový shell, syntaxe cmdletů a roury** (`/pokrocila-konfigurace/powershell`, 4 h) – *Sloveso-PodstatnéJméno, roura `\|`, Where-Object, Select-Object*
* [x] **PK4 Administrační skriptování v PowerShellu (.ps1)** (`/pokrocila-konfigurace/powershell-sprava`, 4 h) – *Proměnné, cykly foreach, politika ExecutionPolicy, skripty*
* [x] **PK5 Automatizovaný sběr dat a generování reportů** (`/pokrocila-konfigurace/reporty`, 2 h) – *Diagnostika hardware/software a export do formátů CSV a HTML*

### Blok 4: Síťové sdílení prostředků, vzdálená správa a doména (20 h)
* [x] **AD1 Síťové sdílení složek a efektivní práva (SMB)** (`/active-directory/smb`, 4 h) – *UNC cesty, kombinovaná práva sdílení a NTFS, mapování jednotky*
* [x] **AD2 Zabezpečená vzdálená správa plochy (RDP)** (`/active-directory/vzdalena-sprava`, 2 h) – *Povolení RDP, autorizace uživatelů, pravidla firewallu, NLA*
* [x] **AD3 Konzolová vzdálená správa přes OpenSSH ve Windows 11** (`/active-directory/ssh-windows`, 2 h) – *OpenSSH klient ve Windows Terminalu, spuštění služby sshd, vzdálený PowerShell*
* [x] **AD4 Koncept podnikové infrastruktury a domény** (`/active-directory/server-a-domena`, 2 h) – *Pracovní skupina vs. doména, role DC a DNS*
* [x] **AD5 Klientská stanice v podnikové doméně a profily** (`/active-directory/klient-v-domene`, 4 h) – *Konfigurace DNS, připojení stanice k doméně, profil DOMENA\\uzivatel*
* [x] **AD6 Skupinové politiky (GPO – uplatnění na stanici)** (`/active-directory/gpo`, 4 h) – *Centrální distribuce nastavení, zákaz USB, gpupdate /force, gpresult /r*
* [x] **AD7 Závěrečný integrující projekt administrace stanice** (`/active-directory/zaloha-a-projekt`, 2 h) – *Komplexní konfigurace stanice a obhajoba*

---

## 🔥 Aktuální úkoly a Backlog (Další rozvoj)

- [ ] **Postupné povyšování outline kapitol na plné interaktivní trenažéry:**
  - Priorita 1: **BZ3 Registr** (interaktivní strom registru, odhalení nebezpečného klíče v `Run`).
  - Priorita 2: **BZ4 Žurnál událostí** (teorie + 9úlohový praktický list hotové; do backlogu odložena praktická úloha `ID 7045` audit nově nainstalovaných služeb + zbývá doplnit simulátor Prohlížeče událostí a kvíz).
  - Priorita 3: **PK3 & PK4 PowerShell trenažér** (cvičné roury a generátor HTML reportů).
  - Priorita 4: **AD5 Group Policy trenažér** (interaktivní přepínač restrikcí USB a vyhodnocení výsledku `gpresult`).
- [ ] **Laboratorní protokoly:**
  - Vytvořit elektronické pracovní listy s automatickým ukládáním do `localStorage` a exportem do `.docx` pro všechny bloky.
