import React, { useState } from 'react';
import { ladePerson, speicherePerson } from './personSpeicher';
import './Person.css';

export interface PersonProps {
  uid: string;
  name: string;
  vorname: string;
  strasse: string;
  plz: string;
  stadt: string;
  telefon: string;
  email: string;
  internet: string;
}

interface Feld {
  schluessel: keyof PersonProps;
  beschreibung: string;
  typ: 'text' | 'tel' | 'email' | 'url';
  nurLesen?: boolean;
}

const felder: Feld[] = [
  { schluessel: 'uid', beschreibung: 'UID', typ: 'text', nurLesen: true },
  { schluessel: 'name', beschreibung: 'Name', typ: 'text' },
  { schluessel: 'vorname', beschreibung: 'Vorname', typ: 'text' },
  { schluessel: 'strasse', beschreibung: 'Straße', typ: 'text' },
  { schluessel: 'plz', beschreibung: 'PLZ', typ: 'text' },
  { schluessel: 'stadt', beschreibung: 'Stadt', typ: 'text' },
  { schluessel: 'telefon', beschreibung: 'Telefon', typ: 'tel' },
  { schluessel: 'email', beschreibung: 'E-Mail', typ: 'email' },
  { schluessel: 'internet', beschreibung: 'Internet', typ: 'url' },
];

type SpeicherStatus = 'offen' | 'gespeichert' | 'fehler';

const Person = (person: PersonProps) => {
  const [startwerte] = useState(() => ({ ...person, ...ladePerson(person.uid) }));
  const [status, setStatus] = useState<SpeicherStatus>('offen');

  const speichern = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const eingaben = Object.fromEntries(new FormData(event.currentTarget)) as unknown as PersonProps;
    setStatus(speicherePerson(eingaben) ? 'gespeichert' : 'fehler');
  };

  return (
    <form className="Person" onSubmit={speichern} onChange={() => setStatus('offen')}>
      {felder.map(({ schluessel, beschreibung, typ, nurLesen }) => (
        <label key={schluessel} className="Person-feld">
          <span>{beschreibung}</span>
          <input
            type={typ}
            name={schluessel}
            defaultValue={startwerte[schluessel]}
            readOnly={nurLesen}
          />
        </label>
      ))}
      <button type="submit">Speichern</button>
      {status === 'gespeichert' && <p role="status">Gespeichert</p>}
      {status === 'fehler' && <p role="alert">Speichern im Browser ist fehlgeschlagen.</p>}
    </form>
  );
};

export default Person;
