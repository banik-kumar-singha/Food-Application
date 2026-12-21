import ImageKit from "@imagekit/nodejs";

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const uploadFile = async (buffer, fileName) => {
  const response = await client.files.upload({
    file: buffer.toString("base64"),
    fileName,
  });
  console.log(`uploadfile response : ${response}`);
  
  return response;
};

export { uploadFile };

/* on calling the uploadFile function
// Upload the image from the request to ImageKit and get back its public URL
const url = await uploadFile(
    // Multer stores the uploaded image in memory; buffer holds its raw bytes
    req.file.buffer,
    // Build a unique filename: current time in ms + original name, so uploads don't overwrite each other
    `${Date.now()}-${req.file.originalname}`
  );
// url now holds the address of the uploaded image, ready to send back to the client
*/


/*import ImageKit from "@imagekit/nodejs";
import fs from "fs";

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});

const uploadFile = async (file, fileName) => {
  await client.files.upload({
    file: fs.createReadStream(file),
    fileName: fileName,
  });
};

console.log(uploadFile);

export {uploadFile}*/