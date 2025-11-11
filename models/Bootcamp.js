const mongoose = require("mongoose");
const slugify = require("slugify");
const mongooseAutopopulate = require("mongoose-autopopulate");
const { geoOpenCage } = require("../utils/geoOpenCage"); // tên file đúng là geoOpenAge hay geoOpenCage? Check lại nha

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
      maxlength: [500, "Mô tả không được quá 500 ký tự"],
      trim: true,
    },
    website: {
      type: String,
      match: [
        /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
        "Vui lòng nhập URL hợp lệ (có http/https)",
      ],
    },
    phone: {
      type: String,
      maxlength: [20, "Số điện thoại không quá 20 ký tự"],
    },
    email: {
      type: String,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Email không hợp lệ",
      ],
    },
    address: {
      type: String,
      required: [true, "Vui lòng nhập địa chỉ"],
    },
    location: {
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
    housing: { type: Boolean, default: false },
    jobAssistance: { type: Boolean, default: false },
    jobGuarantee: { type: Boolean, default: false },
    acceptGi: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
// // ! reverse populate with virtuals
// BootcampSchema.virtual("courses", {
//   //! sử dụng field ảo => courses
//   ref: "Course", // ! tham chiếu model Course
//   localField: "_id", // ! field của Bootcamp
//   foreignField: "bootcamp", // ! field bootcamp của model Course
//   justOne: false, //! trả về tất cả courses
// });

// ! xoá toàn bộ Course
BootcampSchema.pre(
  "deleteOne",
  {
    document: true,
    query: false,
  },
  async function (next) {
    console.log(`Bootcamp ${this._id} is being removed`);
    await mongoose.model("Course").deleteMany({ bootcamp: this._id });
    next();
  }
);
// ! tạo field ảo courses trên Bootcamp [CHÚ Ý]

BootcampSchema.virtual("courses", {
  ref: "Course",
  localField: "_id",
  foreignField: "bootcamp",
  justOne: false,
}).options.autopopulate = {
  select: "title description weeks tuition", // CHỈ LẤY 3 FIELD
  sort: { createdAt: -1 },
};
BootcampSchema.plugin(mongooseAutopopulate);
// Tạo slug từ name
BootcampSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, {
      lower: true,
      locale: "vi",
      strict: true,
      trim: true,
    });
  }
  next();
});

// Geocoding: chuyển address → location (GeoJSON)
BootcampSchema.pre("save", async function (next) {
  // ! kiểm tra trường address . nếu không có vẫn cho qua
  if (!this.isModified("address")) return next();

  try {
    // Call OpenCage Geocoding API
    const geoData = await geoOpenCage(this.address);
    // ! kiểm tra điều kiện
    if (!geoData || !geoData.geometry) {
      console.log("Geocoding thất bại cho địa chỉ:", this.address);
      return next(); // vẫn cho save, không bắt lỗi
    }
    // ! destructuring object
    const { lat, lng } = geoData.geometry;
    const { components, formatted, annotations } = geoData;
    //  ! gắn dữ liệu
    this.location = {
      type: "Point",
      coordinates: [lng, lat], // MongoDB: [longitude, latitude]
      formattedAddress: formatted || this.address,
      street: components.city || components.street || "Không có dữ liệu ",
      city:
        components.city ||
        components.town ||
        components.village ||
        "Không xác định",
      state: components.country || components.province || "Không có dữ liệu",
      zipcode: components.country_code || "Không có dữ liệu",
      country: components.country || "Việt Nam",
    };

    console.log("GEOCODED SUCCESS:", this.address);
    console.log(`→ [${lng}, ${lat}] ${this.location.formattedAddress}`);

    // Không cần lưu address nữa nếu muốn (tùy mày)
    // this.address = undefined; // nếu muốn ẩn address gốc

    next();
  } catch (err) {
    console.error("Lỗi geocoding:", err.message);
    next(); // vẫn cho save dù lỗi
  }
});

module.exports = mongoose.model("Bootcamp", BootcampSchema);
