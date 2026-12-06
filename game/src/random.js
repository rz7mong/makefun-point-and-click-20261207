/* Seeded RNG (mulberry32): the same seed always draws the same rain, waves
   and shimmer, so every screenshot and every run is deterministic. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* A fixed table of pseudo-random values in [0,1), drawn once from the seed,
   so a frame can be rebuilt from its index alone. */
function randomTable(seed, count) {
  const next = mulberry32(seed);
  const table = new Array(count);
  for (let i = 0; i < count; i++) table[i] = next();
  return table;
}
