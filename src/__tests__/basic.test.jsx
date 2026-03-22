import { describe, it, expect } from 'vitest';
 
describe('Testes Básicos', () => {
  it('deve fazer operações matemáticas', () => {
    expect(1 + 1).toBe(2);
  });
 
  it('deve comparar strings', () => {
    expect('mini-twitter').toContain('mini');
  });
 
  it('deve verificar arrays', () => {
    const arr = [1, 2, 3];
    expect(arr).toHaveLength(3);
  });
 
  it('deve verificar objetos', () => {
    const obj = { nome: 'test', ativo: true };
    expect(obj).toHaveProperty('nome');
  });
 
  it('deve verificar booleans', () => {
    expect(true).toBe(true);
  });
 
  it('deve fazer operações com strings', () => {
    const str = 'Mini Twitter Frontend';
    expect(str.toLowerCase()).toContain('mini');
  });
 
  it('deve filtrar arrays', () => {
    const numbers = [1, 2, 3, 4, 5];
    const even = numbers.filter(n => n % 2 === 0);
    expect(even).toHaveLength(2);
  });
 
  it('deve mapeiar arrays', () => {
    const arr = [1, 2, 3];
    const doubled = arr.map(n => n * 2);
    expect(doubled).toEqual([2, 4, 6]);
  });
 
  it('deve fazer operações com datas', () => {
    const date = new Date('2024-03-22');
    expect(date.getFullYear()).toBe(2024);
  });
 
  it('deve verificar tipos de dados', () => {
    expect(typeof 'string').toBe('string');
    expect(typeof 123).toBe('number');
    expect(typeof true).toBe('boolean');
  });
});