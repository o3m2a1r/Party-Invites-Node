
var express = require('express');
var app = express();

//set up handlebars view engine
var handlebars = require('express-handlebars')
.create({defaultLayout: null});
app.engine('handlebars',handlebars.engine);
app.set('view engine', 'handlebars');

app.get('/', function(req, res){
  res.render('home');
});


app.listen(8080);