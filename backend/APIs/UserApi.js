import exp from "express"
import { authenticate, register } from "../services/authServices.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { ArticleModel } from "../models/ArticicalModel.js";
import upload from "../config/multer.js";
import { uploadToCloudinary } from "../config/cloudinaryUpload.js";
import cloudinary from "../config/cloudinary.js";

export  const userRoute=exp.Router()


//rigister user

// userRoute.post("/users",async(req,res)=>{
//     //get user obj from req body
//     let userObj=req.body;
//     //call registration service
//     const newUserObj= await register({...userObj,role:"USER"});
// //send response
//     res.status(201).json({message:"user register successfully",payload:newUserObj})
    

// })
userRoute.post(
  "/users",
  upload.single("profileImageUrl"),
  async (req, res, next) => {
    let cloudinaryResult;

    try {
      let userObj = req.body;

      //  Step 1: upload image to cloudinary from memoryStorage (if exists)
      if (req.file) {
        cloudinaryResult = await uploadToCloudinary(req.file.buffer);
      }
// cloudinaryResult = {
//   secure_url: "dummy-url",
// };
      // Step 2: call existing register()
      const newUserObj = await register({
        ...userObj,
        role: "USER",
        profileImageUrl: cloudinaryResult?.secure_url,
      });

      res.status(201).json({
        message: "user created",
        payload: newUserObj,
      });
    } catch (err) {
      // Step 3: rollback
      if (cloudinaryResult?.public_id) {
        await cloudinary.uploader.destroy(cloudinaryResult.public_id);
      }
      next(err); // send to your error middleware
    }
  },
);

//read all active articical

userRoute.get("/articles", async (req, res) => {
    const articles = await ArticleModel.find();
    res.status(200).send({message:"all articles",payload:articles})
});

//comment on articical

//  userRoute.post("/comments", verifyToken("USER"), async (req, res) => {
//    console.log("comment route hit")
//   //get article id,comment and user from req body
//    const {articleId,comment,user}=req.body;
// //check if article exist or not
//    let article= await ArticleModel.findById(articleId);
// //if article not exist send 404
//    if(!article){
//       return res.status(404).json({message:"article not found"})
//    }
//    //update the article by pushing the comment in comments
//    let updated=await ArticleModel.findByIdAndUpdate(articleId,{$push:{comments:{comment,user}}},{new:true,runValidators:true})
// //send response
//    res.status(200).json({message:"comment added successfully",payload:updated})
// // 
// });

// userRoute.post("/comments", verifyToken("USER"), async (req, res) => {
//   try {
//     const { articleId, comment ,user} = req.body;
//     //const user = req.user.username;

//     const article = await ArticleModel.findById(articleId);

//     if (!article) {
//       return res.status(404).json({ message: "Article not found" });
//     }

//     const updated = await ArticleModel.findByIdAndUpdate(
//       articleId,
//       { $push: { comments: { comment, user } } },
//       { new: true, runValidators: true },
//     );

//     res.status(200).json({
//       message: "Comment added successfully",
//       payload: updated,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

userRoute.post("/comments", verifyToken("USER"), async (req, res) => {
  try {
    console.log("route hit");

    const { articleId, comment, user } = req.body;
    console.log("body:", req.body);

    const article = await ArticleModel.findById(articleId);
    console.log("article:", article);

    if (!article) {
      return res.status(404).json({ message: "article not found" });
    }

    const updated = await ArticleModel.findByIdAndUpdate(
      articleId,
      { $push: { comments: { comment, user } } },
      { new: true },
    );

    res.json(updated);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "server error" });
  }
});