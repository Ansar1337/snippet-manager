export default [
    {
        path: '/',
        name: 'Main View',
        component: () => import('../components/MainView.vue')
    },
    {
        path: '/:snippetGroupId',
        name: 'Snippets View',
        component: () => import('../components/SnippetsView.vue'),
        props: route => ({snippetGroupId: route.params.snippetGroupId})
    },
    {
        path: '/:snippetGroupId/:snippetId',
        name: 'Snippet Content View',
        component: () => import('../components/SnippetContentView.vue'),
        props: route => ({snippetGroupId: route.params.snippetGroupId, snippetId: route.params.snippetId})
    }
];