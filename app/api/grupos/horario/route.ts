export const runtime = "edge";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

// PUT /api/grupos/horario — guardar horario de un grupo
export async function PUT(req: NextRequest) {
  const { grupoId, maestroId, horario_dias, horario_hora } = await req.json();

  if (!grupoId || !maestroId) {
    return NextResponse.json({ error: "Faltan campos" }, { status: 400 });
  }

  // Verificar que el grupo pertenece al maestro
  const { data: grupo, error: errGrupo } = await supabaseAdmin
    .from("grupos")
    .select("id")
    .eq("id", grupoId)
    .eq("maestro_id", maestroId)
    .maybeSingle();

  if (errGrupo || !grupo) {
    return NextResponse.json({ error: "Grupo no encontrado o sin acceso" }, { status: 403 });
  }

  const { data, error } = await supabaseAdmin
    .from("grupos")
    .update({
      horario_dias: horario_dias || [],
      horario_hora: horario_hora || null,
    })
    .eq("id", grupoId)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ grupo: data });
}