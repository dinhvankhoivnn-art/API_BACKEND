const mongoose = require("mongoose");
const { default: slugify } = require("slugify");

const BootcampSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Vui lòng nhập tên khóa học"],
      unique: true,
      trim: true,
      maxlength: [50, "Tên khóa học không được quá 50 ký tự"],
    },
    slug: String,
    description: {
      type: String,
      required: [true, "Vui lòng nhập mô tả khóa học"],
      maxlength: [500, "Mô tả khóa học không được quá 500 ký tự"],
      trim: true,
    },
    website: {
      type: String,
      match: [
        /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
        "Vui lòng nhập đúng định dạng URL với HTTP hoặc HTTPS",
      ],
    },
    phone: {
      type: String,
      maxlength: [20, "Số điện thoại không được quá 20 ký tự"],
    },
    email: {
      type: String,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Vui lòng nhập đúng định dạng email",
      ],
    },
    address: {
      type: String,
      required: [true, "Vui lòng nhập địa chỉ"],
    },
    location: {
      // GeoJSON Point
      type: {
        type: String,
        enum: ["Point"],
        required: false,
      },
      coordinates: {
        type: [Number],
        required: false,
        index: "2dsphere",
      },
      formattedAddress: String,
      street: String,
      city: String,
      state: String,
      zipcode: String,
      country: String,
    },
    careers: {
      // Array of strings
      type: [String],
      required: true,
      enum: [
        "Web Development",
        "Mobile Development",
        "UI/UX",
        "Data Science",
        "Business",
        "Other",
      ],
    },
    averageCost: Number,
    photo: {
      type: String,
      default: "no-photo.jpg",
    },
    housing: {
      type: Boolean,
      default: false,
    },
    jobAssistance: {
      type: Boolean,
      default: false,
    },
    jobGuarantee: {
      type: Boolean,
      default: false,
    },
    acceptGi: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);
// ! sử dụng Hook để tạo slugify
BootcampSchema.pre("save", function (next) {
  this.slug = slugify(this.name, {
    lower: true,
    locale: "vi",
    strict: true,
    trim: true,
  });
  next();
});

const Bootcamp = mongoose.model("Bootcamp", BootcampSchema);

module.exports = Bootcamp;
