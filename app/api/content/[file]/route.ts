import { NextRequest, NextResponse } from "next/server";

let cachedData: Record<string, any> = {};
let lastFetch: Record<string, number> = {};

const CACHE_TIME = 1000 * 60 * 5;
const ALLOWED_FILES = ["about", "hobbies", "contacts", "skills", "projects", "welcome"];

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ file: string }> } // note le Promise ici
) {
  const { file } = await params; // ⚡ unwrap du promise

  if (!ALLOWED_FILES.includes(file)) {
    return NextResponse.json({ error: "Fichier non autorisé" }, { status: 403 });
  }

  if (cachedData[file] && Date.now() - (lastFetch[file] || 0) < CACHE_TIME) {
    return NextResponse.json(cachedData[file]);
  }

  try {
    const response = await fetch(
      `https://raw.githubusercontent.com/LaolouRavon-Laforest/portfolio-content/main/${file}.json`
    );

    if (!response.ok) throw new Error(`Impossible de récupérer ${file}.json`);

    const data = await response.json();

    cachedData[file] = data;
    lastFetch[file] = Date.now();

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
