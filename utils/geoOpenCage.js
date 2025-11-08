const createHttpError = require("http-errors");
const opencageApiClient = require("opencage-api-client");

const geoOpenCage = async (address) => {
  try {
    const data = await opencageApiClient.geocode({
      q: address,
      key: process.env.OPENCAGE_API_KEY,
    });
    console.log(data.results[0]);
    return data.results[0];
  } catch (error) {
    throw createHttpError.BadRequest(
      `Lỗi kết nối đến OpenCage: ${error.message.red.underline.bold}`
    );
  }
};

module.exports = {
  geoOpenCage,
};
