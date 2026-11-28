const profileModel = require('../model/profileModel');



const createProfile = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        const data = new profileModel({ name, email, age });
        await data.save();
        res.redirect('/dashboard');

    } catch (err) {
        console.log(err);
    }
};



const getProfiles = async (req, res) => {
    try {
        const data = await profileModel.find();
        res.render('dashboard', {
            uname: req.session.uname,
            data: data
        });

    } catch (err) {
        console.log(err);
    }
};

const editProfile = async (req, res) => {
    try {
        const data = await profileModel.findById(req.params.id);
        res.render('edit', { data });

    } catch (err) {
        console.log(err);
    }
};


const updateProfile = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        await profileModel.findByIdAndUpdate(req.params.id, {name,email,age });
         res.redirect('/dashboard');

    } catch (err) {
        console.log(err);
    }
};



const deleteProfile = async (req, res) => {
    try {
        await profileModel.findByIdAndDelete(req.params.id);
        res.redirect('/dashboard');

    } catch (err) {
        console.log(err);
    }
};

const dashboard = async (req, res) => {
    try {
        if (!req.session.uname) {
            return res.redirect('/login');
        }

        const data = await profileModel.find();

        res.render('dashboard', {uname: req.session.uname,data: data
        });

    } catch (err) {
        console.log(err);
    }
};

module.exports = {createProfile,getProfiles,editProfile,updateProfile,deleteProfile,dashboard};