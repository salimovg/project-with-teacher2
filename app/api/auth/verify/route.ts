import { UserSchema } from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, otp } = await req.json()

  if(!email || !otp) {
    return NextResponse.json({message: "Email va otp bo'lishi shart"})
  }

  const foundUser = await UserSchema.findOne({email})

  if(!foundUser) {
    return NextResponse.json({message: "Foydalanuvchi topilmadi"})
  }

  if(foundUser.otpTime && Date.now() > foundUser.otpTime) {

  }

  return NextResponse.json({message: "verify"})
}