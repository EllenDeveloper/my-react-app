import type { PersonProps } from './Person';

/** Liefert den Schlüssel, unter dem eine Person im Browser-Speicher liegt. */
const schluesselFuer = (uid: string): string => `person-${uid}`;

/**
 * Speichert eine Person im Browser-Speicher (localStorage).
 *
 * @returns `false`, wenn der Speicher voll oder gesperrt ist, sonst `true`.
 */
export const speicherePerson = (person: PersonProps): boolean => {
  try {
    localStorage.setItem(schluesselFuer(person.uid), JSON.stringify(person));
    return true;
  } catch {
    return false;
  }
};

/**
 * Lädt die gespeicherten Werte einer Person aus dem Browser-Speicher.
 *
 * @returns Die gespeicherten Werte oder ein leeres Objekt, wenn nichts Lesbares vorliegt.
 */
export const ladePerson = (uid: string): Partial<PersonProps> => {
  try {
    return JSON.parse(localStorage.getItem(schluesselFuer(uid)) ?? '{}');
  } catch {
    return {};
  }
};
