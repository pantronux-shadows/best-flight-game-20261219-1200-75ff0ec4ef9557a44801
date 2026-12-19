export function createRandom(seed) {
  let s = seed >>> 0;
  return {
    next() {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    },
    range(min, max) {
      return min + this.next() * (max - min);
    }
  };
}
