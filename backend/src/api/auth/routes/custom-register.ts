export default {
  routes: [
    {
      method: 'POST',
      path: '/auth/custom-register',
      handler: 'custom-register.register',
      config: {
        auth: false, // si quieres permitir registro público
      },
    },
  ],
};
