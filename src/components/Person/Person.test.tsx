import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Person, { PersonProps } from './Person';

const testPerson: PersonProps = {
  uid: 'P-4711',
  name: 'Mustermann',
  vorname: 'Max',
  strasse: 'Musterstraße 1',
  plz: '01067',
  stadt: 'Dresden',
  telefon: '+49 351 0000000',
  email: 'max@example.com',
  internet: 'https://example.com',
};

const aendereNamen = (name: string) => {
  const nameFeld = screen.getByRole('textbox', { name: 'Name' });
  userEvent.clear(nameFeld);
  userEvent.type(nameFeld, name);
};

const klickeSpeichern = () => userEvent.click(screen.getByRole('button', { name: 'Speichern' }));

describe('Person', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => jest.restoreAllMocks());

  it.each([
    ['UID', testPerson.uid],
    ['Name', testPerson.name],
    ['Vorname', testPerson.vorname],
    ['Straße', testPerson.strasse],
    ['PLZ', testPerson.plz],
    ['Stadt', testPerson.stadt],
    ['Telefon', testPerson.telefon],
    ['E-Mail', testPerson.email],
    ['Internet', testPerson.internet],
  ])('shows a labelled text field for %s', (beschreibung, wert) => {
    render(<Person {...testPerson} />);

    expect(screen.getByRole('textbox', { name: beschreibung })).toHaveValue(wert);
  });

  it('allows editing the name', () => {
    render(<Person {...testPerson} />);

    aendereNamen('Beispiel');

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Beispiel');
  });

  it('does not allow editing the uid', () => {
    render(<Person {...testPerson} />);
    const uidFeld = screen.getByRole('textbox', { name: 'UID' });

    userEvent.type(uidFeld, '123');

    expect(uidFeld).toHaveValue('P-4711');
  });

  it('shows saved values again after remounting', () => {
    const { unmount } = render(<Person {...testPerson} />);
    aendereNamen('Beispiel');
    klickeSpeichern();
    unmount();

    render(<Person {...testPerson} />);

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Beispiel');
  });

  it('discards unsaved changes after remounting', () => {
    const { unmount } = render(<Person {...testPerson} />);
    aendereNamen('Beispiel');
    unmount();

    render(<Person {...testPerson} />);

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Mustermann');
  });

  it('confirms saving', () => {
    render(<Person {...testPerson} />);

    klickeSpeichern();

    expect(screen.getByRole('status')).toHaveTextContent('Gespeichert');
  });

  it('hides the confirmation after further editing', () => {
    render(<Person {...testPerson} />);
    klickeSpeichern();

    aendereNamen('Beispiel');

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows an error when the browser storage is not writable', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Speicher voll');
    });
    render(<Person {...testPerson} />);

    klickeSpeichern();

    expect(screen.getByRole('alert')).toHaveTextContent('Speichern im Browser ist fehlgeschlagen.');
  });

  it('marks a malformed email as invalid', () => {
    render(<Person {...testPerson} email="ungueltig" />);

    expect(screen.getByRole('textbox', { name: 'E-Mail' })).toBeInvalid();
  });

  it('falls back to the given values when the stored data is unreadable', () => {
    localStorage.setItem('person-P-4711', '{kaputt');

    render(<Person {...testPerson} />);

    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Mustermann');
  });
});
