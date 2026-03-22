import { describe, it, expect } from 'vitest';
 
describe('Utilitários', () => {
  it('deve capitalizar string', () => {
    const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
    expect(capitalize('hello')).toBe('Hello');
  });
 
  it('deve truncar string', () => {
    const truncate = (str, length) => str.length > length ? str.substring(0, length) + '...' : str;
    expect(truncate('Hello World', 5)).toBe('Hello...');
  });
 
  it('deve converter minutos para horas', () => {
    const minutesToHours = (minutes) => Math.floor(minutes / 60);
    expect(minutesToHours(120)).toBe(2);
  });
 
  it('deve calcular idade', () => {
    const calculateAge = (birthDate) => {
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      return age;
    };
    const birthDate = new Date('1990-01-01');
    const age = calculateAge(birthDate);
    expect(age).toBeGreaterThan(0);
  });
 
  it('deve gerar ID único', () => {
    const generateId = () => Math.random().toString(36).substr(2, 9);
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });
 
  it('deve ordenar array', () => {
    const arr = [3, 1, 2];
    const sorted = arr.sort((a, b) => a - b);
    expect(sorted).toEqual([1, 2, 3]);
  });
 
  it('deve remover duplicatas', () => {
    const arr = [1, 2, 2, 3, 3, 3];
    const unique = [...new Set(arr)];
    expect(unique).toEqual([1, 2, 3]);
  });
 
  it('deve mesclar objetos', () => {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { c: 3, d: 4 };
    const merged = { ...obj1, ...obj2 };
    expect(merged).toEqual({ a: 1, b: 2, c: 3, d: 4 });
  });
 
  it('deve clonar objeto', () => {
    const original = { name: 'test', value: 123 };
    const clone = { ...original };
    expect(clone).toEqual(original);
    expect(clone).not.toBe(original);
  });
});