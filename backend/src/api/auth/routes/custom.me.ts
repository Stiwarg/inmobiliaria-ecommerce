export default {
    routes: [
        {
            method: 'GET',
            path: '/auth/custom-me',
            handler: 'custom-me.me',
            config: {
                auth: false, // Si usas JWT manual, puedes dejarlo así
            },
        },
    ],
};