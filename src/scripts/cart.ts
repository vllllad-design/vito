// Корзина хранится в браузере (localStorage), поэтому не пропадает между страницами.
export type Item = { id: string; name: string; price: number; qty: number };
const KEY = 'vito-cart';

const read = (): Item[] => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};
const write = (items: Item[]) => {
  localStorage.setItem(KEY, JSON.stringify(items.filter((i) => i.qty > 0)));
  window.dispatchEvent(new CustomEvent('cart:change'));
};

export const cart = {
  items: read,
  qty: (id: string) => read().find((i) => i.id === id)?.qty ?? 0,
  count: () => read().reduce((a, i) => a + i.qty, 0),
  total: () => read().reduce((a, i) => a + i.qty * i.price, 0),
  change(id: string, d: number, name = '', price = 0) {
    const items = read();
    const it = items.find((i) => i.id === id);
    if (it) it.qty += d;
    else if (d > 0) items.push({ id, name, price, qty: d });
    write(items);
  },
  clear: () => write([]),
};

export const rub = (n: number) => n.toLocaleString('ru-RU') + ' ₽';
