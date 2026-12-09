export const runtime = "edge";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

// PUT /api/grupos/inscripcion — guardar el monto de inscripción por defecto de una actividad
// Solo afecta inscripciones nuevas: los pagos ya registrados guardan su propio monto.
export async function PUT(req: NextRequest) {
  const { grupoId, maestroId, monto_inscripcion } = await req.json();

  if (!grupoId || !maestroId) {
    return NextResponse.json({ error: "Faltan campos" }, { status: 400 });
  }

  let monto: number | null = null;
  if (monto_inscripcion !== null && monto_inscripcion !== undefined && monto_inscripcion !== "") {
    monto = parseFloat(monto_inscripcion);
    if (isNaN(monto) || monto < 0) {
      return NextResponse.json({ error: "Monto inválido" }, { status: 400 });
    }
  }

  // Verificar que el grupo pertenece al maestro y es de academia
  const { data: grupo, error: errGrupo } = await supabaseAdmin
    .from("grupos")
    .select("id, tipo")
    .eq("id", grupoId)
    .eq("maestro_id", maestroId)
    .maybeSingle();

  if (errGrupo || !grupo) {
    return NextResponse.json({ error: "Grupo no encontrado o sin acceso" }, { status: 403 });
  }
  if (grupo.tipo !== "academia") {
    return NextResponse.json({ error: "La inscripción solo aplica a academias" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("grupos")
    .update({ monto_inscripcion: monto })
    .eq("id", grupoId)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ grupo: data });
}
