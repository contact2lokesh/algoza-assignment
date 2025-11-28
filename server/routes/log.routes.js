import express from 'express'
import {  disconnectsByMMDD } from '../controllers/log.controller.js'

const router = express.Router()

router.get('/logs', disconnectsByMMDD)

export default router
