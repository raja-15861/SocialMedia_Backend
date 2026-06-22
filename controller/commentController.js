const Post = require("../models/postModel");
const Comment = require("../models/commentModel");

exports.Comment = async (req, res) => {
  try {
    // fetch data from req.body
    const { post, comment } = req.body;
    const newComment = await Comment.create({
      post,
      comment,
    });

    const updatedComment = await Post.findByIdAndUpdate(
      post,
      { $push: { comments: newComment.id } },
      { new: true }
    )
      .populate("comments")
      .exec();
    res.json({
      post: updatedComment,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "error while creating comment",
    });
  }
};
