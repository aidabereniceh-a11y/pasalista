export const runtime = "edge";

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabaseAdmin";

export async function PUT(req: NextRequest) {
  try {
    const { maestroId, mp_link, clabe, banco, titular } = await req.json();

    if (!maestroId) {
      return NextResponse.json({ error: "maestroId requerido" }, { status: 400 });
    }

    // Validar CLABE: si viene, debe tener exactamente 18 dígitos
    if (clabe && !/^\d{18}$/.test(clabe)) {
      return NextResponse.json({ error: "La CLABE debe tener exactamente 18 dígitos" }, { status: 400 });
    }

    // Validar mp_link: si viene, debe ser una URL de Mercado Pago
    if (mp_link && mp_link.trim()) {
      const urlLimpia = mp_link.trim();
      const esMpLink =
        urlLimpia.startsWith("https://mpago.la/") ||
        urlLimpia.startsWith("https://link.mercadopago.com.mx/") ||
        urlLimpia.startsWith("https://www.mercadopago.com.mx/") ||
        urlLimpia.startsWith("https://mercadopago.com.mx/");
      if (!esMpLink) {
        return NextResponse.json(
          { error: "El link de Mercado Pago no parece válido. Debe empezar con https://mpago.la/ o https://link.mercadopago.com.mx/" },
          { status: 400 }
        );
      }
    }

    const { error } = await supabaseAdmin
      .from("maestros")
      .update({
        mp_link: mp_link?.trim() || null,
        clabe: clabe?.trim() || null,
        banco: banco?.trim() || null,
        titular: titular?.trim() || null,
      })
      .eq("id", maestroId);

    if (error) {
      console.error("Error actualizando config cobro:", error);
      return NextResponse.json({ error: "No se pudo guardar la configuración" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error en PUT /api/maestros/cobro:", err);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
