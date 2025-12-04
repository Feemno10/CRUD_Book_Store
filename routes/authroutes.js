const express = require('express');
const router = express.Router();
const ctrl = require('../controller/authctrl');
const upload = require('../middleware/upload')

router.post('/login',ctrl.login);
router.post('/register',ctrl.register);
router.delete('/delete/:id',ctrl.deleteuser);
router.put('/updateuser/:id',ctrl.updateuser)
router.get('/data',ctrl.userdata) 
router.put('/upload/:id',upload.single('image'),ctrl.upload)
router.get("/user/:id", ctrl.getUserById);
module.exports = router;