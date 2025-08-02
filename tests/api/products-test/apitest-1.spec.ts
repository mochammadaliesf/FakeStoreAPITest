import { expect } from '@playwright/test';


export const getSingleProduct = async ({ request }) => {
  const endpoint = '/products/1';
  const response = await request.get(endpoint);
  
  // Check if the response status is 200
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  expect(body).toHaveProperty('id', 1);

  console.log('Product retrieved successfully:', body);
  return body;
};
