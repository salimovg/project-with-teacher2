import { connectDB } from "@/lib/db";
import { UserSchema } from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import { tokenGenerator } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { email, otp } = await req.json();

  if (!email || !otp) {
    return NextResponse.json({ message: "Email va otp bo'lishi shart" });
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (!foundUser) {
    return NextResponse.json({ message: "Foydalanuvchi topilmadi" });
  }

  if (foundUser.otpTime && Date.now() > foundUser.otpTime.getTime()) {
    return NextResponse.json({ message: "Tasdiqlash kodi eskirgan" });
  }

  if (foundUser.otp !== String(otp)) {
    return NextResponse.json({ message: "Tasdiqlash kodi xato" });
  }

  foundUser.isVerified = true;
  foundUser.otp = undefined;
  foundUser.otpTime = undefined;
  await foundUser.save();

  await tokenGenerator({
    id: String(foundUser.id),
    email: foundUser.email,
  });

  foundUser.isVeryfied = true
  foundUser.otp = ""
  foundUser.otpTime = 0

  return NextResponse.json({ message: "verify" });
}