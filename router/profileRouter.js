const express = require('express');
const router = express.Router();

const {
    createProfile,
    getProfiles,
    editProfile,
    updateProfile,
    deleteProfile
} = require('../controller/profileController');

router.get('/dashboard', getProfiles);

router.get('/create', (req, res) => {
    res.render('add');
});

router.post('/create', createProfile);

router.get('/edit/:id', editProfile);

router.post('/update/:id', updateProfile);

router.get('/delete/:id', deleteProfile);

module.exports = router;