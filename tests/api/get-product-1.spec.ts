import { test, expect } from '@playwright/test';

// Test case: GET /products/1 should return status 200 and product with id 1
test('GET /products/1 returns product details with id 1', async ({ request }) => {
  const response = await request.get('https://fakestoreapi.com/products/1');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('id', 1);
});
