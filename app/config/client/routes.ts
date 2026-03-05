import type { RouteConfig } from '../routes';

export const CLIENT_ROUTES_CONFIG: RouteConfig = {
  publicRoutes: {},
  privateRoutes: {
    beneficiary: {
      path: '/beneficiary',
      label: 'Beneficiarios',
      roles: ['admin', 'client'],
    },
  },
} as const;

export const CLIENT_DEFAULT_ROUTES = {
  privateRoute: CLIENT_ROUTES_CONFIG.privateRoutes.beneficiary,
};

export const CLIENT_API_ROUTES = {};
