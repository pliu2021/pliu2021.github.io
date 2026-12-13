const paths = {
  down: 'M12 3v17m-7-7 7 7 7-7',
  download: 'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
  up: 'M12 21V4m-7 7 7-7 7 7',
  out: 'M5 19 19 5M6 5h13v13',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.8 4.7-5.8 15.3 0 20 5.8-4.7 5.8-15.3 0-20Z',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  scan: 'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M2 12h20',
  menu: 'M2 8h20M2 16h20',
  mail: 'M2 5h20v14H2zM2 6l10 8L22 6',
  bus: 'M5 18V6q0-3 3-3h8q3 0 3 3v12H5ZM5 7h14M5 13h14M8 16h1m6 0h1M7 18v3m10-3v3',
  truck: 'M4 17H2V5h12v12H8m6-10h4l4 5v5h-2m-4 0h-2m-6 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  car: 'M3 17v-6l3-6h12l3 6v6ZM3 11h18M6 14h2m8 0h2M5 17v3m14-3v3',
};
export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
