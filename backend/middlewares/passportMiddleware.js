const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const passport = require("passport");
const JwtStrategy = require("passport-jwt").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;

const jwt_options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

const google_options = {
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.GOOGLE_CLIENT_SECRET,
  callbackURL: "http://localhost:5000/google/callback",
};

passport.use(
  new JwtStrategy(
    jwt_options,
    asyncHandler(async (payload, next) => {
      try {
        const user = await User.findById(payload._id).select("-password");

        if (!user) {
          return next(null, false);
        }

        return next(null, user);
      } catch (error) {
        return next(error, false);
      }
    })
  )
);

passport.use(
  new GoogleStrategy(
    google_options,
    async (request, acessToken, refreshToken, profile, done) => {
      console.log("profile", profile);
      try {
        const user = await User.findOne({ googleId: profile.id });
        if (user) {
          return done(null, user);
        }

        if (!user) {
          const user = await User.create({
            name: profile.displayName,
            googleId: profile.id,
          });

          return done(null, user);
        }
      } catch (error) {
        return done(error);
      }
    }
  )
);

module.exports = passport;
