import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';

export type GameInfo = {
  name: string;
  version: string;
};

export type GameInfoResult = {
  info: GameInfo;
  //komunikat dla użytkownika, gdy pliku nie udało się poprawnie odczytać.
  error: string | null;
};

const FILE_NAME = './game-info.txt';

const DEFAULT_INFO: GameInfo = { name: 'Gra bez nazwy', version: '?' };

// zwykłe require() nieistniejącego pliku przerywa budowanie aplikacji.
// require.context zwraca wtedy pustą listę, więc brak pliku można obsłużyć w kodzie.
const textFiles = require.context('../../assets', false, /^\.\/game-info\.txt$/);

class GameInfoError extends Error {}

async function readTextFile(): Promise<string> {
  if (!textFiles.keys().includes(FILE_NAME)) {
    throw new GameInfoError('Brak pliku game-info.txt');
  }

  const asset = await Asset.fromModule(textFiles(FILE_NAME) as number).downloadAsync();
  if (!asset.localUri) {
    throw new GameInfoError('Nie można otworzyć pliku game-info.txt');
  }
  return new File(asset.localUri).text();
}

// format: linie "klucz=wartość" z kluczami name i version.
export function parseGameInfo(text: string): GameInfo {
  if (!text.trim()) {
    throw new GameInfoError('Plik game-info.txt jest pusty');
  }

  const values = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    const separator = line.indexOf('=');
    if (separator > 0) {
      values.set(line.slice(0, separator).trim().toLowerCase(), line.slice(separator + 1).trim());
    }
  }

  const name = values.get('name');
  const version = values.get('version');

  if (!name) {
    throw new GameInfoError('W pliku game-info.txt brakuje nazwy gry');
  }
  if (!version || !/^\d+(\.\d+){1,2}$/.test(version)) {
    throw new GameInfoError('W pliku game-info.txt brakuje poprawnej wersji');
  }
  return { name, version };
}

// nigdy nie rzuca wyjątku, przy błędzie zwraca dane domyślne i komunikat. 
export async function loadGameInfo(): Promise<GameInfoResult> {
  try {
    return { info: parseGameInfo(await readTextFile()), error: null };
  } catch (error) {
    console.warn('Problem z odczytem game-info.txt:', error);
    return {
      info: DEFAULT_INFO,
      error:
        error instanceof GameInfoError ? error.message : 'Nie udało się odczytać pliku game-info.txt',
    };
  }
}
