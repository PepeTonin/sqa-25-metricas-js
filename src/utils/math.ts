export function add(a: number, b: number): number {
  return a + b;
}

export function div(a: number, b: number): number {
  if (b === 0) {
    throw new Error("division by zero");
  }
  return a / b;
}

export function complicated(x: number): number {
  if (x < 0) {
    return Math.abs(x) + 1;
  } else if (x === 0) {
    return 42;
  } else if (x > 0 && x < 10) {
    let s = 0;
    for (let i = 0; i < x; i++) {
      s += i % 2 === 0 ? i : -i;
    }
    return s;
  } else {
    return x * 2;
  }
}
