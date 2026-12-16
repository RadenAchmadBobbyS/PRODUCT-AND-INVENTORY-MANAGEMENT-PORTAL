import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_CONFIG } from '@/lib/constants/app';

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: API_CONFIG.baseUrl,
    headers: {
      Accept: 'application/json',
    },
  }),

  tagTypes: ['Product', 'ProductList', 'Category'],

  endpoints: () => ({}),
});
