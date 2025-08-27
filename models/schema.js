const mongoose = require('mongoose');
const userPreferencesSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
    },
    preferences : {
        type : Object,
        required : true,
    },
    preferencesTheme : {
        type : String,
        enum : ['light', 'dark'],
        default : 'light',
    },
    preferencesLanguage : {
        type : String,
        default : 'en',
    },
    preferencesNotifications : {
        type : Object,
    },
    preferencesNotificationEmail : {
        type : Boolean,
        default : true,
    },
    preferencesNotificationsSms : {
        type : Boolean,
        default : false,
    },
});

const UserPreference = mongoose.model('userPreference', userPreferencesSchema);

module.exports = UserPreference;
