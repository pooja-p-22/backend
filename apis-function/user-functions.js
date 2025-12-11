const User = require("../models/user");
exports.createUser = async (req, res) => {
//   try {
//     const { details } = req.body;
//     const createUser = await User.insertOne({
//       firstName: firstName,
//       lastName: lastName,
//       email: email,
//     });
//     return res.status(200).json({
//       success: true,
//       message: "User is created successfully",
//     });
//   } catch (e) {
//   console.log("ERROR IN createUser:", e);
//   res.status(400).json({
//     success: false,
//     error: e.message,   // <- IMPORTANT
//   });
// }

 try {
    const { details } = req.body;

    // extract fields from details
    const { firstName, secondName, email, mobileNumber, password } = details;

    const createUser = await User.create({
      firstName,
      secondName,
      email,
      mobileNumber,
      password,
    });

    return res.status(200).json({
      success: true,
      message: "User is created successfully",
      data: createUser,
    });
  } catch (e) {
    console.log("ERROR IN createUser:", e);
    res.status(400).json({
      success: false,
      error: e.message,
    });
  }
};

exports.createManyUsers = async (req, res) => {

 try {
    const { details } = req.body;

    const createUser = await User.insertMany(details);

    return res.status(200).json({
      success: true,
      message: "Users created successfully",
      data: createUser,
    });
  } catch (e) {
    console.log("ERROR IN createManyUsers:", e);
    res.status(400).json({
      success: false,
      error: e.message,
    });
  }
};

// exports.createManyUsers = async (req, res) => {
//   try {
//     const { details } = req.body;
//     const createUser = await User.insertMany(details);
//     return res.status(200).json({
//       success: true,
//       message: "User is created successfully",
//     });
//   } catch (e) {
//   console.log("ERROR IN createUser:", e);
//   res.status(400).json({
//     success: false,
//     error: e.message,   // <- IMPORTANT
//   });
// }
// };
exports.getAllUsers = async (req, res) => {
  try {
    const getDetails = await User.find();
    // console.log("The users details:", getDetails);
    return res.status(200).json({
      success: true,
      data: getDetails,
    });
  } catch (e) {
    res.status(404).json({
      success: false,
      error: e,
    });
  }
};
exports.updateEmail = async (req, res) => {
  try {
    const { name, email } = req.body;
    const updatethings = await User.updateOne(
      { firstName: name },
      { $set: { email: email } }
    );
    return res.status(200).json({
      success: true,
      message: "email is updated",
    });
  } catch (e) {
    res.status(404).json({
      success: false,
      error: e,
    });
  }
};
