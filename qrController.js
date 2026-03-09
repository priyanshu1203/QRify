import QRCode from "../models/QRCode.js";
import shortid from "shortid";
import QR from "qrcode";

export const createQR = async (req, res) => {

  const { text, type } = req.body;

  try {

    const shortCode = shortid.generate();

    const qrImage = await QR.toDataURL(`http://localhost:5000/r/${shortCode}`);

    const newQR = await QRCode.create({

      user: req.user,
      text,
      type,
      shortId: shortCode

    });

    res.json({
      message: "QR created",
      qrImage,
      link: `/r/${shortCode}`
    });

  } catch (error) {

    res.status(500).json({ error: "QR generation failed" });

  }

};


export const getUserQR = async (req, res) => {

  try {

    const codes = await QRCode.find({ user: req.user });

    res.json(codes);

  } catch (error) {

    res.status(500).json({ error: "Cannot fetch QR codes" });

  }

};


export const redirectQR = async (req, res) => {

  const { id } = req.params;

  try {

    const qr = await QRCode.findOne({ shortId: id });

    if (!qr) {
      return res.send("QR not found");
    }

    res.redirect(qr.text);

  } catch (error) {

    res.status(500).send("Redirect error");

  }

};