const Post = require("../models/postModel");
const Like = require("../models/likesModel");
const Comment = require("../models/commentModel");
exports.Post = async (req, res) => {
  try {
    const { title, body, like, comment } = req.body;

    const newPost = await Post.create({
      title,
      body,
      like,
      comment,
    });
    return res.json({
      post: newPost,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Internal Error while creating the Post",
    });
  }
};
