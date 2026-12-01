import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const grupoId = searchParams.get("grupoId");
  const maestroId = searchParams.get("maestroId");
  if (!grupoId || !maestroId) return NextResponse.json({ error: "grupoId y maestroId requeridos" }, { status: 400 });
  const { data: grupo, error: grupoError } = await supabaseAdmin.from("grupos").select("id").eq("id", grupoId).eq("maestro_id", maestroId).single();
  if (grupoError || !grupo) return NextResponse.json({ error: "Grupo no encontrado" }, { status: 404 });
  const { data, error } = await supabaseAdmin.from("paquetes").select("*").eq("grupo_id", grupoId).eq("activo", true).order("created_at", { ascending: true });
  if (error) return NextResponse.json({ error: "Error al obtener paquetes" }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
  const { grupoId, maestroId, nombre, num_clases, precio } = await req.json();
  if (!grupoId || !maestroId || !nombre || !num_clases || precio === undefined) return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
  const { data: grupo, error: grupoError } = await supabaseAdmin.from("grupos").select("id").eq("id", grupoId).eq("maestro_id", maestroId).single();
  if (grupoError || !grupo) return NextResponse.json({ error: "Grupo no encontrado" }, { status: 404 });
  const { data, error } = await supabaseAdmin.from("paquetes").insert({ grupo_id: grupoId,