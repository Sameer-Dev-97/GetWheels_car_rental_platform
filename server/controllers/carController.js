import Car from "../models/Car.js";

// ✅ Add a new car
export const addCar = async (req, res) => {
  try {
    const carData = JSON.parse(req.body.carData);
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    if (!image) {
      return res.status(400).json({ success: false, message: "Image upload failed" });
    }

    const car = new Car({
      ...carData,
      image: image,
    });

    await car.save();

    return res.json({
      success: true,
      message: "Car added successfully!",
      car,
    });
  } catch (error) {
    console.error("Error adding car:", error);
    return res
      .status(500)
      .json({ success: false, message: error.message || "Internal Server Error" });
  }
};

// ✅ Get a car by ID
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res
        .status(404)
        .json({ success: false, message: "Car not found" });
    }
    return res.json({ success: true, car });
  } catch (error) {
    console.error("Error getting car:", error);
    return res
      .status(500)
      .json({ success: false, message: error.message || "Internal Server Error" });
  }
};
