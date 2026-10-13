# Adding menu varieties

Edit `dist/menu-data.js`. Each category has an `options` array:

```js
options: [
  ['Salmon roll · 8 pieces', 650],
  ['Vegetable roll · 8 pieces', 450]
]
```

Every option becomes its own menu card. Prices are in BDT. Keep category IDs stable so existing baskets still work. Add as many options as needed; the menu shows four cards per page.

Optional item-specific photos and descriptions go in a matching `varieties` array:

```js
varieties: [
  { name: 'Salmon roll', image: 'salmon-roll.jpg', description: 'Your description.' },
  { name: 'Vegetable roll', image: 'vegetable-roll.jpg', description: 'Your description.' }
]
```

Place photos inside `dist/assets`. The `varieties` and `options` arrays use the same order. Until final menu images are provided, the existing sample varieties and prices remain.
