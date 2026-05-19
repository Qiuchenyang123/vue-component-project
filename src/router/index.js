import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
	history: createWebHashHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomeView,
			redirect: '/component'
		},
		{
			path: '/about',
			name: 'about',
			// route level code-splitting
			// this generates a separate chunk (About.[hash].js) for this route
			// which is lazy-loaded when the route is visited.
			component: () => import('../views/AboutView.vue')
		},
		{
			path: '/component',
			name: 'component',
			component: () => import('../views/ComponentsView.vue')
		},
		{
			path: '/routerViewPage',
			name: 'routerViewPage',
			component: () => import('../views/RouterViewPage/RouterViewPage.vue'),
			children: [
				{
					path: '/routerViewPage/routerViewPage1',
					name: 'routerViewPage1',
					component: () => import('../views/RouterViewPage/RouterViewPage1.vue')
				},
				{
					path: '/routerViewPage/routerViewPage2',
					name: 'routerViewPage2',
					component: () => import('../views/RouterViewPage/RouterViewPage2.vue')
				}
			]
		}
	]
})

export default router
