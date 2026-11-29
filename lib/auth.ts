import jwt from "jsonwebtoken"
import { cookies } from "next/headers";

type UserPayload = {
  email: string;
  username: string;
}

export async function tokenGenerator(payload: UserPayload): Promise<string> {
  const token = jwt.sign(payload, process.env.SECRET as string, {expiresIn: '10d'})

  const cookieStore = await cookies()
  cookieStore.set("token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 10
  })

  return token
}