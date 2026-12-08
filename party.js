
var express = require('express');
var app = express();

var hour = Date.now.hour;
var greeting = hour < 12 ? "Good Morning" : "Good Evening";

//set up handlebars view engine
var handlebars = require('express-handlebars')
.create({defaultLayout: null});
app.engine('handlebars',handlebars.engine);
app.set('view engine', 'handlebars');

app.get('/', function(req, res){
  res.render('home',{greeting : greeting});
});

app.get('/rsvpform', function(req, res){
  res.render('rsvpform');
})

app.listen(8080);