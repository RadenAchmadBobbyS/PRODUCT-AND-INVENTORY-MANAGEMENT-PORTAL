import { setupServer } from 'msw/node';
import { productHandlers } from '@/test/mocks/handlers';

export const server = setupServer(...productHandlers);
