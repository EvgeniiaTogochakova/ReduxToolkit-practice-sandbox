import { setupWorker } from 'msw/browser';
import { factory, oneOf, manyOf, primaryKey } from '@mswjs/data';
import { http, HttpResponse, delay } from 'msw';
import { nanoid } from '@reduxjs/toolkit';
import { faker } from '@faker-js/faker';

const NUM_SELLERS = 4;
const PRODS_PER_SELLER = 3;
const ARTIFICIAL_DELAY_MS = 2000;

const sellNames = ['Mr.Right', 'Astonishing Life', 'Toys&Bros', 'Robin&Granny'];

export const db = factory({
  product: {
    id: primaryKey(nanoid),
    title: String,
    desc: String,
    price: Number,
    amount: Number,
    reactions: oneOf('reaction'),
    seller: oneOf('seller'),
  },
  seller: {
    id: primaryKey(nanoid),
    name: String,
    products: manyOf('product'),
  },
  reaction: {
    id: primaryKey(nanoid),
    good: Number,
    soso: Number,
    bad: Number,
    product: oneOf('product'),
  },
});

const createSellerData = (num) => {
  const name = sellNames[num];

  return {
    name: `${name}`,
  };
};

function getRandInt(min, max) {
  const params = [min, max].sort((a, b) => a - b);
  min = Math.ceil(params[0]);
  max = Math.floor(params[1]);

  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const createProductData = (seller) => {
  // Создаем реакцию с нулевыми значениями
  const reaction = db.reaction.create({
    good: 0,
    soso: 0,
    bad: 0,
  });

  return {
    title: `Product${getRandInt(1, 100)}`, // убрали 0 для красоты
    desc: faker.lorem.sentences({ min: 3, max: 5 }),
    price: getRandInt(100, 2000),
    amount: getRandInt(1, 50),
    reactions: reaction,
    seller,
  };
};

// Инициализация базы
for (let i = 0; i < NUM_SELLERS; i++) {
  const newSeller = db.seller.create(createSellerData(i));

  for (let j = 0; j < PRODS_PER_SELLER; j++) {
    const productData = createProductData(newSeller);
    db.product.create(productData);
  }
}

// Сериализация для API
export const serializeProduct = (product) => ({
  ...product,
  seller: product.seller.id,
});

export const handlers = [
  http.get('/fakeServer/products', async () => {
    const products = db.product.getAll().map(serializeProduct);
    await delay(ARTIFICIAL_DELAY_MS);
    return HttpResponse.json(products);
  }),

  http.get('/fakeServer/sellers', async () => {
    await delay(ARTIFICIAL_DELAY_MS);
    return HttpResponse.json(db.seller.getAll());
  }),

  http.post('/fakeServer/products', async ({ request }) => {
    const data = await request.json();

    if (data.content === 'error') {
      await delay(ARTIFICIAL_DELAY_MS);

      return new HttpResponse('server save error', {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }


    const seller = db.seller.findFirst({
      where: { id: { equals: data.seller } },
    });
    
    data.seller = seller;
    data.reactions = db.reaction.create();
    const product = db.product.create(data);
    await delay(ARTIFICIAL_DELAY_MS);
    return HttpResponse.json(serializeProduct(product));
  }),
];

export const worker = setupWorker(...handlers);

worker.listHandlers().forEach((handler) => {
  console.log(handler.info.header);
});
