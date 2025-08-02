import { test } from '@playwright/test';

import { getSingleProduct } from '../products-test/apitest-1.spec';

test('APITEST-1: Get a single product', async ({ request }) => {
    await getSingleProduct({ request });
});