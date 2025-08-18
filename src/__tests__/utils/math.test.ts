import { add, div, complicated } from '../../utils/math';

test('add basic', () => {
  expect(add(1,2)).toBe(3);
});

test('div normal', () => {
  expect(div(6,3)).toBe(2);
});

test('complicated zero', () => {
  expect(complicated(0)).toBe(42);
});
