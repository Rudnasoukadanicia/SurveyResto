import express from 'express'
import { indexPage, contactPost, sondagePost } from '../controllers/index.js'
import adminRoutes from './admin.js'

const router = express.Router()

router.get('/', indexPage)
router.post('/contact', contactPost)
router.post('/sondageQuestion', sondagePost)
router.use('/admin', adminRoutes)
export default router