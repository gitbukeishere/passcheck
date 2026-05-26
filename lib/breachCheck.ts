import { createHash } from "crypto";
import type { BreachCheckResult } from "@/lib/types";

export class BreachCheckInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BreachCheckInputError";
  }
}

export class BreachCheckUpstreamError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BreachCheckUpstreamError";
  }
}

export async function checkPwnedPassword(
  password: string,
): Promise<BreachCheckResult> {
  if (typeof password !== "string") {
    throw new BreachCheckInputError("Нууц үг текст хэлбэртэй байх ёстой.");
  }

  if (password.length === 0) {
    throw new BreachCheckInputError("Нууц үг оруулна уу.");
  }

  if (password.length > 256) {
    throw new BreachCheckInputError("Нууц үг 256 тэмдэгтээс ихгүй байх ёстой.");
  }

  const hash = createHash("sha1").update(password, "utf8").digest("hex").toUpperCase();
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);

  let response: Response;

  try {
    response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: {
        "Add-Padding": "true",
        "User-Agent": "Password-Threat-Checker",
      },
      cache: "no-store",
    });
  } catch {
    throw new BreachCheckUpstreamError("Алдагдсан нууц үгийн шалгалт түр боломжгүй байна.");
  }

  if (!response.ok) {
    throw new BreachCheckUpstreamError("Алдагдсан нууц үгийн шалгалт түр боломжгүй байна.");
  }

  let body: string;

  try {
    body = await response.text();
  } catch {
    throw new BreachCheckUpstreamError("Шалгалтын хариуг уншиж чадсангүй.");
  }
  const match = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [hashSuffix, count] = line.split(":");
      return { hashSuffix, count };
    })
    .find(({ hashSuffix }) => hashSuffix?.toUpperCase() === suffix);

  const count = match ? Number.parseInt(match.count, 10) || 0 : 0;

  return {
    breached: count > 0,
    count,
  };
}
