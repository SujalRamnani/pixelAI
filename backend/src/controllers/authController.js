import User from '../models/User.js';
import { verifyGoogleToken } from '../services/googleAuthService.js';
import { generateToken } from '../utils/generateToken.js';

// POST /api/auth/google
export async function googleAuth(req, res, next) {
  try {
    const { idToken } = req.body;
    if (!idToken || typeof idToken !== 'string') {
      res.status(400);
      throw new Error('Google ID token is required');
    }

    const googleUser = await verifyGoogleToken(idToken);

    let user = await User.findOne({
      $or: [{ googleId: googleUser.googleId }, { email: googleUser.email }],
    });

    if (!user) {
      user = await User.create({
        name: googleUser.name,
        email: googleUser.email,
        googleId: googleUser.googleId,
        profileImage: googleUser.profileImage,
      });
    } else if (!user.googleId) {
      user.googleId = googleUser.googleId;
      if (!user.profileImage && googleUser.profileImage) {
        user.profileImage = googleUser.profileImage;
      }
      await user.save();
    }

    const token = generateToken(user._id);

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        credits: user.credits,
        plan: user.subscriptionPlan,
        subscriptionStatus: user.subscriptionStatus,
      },
    });
  } catch (error) {
    if (res.statusCode === 200) res.status(401);
    next(error);
  }
}

// GET /api/auth/me
export async function getMe(req, res) {
  const user = req.user;
  res.status(200).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      profileImage: user.profileImage,
      credits: user.credits,
      plan: user.subscriptionPlan,
      subscriptionStatus: user.subscriptionStatus,
    },
  });
}

// POST /api/auth/logout
export async function logoutUser(req, res) {
  res.status(200).json({ message: 'Logged out successfully' });
}
