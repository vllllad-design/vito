// Меню ресторана. Цены в рублях, вес в граммах (мл для напитков).
export const categories = [
  { id: 'antipasti', ru: 'Закуски', it: 'Antipasti' },
  { id: 'pasta', ru: 'Паста', it: 'Pasta' },
  { id: 'pizza', ru: 'Пицца', it: 'Pizza' },
  { id: 'secondi', ru: 'Горячее', it: 'Secondi' },
  { id: 'dolci', ru: 'Десерты', it: 'Dolci' },
  { id: 'bevande', ru: 'Напитки', it: 'Bevande' },
];

export const dishes = [
  { id: 'bruschetta', cat: 'antipasti', name: 'Брускетта с томатами', it: 'Bruschetta al pomodoro', desc: 'Хрустящая чиабатта, томаты черри, базилик, чеснок, оливковое масло', w: 180, price: 490, tags: ['veg'] },
  { id: 'burrata', cat: 'antipasti', name: 'Буррата', it: 'Burrata', desc: 'Сливочная буррата, печёные томаты, песто из базилика', w: 220, price: 890, tags: ['veg', 'hit'] },
  { id: 'carpaccio', cat: 'antipasti', name: 'Карпаччо из говядины', it: 'Carpaccio di manzo', desc: 'Тонкие ломтики мраморной говядины, руккола, пармезан, каперсы', w: 150, price: 790, tags: [] },
  { id: 'arancini', cat: 'antipasti', name: 'Аранчини', it: 'Arancini', desc: 'Рисовые шарики с моцареллой и рагу, соус из томатов', w: 200, price: 560, tags: [] },

  { id: 'carbonara', cat: 'pasta', name: 'Карбонара', it: 'Spaghetti alla carbonara', desc: 'Спагетти, гуанчале, желток, пекорино романо, чёрный перец. Без сливок — как в Риме', w: 300, price: 720, tags: ['hit'] },
  { id: 'cacio', cat: 'pasta', name: 'Качо э пепе', it: 'Cacio e pepe', desc: 'Тоннарелли, пекорино, свежемолотый перец. Три ингредиента и больше ничего', w: 280, price: 650, tags: ['veg'] },
  { id: 'arrabbiata', cat: 'pasta', name: 'Арраббьята', it: 'Penne all’arrabbiata', desc: 'Пенне в остром томатном соусе с чесноком и перчиком чили', w: 300, price: 590, tags: ['veg', 'spicy'] },
  { id: 'vongole', cat: 'pasta', name: 'Лингвини с вонголе', it: 'Linguine alle vongole', desc: 'Лингвини, моллюски вонголе, белое вино, чеснок, петрушка', w: 320, price: 1190, tags: [] },

  { id: 'margherita', cat: 'pizza', name: 'Маргарита', it: 'Margherita', desc: 'Томаты Сан-Марцано, моцарелла фиор ди латте, базилик', w: 420, price: 690, tags: ['veg', 'hit'] },
  { id: 'diavola', cat: 'pizza', name: 'Дьявола', it: 'Diavola', desc: 'Томатный соус, моцарелла, острая салями, мёд с чили', w: 460, price: 850, tags: ['spicy'] },
  { id: 'quattro', cat: 'pizza', name: 'Четыре сыра', it: 'Quattro formaggi', desc: 'Моцарелла, горгонзола, пармезан, таледжо, груша', w: 440, price: 890, tags: ['veg'] },

  { id: 'ossobuco', cat: 'secondi', name: 'Оссобуко', it: 'Ossobuco alla milanese', desc: 'Томлёная телячья голяшка, ризотто с шафраном, гремолата', w: 420, price: 1690, tags: ['hit'] },
  { id: 'branzino', cat: 'secondi', name: 'Сибас на гриле', it: 'Branzino alla griglia', desc: 'Целый сибас, лимон, розмарин, печёные овощи', w: 380, price: 1450, tags: [] },
  { id: 'pollo', cat: 'secondi', name: 'Цыплёнок под прессом', it: 'Pollo al mattone', desc: 'Хрустящий цыплёнок, картофель с розмарином, соус сальса верде', w: 400, price: 1150, tags: [] },

  { id: 'tiramisu', cat: 'dolci', name: 'Тирамису', it: 'Tiramisù', desc: 'Савоярди, маскарпоне, эспрессо, какао. По рецепту бабушки Вито', w: 160, price: 520, tags: ['hit'] },
  { id: 'pannacotta', cat: 'dolci', name: 'Панна котта', it: 'Panna cotta', desc: 'Сливочная панна котта с ягодным соусом', w: 150, price: 450, tags: ['veg'] },
  { id: 'cannoli', cat: 'dolci', name: 'Канноли', it: 'Cannoli siciliani', desc: 'Хрустящие трубочки с рикоттой, фисташкой и апельсином', w: 120, price: 390, tags: ['veg'] },

  { id: 'limonata', cat: 'bevande', name: 'Лимонад домашний', it: 'Limonata', desc: 'Сицилийский лимон, мята, газированная вода', w: 400, price: 350, tags: ['veg'] },
  { id: 'espresso', cat: 'bevande', name: 'Эспрессо', it: 'Espresso', desc: 'Двойная обжарка, плотный и сладковатый', w: 30, price: 190, tags: ['veg'] },
  { id: 'chinotto', cat: 'bevande', name: 'Кинотто', it: 'Chinotto', desc: 'Горьковатая итальянская газировка из цитруса', w: 330, price: 320, tags: ['veg'] },
];

export const tags = {
  veg: 'вег',
  spicy: 'острое',
  hit: 'хит',
};
