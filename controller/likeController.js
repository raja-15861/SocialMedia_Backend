const Like = require("../models/likesModel");

const Post = require("../models/postModel");

exports.Like = async (req, res) => {
  try {
    const { post, like } = req.body;
    const newLike = await Like.create({
      like,
      post,
    });
    const updatedLike = await Post.findByIdAndUpdate(
      post,
      {
        $push: { likes: newLike.id },
      },
      { new: true }
    )
      .populate("likes")
      .exec();
    res.json({
      post: updatedLike,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server while creating Like",
    });
  }
};
