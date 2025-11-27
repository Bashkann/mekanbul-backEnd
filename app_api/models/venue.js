var mongoose = require("mongoose");

var hour = new mongoose.Schema({
days: {type: String, required: true}, 
open: String, 
close: String,
isClosed: {type:Boolean, required: false}
});
var comment = new mongoose.Schema({

author: {type: String, required: true},
 rating: {type:Number, required: true, min:0, max:5}, 
 text: {type: String, required: true}, 
 date: {type:Date, default:Date.now}
    
});

var venue = new  mongoose.Schema({
name: {type:String, required: true}, 
address: String,
rating: {type:Number, min: 0,max:5, default: 0},
foodanddrink: [String],
hours:[hour],//burdaki hourss venueün bir alt dökümanı oldu
comment:[comment],
coordinates: {type: [Number], index: '2dsphere'} 

});
//venue içinde kullancapmız için yorum ve saatleri venuenin üstünde tanımlamamız gerekir

mongoose.model("vernue",venue,"venues");