import { connectDB } from "@/lib/db";
import { UserSchema } from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import bycrypt from "bcryptjs"

export async function POST(req: NextRequest) {
  const { username, email, password } = await req.json();

  if (!username || !email || !password) {
    return NextResponse.json({ message: "Barcha maydonlarni kiritish shart" });
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (foundUser) {
    return NextResponse.json({
      message: "Siz allaqachon ro'yxatdan o'tkansiz, login qilishingiz mumkin",
    });
  }

  const randomCode = Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 10)
  ).join("");

  console.log(randomCode);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "salimovg532@gmail.com",
      pass: process.env.PASS,
    },
  })

    await UserSchema.create({
    username,
    email,
    password: await bycrypt.hash(password, 12),
    otp: randomCode,
    otpTime: new Date(Date.now() + 1200000),
  });

  await transporter.sendMail({
    subject: "Gayrat",
    from: "salimovg532@gmail.com",
    to: email,
    html: `
    <h1>tasdiqlash kodi: <b>${randomCode}</b></h1>
    `
  })

  return NextResponse.json({ message: "Tasdiqlash kodi emailingizga yuborildi, Email:" + email});
}