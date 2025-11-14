import {defineConfig} from "vite"

export default defineConfig({
	build: {
		rollupOptions: {
			input: {
				main: 'index.html',
				about: 'about.html',
				blogOne: 'blog-one.html',
				blogTwo: 'blog-two.html',
				blogThree: 'blog-three.html',
				thought: 'My-thought.html'
			}
		}
	}
})