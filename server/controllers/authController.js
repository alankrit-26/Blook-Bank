import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export const registerController=async(req,res)=>{
    try{
        const existingUser=await userModel.findOne({email:req.body.email})
        if(existingUser){
            return res.status(200).send({
                success:false,
                message:"user already exisits"
            })
        }
        const salt=await bcrypt.genSalt(10)
        const hashpass=await bcrypt.hash(req.body.password,salt)
        req.body.password=hashpass

        const user=new userModel(req.body);
        await user.save();
        return res.status(200).send({
            success:true,
            message:'User Registered successfully',
            user
        })
    }
    catch(error){
        console.log(error);
        res.status(200).send({
            message:"error in register API",
            success:false,error
        })
    }
}

export const loginController = async (req, res) => {
    try {
        const existingUser = await userModel.findOne({ email: req.body.email });
        if (!existingUser) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        if (existingUser.role !== req.body.role) {
            return res.status(404).send({
                success: false,
                message: 'Role does not match'
            });
        }

        // compare password
        const comparePassword = await bcrypt.compare(req.body.password, existingUser.password);
        if (!comparePassword) {
            return res.status(500).send({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            { _id: existingUser._id },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '1d' }
        );

        return res.status(200).send({
            success: true,
            message: 'Login successfully',
            token,
            existingUser
        });

    } catch (err) {
        console.log(err);
        return res.status(500).send({
            success: false,
            message: 'Error in login API'
        });
    }
};


export const currentUserController = async (req, res) => {
    try {
      const user = await userModel.findById(req.user._id).select("-password");
      return res.status(200).send({
        success: true,
        user
      });
    } catch (error) {
      console.log("Error in current-user:", error);
      return res.status(500).send({
        success: false,
        message: "Unable to fetch current user"
      });
    }
  };

export const totalUserCounter = async (req, res) => {
    try {
      const counts = await userModel.aggregate([
        {
          $group: {
            _id: "$role", // group by role field
            total: { $sum: 1 } // count users
          }
        }
      ]);
  
      return res.status(200).send({
        success: true,
        message: "User counts by role",
        data: counts
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Error while fetching counts",
        error
      });
    }
  };

export const HospitalList=async(req,res)=>{
  try {
    const {task,id}=req.params
    if (task === "get") {
      const donors = await userModel.find({ role: "hospital" }).select(
        "name email phone bloodGroup organization hospitalName"
      );
      return res.status(200).json(donors);
    }
    if (task === "del") {
      if (!id) return res.status(400).json({ message: "Donor ID required" });
      await userModel.findByIdAndDelete(id);
      return res.status(200).json({ message: "Donor deleted successfully" });
    }
    if (task === "update") {
      if (!id) return res.status(400).json({ message: "Donor ID required" });
      const { name, email, phone, bloodGroup, organization, hospitalName } = req.body;
      const updatedDonor = await userModel.findByIdAndUpdate(
        id,
        { name, email, phone, bloodGroup, organization, hospitalName },
        { new: true }
      );
      return res.status(200).json({ message: "Donor updated successfully", donor: updatedDonor });
    }
    return res.status(400).json({ message: "Unsupported task" });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success:false,
      message:"Error while Doing operations"
    })
  }
}

export const OrganizationList=async(req,res)=>{
  try {
    const {task,id}=req.params
    if (task === "get") {
      const donors = await userModel.find({ role: "organization" }).select(
        "name email phone bloodGroup organization hospitalName"
      );
      return res.status(200).json(donors);
    }
    if (task === "del") {
      if (!id) return res.status(400).json({ message: "Donor ID required" });
      await userModel.findByIdAndDelete(id);
      return res.status(200).json({ message: "Donor deleted successfully" });
    }
    if (task === "update") {
      if (!id) return res.status(400).json({ message: "Donor ID required" });
      const { name, email, phone, bloodGroup, organization, hospitalName } = req.body;
      const updatedDonor = await userModel.findByIdAndUpdate(
        id,
        { name, email, phone, bloodGroup, organization, hospitalName },
        { new: true }
      );
      return res.status(200).json({ message: "Donor updated successfully", donor: updatedDonor });
    }
    return res.status(400).json({ message: "Unsupported task" });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success:false,
      message:"Error while Doing operations"
    })
  }
}
  
