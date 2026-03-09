import QRCode from "qrcode";

const generateQR = async (data) => {

  try {

    // convert the text/link into a QR image
    const qrImage = await QRCode.toDataURL(data);

    return qrImage;

  } catch (error) {

    console.log("QR generation error:", error);
    return null;

  }

};

export default generateQR;