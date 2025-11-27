var mongoose = require('mongoose');

// MongoDB Atlas bağlantı adresi 
var dbURI = 'mongodb+srv://test:test@cluster0.vwe7sxf.mongodb.net/mekanbul?retryWrites=true&w=majority&appName=Cluster0';

// Mongoose bağlantısı
mongoose.connect(dbURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Başarılı bağlantı
mongoose.connection.on("connected", function () {
  console.log(dbURI + " adresindeki MongoDB Atlas veritabanına bağlanıldı!\n");
});

// Bağlantı hatası
mongoose.connection.on("error", function (err) {
  console.log("Bağlantı hatası:\n", err);
});

// Bağlantı kesildi
mongoose.connection.on("disconnected", function () {
  console.log("Bağlantınız kesildi");
});

// Terminalden çıkış kontrolü
process.on("SIGINT", function () {
  mongoose.connection.close(function () {
    console.log("Uygulama kapandı, bağlantı sonlandırıldı.");
    process.exit(0);
  });
});


require('./venue');
