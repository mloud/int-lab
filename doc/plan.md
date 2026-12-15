# Aktivní plánovací tabule: Operační systémy 2 (OSS 2)

*(Přepnuto na OSS 2 dle Pravidla 12. Plný dlouhodobý plán: [`doc/plans/PLAN_OSS2.md`](plans/PLAN_OSS2.md).)*

## Aktuálně rozpracováno: Blok 2 — Bezpečnost koncových zařízení (BZ1–BZ10)

- [x] **BZ1–BZ4:** Malware, Procesy & Certifikáty (+ test), Registr a persistence, Systémový žurnál událostí — hotové plné moduly.
- [x] **BZ5 Antivirus (`/specializovana/operacni-systemy-2/bezpecnost/antivirus`):** Plný 2záložkový modul (Teorie & Praktický list pro vlastní NB: audit AV, EICAR + karanténa + Event ID 1116/1117, vyloučení, Rychlá vs. Vlastní kontrola, VirusTotal OpenTTD + EICAR, bonusy `6*` Sandbox / `7*` Řízený přístup).
- [x] **BZ6 Paketový firewall na koncovém zařízení (`/specializovana/operacni-systemy-2/bezpecnost/firewall`):** Plný 3záložkový modul v `firewall/` — Teorie & Schémata + krokovatelný Simulátor HTTPS z pohledu klienta (dočasný port + stavový firewall) + 7úlohový Praktický list (1. audit v `Zabezpečení Windows`, 2. příchozí pravidlo `wf.msc` + `ping`, 3. odchozí blokace druhého prohlížeče, 4. `resmon.exe`, 5. AI audit příchozích pravidel z `wf.msc`, 6. rozhodovací tabulka, bonus `7*` souboj Povolit vs. Blokovat).
- [ ] **Navazující kapitoly Bloku 2 (zatím osnovy):**
  - [ ] **BZ7:** Diskové šifrování BitLocker a TPM čip (`/bezpecnost/sifrovani`)
  - [ ] **BZ8:** Správa systémových aktualizací a bezpečnostní záplaty (`/bezpecnost/ucty`)
  - [ ] **BZ9:** Webový klient, ochrana identity a obrana proti phishingu (`/bezpecnost/sit-hesla`)
  - [ ] **BZ10:** Řešení bezpečnostního incidentu a protokol o zásahu (`/bezpecnost/ctf`)
