import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import { UserSchema } from "@/models/User";
import { sentCode } from "@/lib/mail";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { massage: "Barcha maydonalarni to'ldiring" },
      { status: 400 },
    );
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (!foundUser) {
    return NextResponse.json(
      {
        massage: "Foydalanuchi topilmadi ro'yxatdan o'ting",
      },
      { status: 401 },
    );
  }

  const decode = await bcrypt.compare(password, foundUser.password);

  if (decode && foundUser.isVerified) {
    const randomCode = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 9),
    ).join("");
    foundUser.otp = randomCode;
    foundUser.otpTime = Date.now() + 190000;
    await foundUser.save();
    await sentCode(email, randomCode);
    return NextResponse.json({
      massage: "Emailingizga tasdiqlash kodi yuborildi",
    });
  } else {
    return NextResponse.json(
      {
        massage: "Parol noto'g'ri yoki tasdiqdan o'tmagansiz",
      },
      { status: 401 },
    );
  }
}
