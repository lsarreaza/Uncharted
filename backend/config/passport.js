
import 'dotenv/config';
import passport from 'passport';
import GitHubStrategy from 'passport-github2';

import {
    saveGitHubUser,
    getUserById
} from '../models/userModel.js';

// Configure GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const user = await saveGitHubUser(
            profile.id,
            profile.username,
            profile.photos?.[0]?.value || null
        );

        done(null, user);
    } catch (error) {
        done(error);
    }
}));

// Store the user's ID in the session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Retrieve the user from the database
passport.deserializeUser(async (id, done) => {
    try {
        const user = await getUserById(id);
        done(null, user || false);
    } catch (error) {
        done(error);
    }
});

export default passport;
