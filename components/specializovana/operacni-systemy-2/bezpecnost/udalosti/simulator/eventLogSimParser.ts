import { SimSecurityEvent, TerminalBlock } from './eventLogSimTypes';
import { SIM_SECURITY_EVENTS } from './eventLogSimData';

function timeToSeconds(t: string): number | null {
  const parts = t.trim().split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 2) return parts[0] * 3600 + parts[1] * 60;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

export function executeSimCommand(rawInput: string, nextId: number): TerminalBlock | 'CLEAR' {
  const trimmed = rawInput.trim();
  const lower = trimmed.toLowerCase();

  if (lower === 'clear' || lower === 'cls') {
    return 'CLEAR';
  }

  if (lower === 'help' || lower === '?') {
    return {
      id: nextId,
      command: trimmed,
      kind: 'info',
      message: [
        'DOSTUPNÉ PŘÍKAZY (Protokol Zabezpečení — PC-UCETNI-04):',
        '  log                    — vypíše všechny záznamy protokolu Zabezpečení',
        '  log id=4625            — filtr podle Event ID (více ID čárkou: id=4720,4732)',
        '  log ip=185.220.101.44  — filtr podle zdrojové IP adresy',
        '  log ucet=admin         — filtr podle názvu účtu',
        '  log cas=02:13-02:19    — filtr podle časového okna (HH:MM-HH:MM)',
        '  detail <číslo>         — detail konkrétního řádku (lze i kliknout na řádek)',
        '  clear                  — vyčistí obrazovku terminálu',
      ].join('\n'),
    };
  }

  // Příkaz `detail <číslo>`
  if (lower.startsWith('detail')) {
    const numStr = trimmed.replace(/^detail\s*/i, '').replace(/^#/, '').trim();
    const rowNum = Number(numStr);
    const found = SIM_SECURITY_EVENTS.find((e) => e.rowId === rowNum);
    if (!found) {
      return {
        id: nextId,
        command: trimmed,
        kind: 'error',
        message: `Záznam #${numStr || '?'} neexistuje. Použij číslo ze sloupce # (např. detail 7).`,
      };
    }
    return {
      id: nextId,
      command: trimmed,
      kind: 'detail',
      detailEvent: found,
    };
  }

  // Příkaz `log [filtry...]`
  if (lower === 'log' || lower.startsWith('log ')) {
    const tokens = trimmed.split(/\s+/).slice(1);
    let results: SimSecurityEvent[] = [...SIM_SECURITY_EVENTS];

    for (const token of tokens) {
      const [rawKey, ...rest] = token.split('=');
      const key = rawKey.toLowerCase();
      const val = rest.join('=').trim();

      // Ignoruj případné zbytečné slovo "bezpecnost" / "security"
      if (!val && (key === 'bezpecnost' || key === 'security')) {
        continue;
      }

      if (!val) {
        return {
          id: nextId,
          command: trimmed,
          kind: 'error',
          message: `Neznámý parametr "${token}". Použij formát klíč=hodnota (např. log id=4625 nebo log ip=185.220.101.44).`,
        };
      }

      if (key === 'id') {
        const ids = val
          .split(',')
          .map((s) => Number(s.trim()))
          .filter((n) => !Number.isNaN(n));
        if (ids.length === 0) {
          return {
            id: nextId,
            command: trimmed,
            kind: 'error',
            message: `Neplatné Event ID "${val}". Zadej číslo, např. log id=4625.`,
          };
        }
        results = results.filter((e) => ids.includes(e.eventId));
      } else if (key === 'ip') {
        const target = val.toLowerCase();
        results = results.filter((e) => e.sourceIp.toLowerCase().includes(target));
      } else if (key === 'ucet' || key === 'user') {
        const target = val.toLowerCase();
        results = results.filter((e) => e.account.toLowerCase().includes(target));
      } else if (key === 'cas' || key === 'time') {
        const [fromStr, toStr] = val.split('-');
        const fromSec = timeToSeconds(fromStr || '');
        const toSec = toStr ? timeToSeconds(toStr) : fromSec !== null ? fromSec + 59 : null;
        if (fromSec === null || toSec === null) {
          return {
            id: nextId,
            command: trimmed,
            kind: 'error',
            message: `Neplatný formát času "${val}". Použij např. log cas=02:13-02:19.`,
          };
        }
        const effectiveTo = toStr && toStr.split(':').length === 2 ? toSec + 59 : toSec;
        results = results.filter((e) => {
          const evSec = timeToSeconds(e.time);
          return evSec !== null && evSec >= fromSec && evSec <= effectiveTo;
        });
      } else {
        return {
          id: nextId,
          command: trimmed,
          kind: 'error',
          message: `Neznámý filtr "${key}". Povolené filtry: id=, ip=, ucet=, cas=. Napiš help pro nápovědu.`,
        };
      }
    }

    return {
      id: nextId,
      command: trimmed,
      kind: 'events',
      events: results,
    };
  }

  return {
    id: nextId,
    command: trimmed,
    kind: 'error',
    message: `Neznámý příkaz "${trimmed}". Napiš "help" pro seznam dostupných příkazů.`,
  };
}
