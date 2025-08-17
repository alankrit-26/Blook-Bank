import inventoryModel from "../models/inventoryModel.js";
import userModel from "../models/userModel.js";

// Create inventory (IN / OUT)
// controllers/inventoryController.js

export const createInventoryController = async (req, res) => {
  try {
    const { inventoryType, bloodGroup, quantity, mail ,role} = req.body;
    if(inventoryType==='in'){
      const Bg=await inventoryModel.findOne({donorEmail:mail});
      if(Bg!==null && role==='donar'){
        if(Bg.bloodGroup!==bloodGroup){
          const tos=Bg.bloodGroup
          return res.status(200).send({
            success:false,
            message:`Your previous Entry varies from current Entry`
          })
        }
      }
    }
    // 🔑 Fix: support multiple possible token formats
    const userId = req.user?.userId || req.user?._id || req.user?.id;
    if (!userId) {
      return res.status(401).send({ success: false, message: "Invalid token or userId missing" });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    // Donor/Org restriction
    if ((user.role === "donor" || user.role === "org") && inventoryType === "out") {
      return res.status(403).send({
        success: false,
        message: "Donors/Orgs cannot create OUT inventory"
      });
    }

    // Hospital OUT stock check
    if (inventoryType === "out") {
      const totalIn = await inventoryModel.aggregate([
        { $match: { inventoryType: "in", bloodGroup } },
        { $group: { _id: null, total: { $sum: "$quantity" } } }
      ]);

      const totalOut = await inventoryModel.aggregate([
        { $match: { inventoryType: "out", bloodGroup } },
        { $group: { _id: null, total: { $sum: "$quantity" } } }
      ]);

      const available = (totalIn[0]?.total || 0) - (totalOut[0]?.total || 0);
      if (available < quantity) {
        return res.status(400).send({
          success: false,
          message: `Not enough stock. Available: ${available}`
        });
      }
    }
    // Save record
    const inventory = new inventoryModel({
      inventoryType,
      bloodGroup,
      quantity,
      userId: user._id,
      donorEmail: user.role !== "hospital" ? user.email : undefined,
      hospitalEmail: user.role === "hospital"? user.email : undefined,
    });
    await inventory.save();

    return res.status(201).send({
      success: true,
      message: "Inventory added successfully",
      inventory
    });
  } catch (error) {
    console.error("createInventoryController error:", error);
    res.status(500).send({ success: false, message: "Error in Inventory API", error });
  }
};


// Get all inventory
export const getInventoryController = async (req, res) => {
  try {
    const { inventoryType } = req.query; // get filter from query

    // Only fetch the requested type
    const filter = {};
    if (inventoryType) {
      filter.inventoryType = inventoryType.toLowerCase();
    }

    const inventory = await inventoryModel.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).send({
      success: true,
      message: "Inventory fetched successfully",
      inventory,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "Error fetching inventory", error });
  }
};



export const getDonars = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Find the donor/org by email
    const donor = await userModel.findOne({ email });
    if (!donor) {
      return res.status(404).json({
        success: false,
        message: "No donor/organization found with this email",
      });
    }

    // Find all donations by this donor/org
    const donations = await inventoryModel
      .find({ donorEmail:email })
      .populate("donor")
      .sort({ createdAt: -1 });
      console.log(donations);
    return res.status(200).json({
      success: true,
      message: "Donor details fetched successfully",
      donor,       // always return donor/org details
      donations,   // can be [] if no donations
    });
  } catch (error) {
    console.error("getDonars error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching donor data",
      error,
    });
  }
};

export const getHospitalRecords = async (req, res) => {
  try {
    const { email, role } = req.query;

    if (role !== 'hospital') {
      return res.send({
        message: "Not Applicable"
      });
    }

    const details = await inventoryModel.find({ hospitalEmail: email });

    if (!details || details.length === 0) {
      return res.send({
        message: "No Records Present"
      });
    }

    return res.send({
      success: true,
      details
    });

  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      error
    });
  }
};


export const getBloodInventoryDetails = async (req, res) => {
  try {
    // Debug: check DB connectivity & sample documents
    const allInventories = await inventoryModel.find({}).lean();
    console.log("✅ All Inventories Count:", allInventories.length);
    console.log("✅ Sample Inventory Record:", allInventories[0]);

    const allUsers = await userModel.find({}).lean();
    console.log("✅ All Users Count:", allUsers.length);
    console.log("✅ Sample User Record:", allUsers[0]);

    // Aggregation: IN totals per bloodGroup
    const inAgg = await inventoryModel.aggregate([
      { $match: { inventoryType: "in" } },
      { $group: { _id: "$bloodGroup", total: { $sum: "$quantity" } } },
      { $sort: { _id: 1 } }
    ]);

    // Aggregation: OUT totals per bloodGroup
    const outAgg = await inventoryModel.aggregate([
      { $match: { inventoryType: "out" } },
      { $group: { _id: "$bloodGroup", total: { $sum: "$quantity" } } },
      { $sort: { _id: 1 } }
    ]);

    console.log("✅ Aggregated IN Records:", inAgg);
    console.log("✅ Aggregated OUT Records:", outAgg);

    // User role counts
    const roleAgg = await userModel.aggregate([
      { $group: { _id: "$role", total: { $sum: 1 } } }
    ]);
    console.log("✅ User Counts:", roleAgg);

    // Map roles into explicit keys (handle common spellings)
    const roleCounts = { donors: 0, hospitals: 0, orgs: 0, total: 0 };
    roleAgg.forEach(r => {
      const role = String(r._id || "").toLowerCase();
      if (role.includes("donor") || role.includes("donar")) roleCounts.donors += r.total;
      else if (role.includes("hospital")) roleCounts.hospitals += r.total;
      else if (role.includes("org") || role.includes("organisation") || role.includes("organization")) roleCounts.orgs += r.total;
    });
    roleCounts.total = roleCounts.donors + roleCounts.hospitals + roleCounts.orgs;

    // Grand totals
    const totalIn = inAgg.reduce((s, x) => s + (x.total || 0), 0);
    const totalOut = outAgg.reduce((s, x) => s + (x.total || 0), 0);

    return res.status(200).json({
      success: true,
      inData: inAgg,       // array of { _id: 'A+', total: 13 }
      outData: outAgg,     // array of { _id: 'A+', total: 5 }
      roleCounts,          // { donors, hospitals, orgs, total }
      totalIn,
      totalOut
    });
  } catch (error) {
    console.error("❌ Error in getBloodInventoryDetails:", error);
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const AdminTask = async (req, res) => {
  try {
    const { type, task, id } = req.params; 

    if (type !== "donor") {
      return res.status(400).json({ message: "Unsupported type" });
    }

    // Get all donors
    if (task === "get") {
      const donors = await userModel.find({ role: "donar" }).select(
        "name email phone bloodGroup organization hospitalName"
      );
      return res.status(200).json(donors);
    }

    // Delete a donor
    if (task === "del") {
      if (!id) return res.status(400).json({ message: "Donor ID required" });
      await userModel.findByIdAndDelete(id);
      return res.status(200).json({ message: "Donor deleted successfully" });
    }

    // Update a donor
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
    console.error("AdminTask error:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};