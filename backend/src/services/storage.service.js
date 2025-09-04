import ImageKit from "imagekit";

let imagekit = null;

function getImageKitInstance() {
    if (!imagekit) {
        imagekit = new ImageKit({
            publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
        });
    }
    return imagekit;
}

async function uploadFile(file, fileName) {
    const imagekitInstance = getImageKitInstance();
    const result = await imagekitInstance.upload({
        file: file,
        fileName: fileName
    });
    return result;
}

export { uploadFile };