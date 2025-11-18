const { body, validationResult, matchedData } = require('express-validator');

const usersStorage = require('../storages/usersStorage');

const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";
const adultErr = "must be at least 18 years old.";
const lengthBioErr = "must be max 500 characters."


const validateUser = [
    body('firstName').trim()
        .isAlpha().withMessage(`First name ${alphaErr}`)
        .isLength({min:1, max: 10}).withMessage(`First name ${lengthErr}`),

    body('lastName').trim()
        .isAlpha().withMessage(`Last name ${alphaErr}`)
        .isLength({min:1 , max: 10}).withMessage(`Second name ${lengthErr}`),

    body('email').trim()
        .isEmail().withMessage('Please enter a valid email.')
        .custom(async (value) =>{
            const user = await usersStorage.getUserByEmail(value);  
            if(user){
                throw new Error('Email already in use.');
            }
            return true;
        
        })
        .normalizeEmail(),

    body('age').trim()
        .isNumeric().withMessage('Age must be a number.')
        .custom((value) => {
            if(value < 18){
                throw new Error(`Age ${adultErr}`);
            }
            return true;
        }),

    body('bio').trim()
        .optional({checkFalsy: true})
        .isLength({max: 500}).withMessage(`Bio ${lengthBioErr}`)
        

]

exports.usersListGet = (req, res) => {
    res.render("index",{
        title: "Users List",
        users: usersStorage.getUsers(),
    
    });
};

exports.usersCreateGet = (req, res) => {
    res.render('createUser' , {
        title: "Create User"
    
    });
};

exports.usersCreatePost = [
    validateUser,
    (req, res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).render("createUser",  {
                title: 'Create user',
                errors: errors.array(),
            });

        }
        const {firstName, lastName , email, age, bio} = matchedData(req);
        usersStorage.addUser({firstName, lastName, email , age , bio});
        res.redirect('/');
    }
];

exports.usersUpdateGet = (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    res.render('updateUser', {
        title: 'Update User',
        user: user,
    });
};

exports.usersUpdatePost = [
    validateUser, 
    (req,res) => {
        const user = usersStorage.getUser(req.params.id);
        const errors =validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).render('updateUser',{
                title: 'Update user',
                user: user,
                errors: errors.array(),
            });
        }
        const { firstName, lastName , email} = matchedData(req);
        usersStorage.updateUser(req.params.id, {firstName, lastName, email})
        res.redirect('/');
    }
];

exports.usersDeletePost = (req, res) => {
    usersStorage.deleteUser(req.params.id);
    res.redirect('/');
}

exports.usersSearchGet = (req, res) => {
    const query = req.query.query;
    const users = usersStorage.searchUsers(query);

    if(users.length === 0){
        return res.status(404).render('search', {
            title: 'Search',
            errors: errors,

        });
    }
        res.render('search', {
            title: 'Search Results',
            users: users,
        });

    }