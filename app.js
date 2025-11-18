const express = require('express');
const app = express();
const path = require('node:path');
const usersRouter = require('./routes/usersRouter');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({extended: true}));
app.use('/', usersRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if(error){
        throw   error;
    }

    console.log(`Server is running on port ${PORT}`);
})