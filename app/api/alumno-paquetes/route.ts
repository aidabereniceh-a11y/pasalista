@'
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const grupoId = searchParams.get("grupoId");
  if (!grupoId) return NextResponse.json({ error: "grupoId requerido" }, { status: 400 });
  const { data, error } = await supabaseAdmin.from("alumno_paquetes").select(`id, alumno_id, paquete_id, clases_restantes, fecha_inicio, activo, created_at, paquetes ( id, nombre, num_clases, precio, grupo_id ), alumnos ( id, nombre )`).eq("paquetes.grupo_id", grupoId);
  if (error) return NextResponse.json({ error: "Error al obtener alumno_paquetes" }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
  const { alumnoId, paqueteId } = await req.json();
  if (!alumnoId || !paqueteId) return NextResponse.json({ error: "alumnoId y paqueteId requeridos" }, { status: 400 });
  const { data: paquete, error: paqueteError } = await supabaseAdmin.from("paquetes").select("id, num_clases, activo").eq("id", paqueteId).single();
  if (paqueteError || !paquete) return NextResponse.json({ error: "Paquete no encontrado" }, { status: 404 });
  if (!paquete.activo) return NextResponse.json({ error: "El paquete no está activo" }, { status: 400 });
  const { data, error } = await supabaseAdmin.from("alumno_paquetes").insert({ alumno_id: alumnoId, paquete_id: paqueteId, clases_restantes: paquete.num_clases, fecha_inicio: new Date().toISOString().split("T")[0], activo: true }).select().single();
  if (error) return NextResponse.json({ error: "Error al asignar paquete" }, { status: 500 });
  return NextResponse.json(data);
}
'@ | Set-Content "app\api\alumno-paquetes\route.ts" -Encoding UTF8