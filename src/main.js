import { createApp } from 'vue'
import { createVuestic } from 'vuestic-ui'
import App from './App.vue'

import 'vuestic-ui/css'
import './style.css'

createApp(App).use(createVuestic()).mount('#app')
