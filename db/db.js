const mongoose = require('mongoose');

function connectToDB() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log('✅ MongoDB Connected Successfully!');
        })
        .catch((error) => {
            console.error('❌ MongoDB Connection Error:', error.message);
            console.log('⚠️ Server continuing without database');
            // process.exit(1);
        });
}

module.exports = connectToDB;