// GET /api/users/profile
export async function getUserProfile(req, res) {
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
      createdAt: user.createdAt,
    },
  });
}

// PUT /api/users/profile
export async function updateUserProfile(req, res, next) {
  try {
    const { name } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) {
      res.status(400);
      throw new Error('Valid display name is required');
    }

    req.user.name = name.trim();
    const updated = await req.user.save();

    res.status(200).json({
      user: {
        id: updated._id,
        name: updated.name,
        email: updated.email,
        profileImage: updated.profileImage,
        credits: updated.credits,
        plan: updated.subscriptionPlan,
        subscriptionStatus: updated.subscriptionStatus,
      },
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/users/credits
export async function getUserCredits(req, res) {
  res.status(200).json({
    credits: req.user.credits,
    plan: req.user.subscriptionPlan,
    subscriptionStatus: req.user.subscriptionStatus,
  });
}
