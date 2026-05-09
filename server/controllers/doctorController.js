import Doctor from '../models/Doctor.js';

// @desc    Get all approved doctors
// @route   GET /api/doctors
// @access  Public
export const getDoctors = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          specialization: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const doctors = await Doctor.find({ ...keyword, isApproved: true }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Public
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).select('-password');
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update doctor availability
// @route   PUT /api/doctors/availability
// @access  Private/Doctor
export const updateAvailability = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.user._id);
    if (doctor) {
      doctor.availability = req.body.availability || doctor.availability;
      const updatedDoctor = await doctor.save();
      res.json({
        _id: updatedDoctor._id,
        availability: updatedDoctor.availability,
      });
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
