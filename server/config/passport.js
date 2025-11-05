const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const User = require('../models/User');

module.exports = function(passport) {
  // Google
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: '/auth/google/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const oauthId = profile.id;
      let user = await User.findOne({ oauthId, provider: 'google' });
      if (!user) {
        user = await User.create({
          oauthId,
          provider: 'google',
          displayName: profile.displayName,
          email: profile.emails && profile.emails[0]?.value,
          avatar: profile.photos && profile.photos[0]?.value
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));

  // GitHub
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID || '',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
    callbackURL: '/auth/github/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const oauthId = profile.id;
      let user = await User.findOne({ oauthId, provider: 'github' });
      if (!user) {
        user = await User.create({
          oauthId,
          provider: 'github',
          displayName: profile.displayName || profile.username,
          email: profile.emails && profile.emails[0]?.value,
          avatar: profile.photos && profile.photos[0]?.value
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));

  // Facebook
  passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_APP_ID || '',
    clientSecret: process.env.FACEBOOK_APP_SECRET || '',
    callbackURL: '/auth/facebook/callback',
    profileFields: ['id', 'displayName', 'photos', 'email']
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const oauthId = profile.id;
      let user = await User.findOne({ oauthId, provider: 'facebook' });
      if (!user) {
        user = await User.create({
          oauthId,
          provider: 'facebook',
          displayName: profile.displayName,
          email: profile.emails && profile.emails[0]?.value,
          avatar: profile.photos && profile.photos[0]?.value
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
  });
};
