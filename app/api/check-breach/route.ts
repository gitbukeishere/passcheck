import { NextResponse } from "next/server";
import {
  BreachCheckInputError,
  BreachCheckUpstreamError,
  checkPwnedPassword,
} from "@/lib/breachCheck";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON хүсэлт буруу байна." }, { status: 400 });
  }

  const password =
    typeof body === "object" && body !== null && "password" in body
      ? (body as { password: unknown }).password
      : undefined;

  try {
    const result = await checkPwnedPassword(password as string);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof BreachCheckInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (error instanceof BreachCheckUpstreamError) {
      return NextResponse.json(
        { error: "Алдагдсан нууц үгийн жагсаалтыг одоогоор шалгах боломжгүй байна." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { error: "Шалгалтын үед гэнэтийн алдаа гарлаа." },
      { status: 500 },
    );
  }
}
