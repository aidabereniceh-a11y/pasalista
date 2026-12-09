"use client";
import { useState, useEffect, useRef } from "react";
import PersonalizarGafetes from "../../components/PersonalizarGafetes";

export default function Dashboard() {
  const [maestro, setMaestro] = useState<any>(null);
  const [grupos, setGrupos] = useState<any[]>([]);
  const [mostrarFormGrupo, setMostrarFormGrupo] = useState(false);
  const [tipoNuevoGrupo, setTipoNuevoGrupo] = useState<"escuela" | "academia">("escuela");
  const [grado, setGrado] = useState("1");
  const [grupo, setGrupo] = useState("A");
  const [nivelEducativo, setNivelEducativo] = useState("primaria");
  const [asignatura, setAsignatura] = useState("");
  const [etiqueta, setEtiqueta] = useState("");
  const [grupoDuplicado, setGrupoDuplicado] = useState<string>("");
  const [alumnos, setAlumnos] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [color, setColor] = useState("");
  const [grupoAEliminar, setGrupoAEliminar] = useState<any>(null);
  const [eliminando, setEliminando] = useState(false);
  const [errorEliminar, setErrorEliminar] = useState("");
  const [mostrarModalPago, setMostrarModalPago] = useState(false);
  const [cargandoPago, setCargandoPago] = useState(false);
  const [cargandoCancelar, setCargandoCancelar] = useState(false);
  const [mostrarConfirmCancelar, setMostrarConfirmCancelar] = useState(false);
  const [generandoGafetesId, setGenerandoGafetesId] = useState<number | null>(null);
  const [avisoGafetes, setAvisoGafetes] = useState<{ fondo: string; borde: string; texto: string } | null>(null);
  const avisoProcesado = useRef(false);
  const [gafetesAPersonalizar, setGafetesAPersonalizar] = useState<{ grupo: any; alumnos: any[] } | null>(null);

  const [grupoEditando, setGrupoEditando] = useState<any>(null);
  const [editNivel, setEditNivel] = useState("primaria");
  const [editAsignatura, setEditAsignatura] = useState("");
  const [editEtiqueta, setEditEtiqueta] = useState("");
  const [guardandoEdicion, setGuardandoEdicion] = useState(false);
  const [mensajeEdicion, setMensajeEdicion] = useState("");

  const [grupoGestionando, setGrupoGestionando] = useState<any>(null);
  const [alumnosGestion, setAlumnosGestion] = useState<any[]>([]);
  const [cargandoAlumnosGestion, setCargandoAlumnosGestion] = useState(false);
  const [nuevosAlumnos, setNuevosAlumnos] = useState("");
  const [agregandoAlumnos, setAgregandoAlumnos] = useState(false);
  const [mensajeGestion, setMensajeGestion] = useState("");
  const [colorGestion, setColorGestion] = useState("");
  const [dandoDeBajaId, setDandoDeBajaId] = useState<number | null>(null);
  const [alumnoABaja, setAlumnoABaja] = useState<any>(null);

  // --- Ficha del alumno ---
  const [fichaAlumno, setFichaAlumno] = useState<any>(null);
  const [editFicha, setEditFicha] = useState({
    tutor_nombre: "",
    tutor_whatsapp: "",
    fecha_inscripcion: "",
    notas: "",
  });
  const [guardandoFicha, setGuardandoFicha] = useState(false);
  const [mensajeFicha, setMensajeFicha] = useState("");
  const [colorFicha, setColorFicha] = useState("");

  // --- Paquetes (academia) ---
  const [grupoPaquetes, setGrupoPaquetes] = useState<any>(null);
  const [paquetesGrupo, setPaquetesGrupo] = useState<any[]>([]);
  const [cargandoPaquetes, setCargandoPaquetes] = useState(false);
  const [nuevoPaqNombre, setNuevoPaqNombre] = useState("");
  const [nuevoPaqClases, setNuevoPaqClases] = useState("");
  const [nuevoPaqPrecio, setNuevoPaqPrecio] = useState("");
  const [creandoPaquete, setCreandoPaquete] = useState(false);
  const [mensajePaquetes, setMensajePaquetes] = useState("");
  const [colorMsgPaquetes, setColorMsgPaquetes] = useState("");
  // Asignación de paquete a alumno
  const [alumnosParaPaquete, setAlumnosParaPaquete] = useState<any[]>([]);
  const [alumnosPaqueteActivo, setAlumnosPaqueteActivo] = useState<Map<number, any>>(new Map());
  const [asignandoAlumnoId, setAsignandoAlumnoId] = useState<number | null>(null);

  // --- Horario (academia) ---
  const [grupoHorario, setGrupoHorario] = useState<any>(null);
  const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  const [horarioDias, setHorarioDias] = useState<string[]>([]);
  const [horarioHora, setHorarioHora] = useState("");
  const [guardandoHorario, setGuardandoHorario] = useState(false);
  const [mensajeHorario, setMensajeHorario] = useState("");

  // --- Configuración de cobro ---
  const [mostrarConfigCobro, setMostrarConfigCobro] = useState(false);
  const [editMpLink, setEditMpLink] = useState("");
  const [editClabe, setEditClabe] = useState("");
  const [editBanco, setEditBanco] = useState("");
  const [editTitular, setEditTitular] = useState("");
  const [guardandoCobro, setGuardandoCobro] = useState(false);
  const [mensajeCobro, setMensajeCobro] = useState("");
  const [colorMsgCobro, setColorMsgCobro] = useState("");

  // --- Modal Cobrar (por paquete) ---
  const [modalCobro, setModalCobro] = useState<{ paquete: any; grupo: any } | null>(null);
  const [copiado, setCopiado] = useState<string | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("maestro");
    if (!data) { window.location.href = "/login"; return; }
    const m = JSON.parse(data);
    verificarVigenciaPremium(m);
  }, []);

  const verificarVigenciaPremium = async (m: any) => {
    try {
      const res = await fetch("/api/verificar-vigencia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maestroId: m.id }),
      });
      const data = await res.json();
      if (res.ok && data.maestro) {
        localStorage.setItem("maestro", JSON.stringify(data.maestro));
        setMaestro(data.maestro);
        cargarGrupos(data.maestro.id);
        return;
      }
    } catch {
      // si falla la verificacion, seguimos con los datos locales
    }
    setMaestro(m);
    cargarGrupos(m.id);
  };

  const cargarGrupos = async (maestroId: number) => {
    const res = await fetch(`/api/grupos?maestroId=${maestroId}`);
    const data = await res.json();
    const lista = data.grupos || [];
    setGrupos(lista);
    return lista as any[];
  };

  // Al regresar de Mercado Pago (?gafetes=ok|pendiente|error&grupo=ID)
  useEffect(() => {
    if (!maestro?.id || avisoProcesado.current) return;
    const params = new URLSearchParams(window.location.search);
    const estado = params.get("gafetes");
    if (!estado) return;
    avisoProcesado.current = true;
    const grupoId = params.get("grupo");
    window.history.replaceState(null, "", "/dashboard");

    if (estado === "error") {
      setAvisoGafetes({ fondo: "rgba(239,68,68,0.15)", borde: "rgba(239,68,68,0.4)", texto: "❌ El pago de los gafetes no se completó. No se hizo ningún cobro. Puedes intentarlo de nuevo." });
      return;
    }

    if (estado === "pendiente") {
      setAvisoGafetes({ fondo: "rgba(245,158,11,0.15)", borde: "rgba(245,158,11,0.4)", texto: "⏳ Tu pago está pendiente (OXXO o transferencia). En cuanto Mercado Pago lo confirme, se activará el botón \"Descargar gafetes\". Puede tardar hasta 1 día hábil." });
      return;
    }

    if (estado === "ok") {
      setAvisoGafetes({ fondo: "rgba(99,102,241,0.15)", borde: "rgba(99,102,241,0.4)", texto: "✅ Pago recibido. Estamos confirmando tus gafetes con Mercado Pago…" });
      let intentos = 0;
      const revisar = async () => {
        intentos++;
        try {
          const lista = await cargarGrupos(maestro.id);
          const g = lista.find((x: any) => String(x.id) === String(grupoId));
          if (g?.gafetes_pagado) {
            setAvisoGafetes({ fondo: "rgba(34,197,94,0.15)", borde: "rgba(34,197,94,0.4)", texto: `🎉 ¡Listo! Los gafetes de ${nombreGrupo(g)} ya están desbloqueados. Da clic en "🪪 Descargar gafetes".` });
            return;
          }
        } catch {
          // si falla una revisión, seguimos intentando
        }
        if (intentos < 20) {
          setTimeout(revisar, 3000);
        } else {
          setAvisoGafetes({ fondo: "rgba(245,158,11,0.15)", borde: "rgba(245,158,11,0.4)", texto: "⏳ Tu pago se recibió, pero la confirmación está tardando. Recarga esta página en unos minutos. Si en 1 hora no se desbloquean tus gafetes, escríbenos por WhatsApp y lo revisamos." });
        }
      };
      revisar();
    }
  }, [maestro?.id]); // eslint-disable-line

  const crearGrupo = async (confirmarDuplicado = false) => {
    if (cargando) return;
    if (!alumnos.trim()) { setColor("#ef4444"); setMensaje("Agrega los nombres de los alumnos"); return; }
    setCargando(true);
    setMensaje("");

    const listaAlumnos = alumnos.split("\n");
    const res = await fetch("/api/grupos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        maestroId: maestro.id,
        grado,
        grupo,
        alumnos: listaAlumnos,
        nivelEducativo: tipoNuevoGrupo === "academia" ? "academia" : nivelEducativo,
        asignatura: asignatura.trim(),
        etiqueta: etiqueta.trim(),
        confirmarDuplicado,
        tipo: tipoNuevoGrupo,
      }),
    });
    const data = await res.json();

    if (res.status === 409 && data.duplicado) {
      setGrupoDuplicado(data.error || "Ya tienes un grupo con ese nombre.");
      setCargando(false);
      return;
    }

    if (!res.ok) {
      setColor("#ef4444");
      setMensaje(data.error || "Error al crear el grupo");
      setCargando(false);
      return;
    }

    setColor("#22c55e");
    setMensaje("Grupo creado correctamente");
    setAlumnos("");
    setAsignatura("");
    setEtiqueta("");
    setGrupoDuplicado("");
    setMostrarFormGrupo(false);
    cargarGrupos(maestro.id);
    setCargando(false);
  };

  const abrirEdicion = (g: any) => {
    setGrupoEditando(g);
    setEditNivel(g.nivel_educativo || "primaria");
    setEditAsignatura(g.asignatura || "");
    setEditEtiqueta(g.etiqueta || "");
    setMensajeEdicion("");
  };

  const guardarEdicion = async () => {
    if (!grupoEditando || guardandoEdicion) return;
    setGuardandoEdicion(true);
    setMensajeEdicion("");
    const gradoNum = parseInt(String(grupoEditando.grado), 10) || 1;
    const res = await fetch("/api/grupos/nivel", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grupo_id: grupoEditando.id,
        maestro_id: maestro.id,
        nivel_educativo: grupoEditando.tipo === "academia" ? "academia" : editNivel,
        grado: gradoNum,
        asignatura: editAsignatura.trim(),
        etiqueta: editEtiqueta.trim(),
      }),
    });
    const data = await res.json();
    setGuardandoEdicion(false);
    if (!res.ok) {
      setMensajeEdicion(data.error || "No se pudo guardar");
      return;
    }
    setGrupoEditando(null);
    cargarGrupos(maestro.id);
  };

  const abrirEliminarGrupo = (g: any) => {
    setErrorEliminar("");
    setGrupoAEliminar(g);
  };

  const cerrarEliminarGrupo = () => {
    if (eliminando) return;
    setErrorEliminar("");
    setGrupoAEliminar(null);
  };

  const eliminarGrupo = async () => {
    if (!grupoAEliminar || eliminando) return;
    setEliminando(true);
    setErrorEliminar("");
    const grupoBorrado = grupoAEliminar;

    try {
      const res = await fetch(`/api/grupos/${grupoBorrado.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maestroId: maestro.id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "No se pudo eliminar el grupo.");
      }

      const lista = await cargarGrupos(maestro.id);
      if (lista.some((x: any) => String(x.id) === String(grupoBorrado.id))) {
        throw new Error("El grupo no se pudo eliminar. Intenta de nuevo o escríbenos por WhatsApp.");
      }

      setGrupoAEliminar(null);
      setAvisoGafetes({ fondo: "rgba(34,197,94,0.15)", borde: "rgba(34,197,94,0.4)", texto: `🗑️ El grupo ${nombreGrupo(grupoBorrado)} y toda su información se eliminaron correctamente.` });
    } catch (err: any) {
      setErrorEliminar(err?.message || "No se pudo eliminar el grupo. Intenta de nuevo.");
    } finally {
      setEliminando(false);
    }
  };

  const handleGafetes = async (g: any) => {
    if (g.gafetes_pagado) {
      if (generandoGafetesId) return;
      setGenerandoGafetesId(g.id);
      try {
        const res = await fetch(`/api/alumnos?grupoId=${g.id}&maestroId=${maestro.id}`);
        const data = await res.json();
        const alumnosGrupo = (data.alumnos || [])
          .filter((a: any) => a.activo !== false)
          .map((a: any) => ({ id: a.id, nombre: a.nombre }));

        if (!res.ok || alumnosGrupo.length === 0) {
          alert(data.error || "Este grupo no tiene alumnos activos para generar gafetes.");
          return;
        }

        setGafetesAPersonalizar({ grupo: g, alumnos: alumnosGrupo });
      } catch {
        alert("No se pudieron generar los gafetes. Intenta de nuevo.");
      } finally {
        setGenerandoGafetesId(null);
      }
      return;
    }

    const res = await fetch("/api/gafetes/pago", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grupoId: g.id,
        grupoNombre: g.nombre,
        maestroId: maestro.id,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.url) {
      alert(data.error || "No se pudo iniciar el pago. Intenta de nuevo.");
      return;
    }
    window.location.href = data.url;
  };

  const irAPagarManual = async () => {
    setCargandoPago(true);
    const respuesta = await fetch("/api/pago", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ maestroId: maestro.id, maestroEmail: maestro.email }),
    });
    const data = await respuesta.json();
    window.location.href = data.url;
  };

  const irASuscripcion = async () => {
    setCargandoPago(true);
    const respuesta = await fetch("/api/pago/suscripcion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ maestroId: maestro.id, maestroEmail: maestro.email }),
    });
    const data = await respuesta.json();
    window.location.href = data.url;
  };

  const cancelarSuscripcion = async () => {
    if (cargandoCancelar) return;
    setCargandoCancelar(true);
    const res = await fetch("/api/cancelar-suscripcion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ maestroId: maestro.id }),
    });
    if (res.ok) {
      const m = { ...maestro, preapproval_id: null };
      setMaestro(m);
      localStorage.setItem("maestro", JSON.stringify(m));
    }
    setMostrarConfirmCancelar(false);
    setCargandoCancelar(false);
  };

  const cerrarSesion = () => { localStorage.removeItem("maestro"); window.location.href = "/login"; };

  const abrirGestionAlumnos = (g: any) => {
    setGrupoGestionando(g);
    setNuevosAlumnos("");
    setMensajeGestion("");
    cargarAlumnosGestion(g.id);
  };

  const cargarAlumnosGestion = async (grupoId: number) => {
    setCargandoAlumnosGestion(true);
    const res = await fetch(`/api/alumnos?grupoId=${grupoId}&maestroId=${maestro.id}`);
    const data = await res.json();
    setAlumnosGestion((data.alumnos || []).filter((a: any) => a.activo !== false));
    setCargandoAlumnosGestion(false);
  };

  const agregarAlumnosGestion = async () => {
    if (agregandoAlumnos || !grupoGestionando) return;
    if (!nuevosAlumnos.trim()) {
      setColorGestion("#ef4444");
      setMensajeGestion("Agrega al menos un nombre");
      return;
    }
    setAgregandoAlumnos(true);
    setMensajeGestion("");

    const res = await fetch("/api/alumnos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grupoId: grupoGestionando.id,
        maestroId: maestro.id,
        nombres: nuevosAlumnos.split("\n"),
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      setColorGestion("#ef4444");
      setMensajeGestion(data.error || "Error al agregar alumnos");
      setAgregandoAlumnos(false);
      return;
    }

    setColorGestion("#22c55e");
    setMensajeGestion("Alumnos agregados correctamente");
    setNuevosAlumnos("");
    cargarAlumnosGestion(grupoGestionando.id);
    setAgregandoAlumnos(false);
  };

  const confirmarBajaAlumno = async () => {
    if (!alumnoABaja || !grupoGestionando || dandoDeBajaId) return;
    setDandoDeBajaId(alumnoABaja.id);

    const res = await fetch(`/api/alumnos/${alumnoABaja.id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ maestroId: maestro.id }),
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.error || "No se pudo dar de baja al alumno");
    }

    setAlumnoABaja(null);
    setDandoDeBajaId(null);
    cargarAlumnosGestion(grupoGestionando.id);
  };

  // --- Ficha del alumno ---
  const abrirFicha = (a: any) => {
    setFichaAlumno(a);
    setEditFicha({
      tutor_nombre: a.tutor_nombre || "",
      tutor_whatsapp: a.tutor_whatsapp || "",
      fecha_inscripcion: a.fecha_inscripcion || "",
      notas: a.notas || "",
    });
    setMensajeFicha("");
    setColorFicha("");
  };

  const guardarFicha = async () => {
    if (!fichaAlumno || guardandoFicha) return;
    setGuardandoFicha(true);
    setMensajeFicha("");

    const res = await fetch(`/api/alumnos/${fichaAlumno.id}/ficha`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        maestroId: maestro.id,
        tutor_nombre: editFicha.tutor_nombre.trim(),
        tutor_whatsapp: editFicha.tutor_whatsapp.trim(),
        fecha_inscripcion: editFicha.fecha_inscripcion || null,
        notas: editFicha.notas.trim(),
      }),
    });
    const data = await res.json();
    setGuardandoFicha(false);

    if (!res.ok) {
      setColorFicha("#ef4444");
      setMensajeFicha(data.error || "No se pudo guardar");
      return;
    }

    setColorFicha("#22c55e");
    setMensajeFicha("Guardado correctamente");
    setAlumnosGestion((prev) =>
      prev.map((a) => a.id === fichaAlumno.id ? { ...a, ...editFicha } : a)
    );
    setFichaAlumno((prev: any) => ({ ...prev, ...editFicha }));
  };

  // --- Paquetes ---
  const abrirPaquetes = async (g: any) => {
    setGrupoPaquetes(g);
    setNuevoPaqNombre("");
    setNuevoPaqClases("");
    setNuevoPaqPrecio("");
    setMensajePaquetes("");
    setPaquetesGrupo([]);
    setAlumnosParaPaquete([]);
    setAlumnosPaqueteActivo(new Map());
    await Promise.all([
      cargarPaquetesGrupo(g.id),
      cargarAlumnosConPaquete(g.id),
    ]);
  };

  const cargarPaquetesGrupo = async (grupoId: number) => {
    setCargandoPaquetes(true);
    const res = await fetch(`/api/paquetes?grupoId=${grupoId}&maestroId=${maestro.id}`);
    const data = await res.json();
    setPaquetesGrupo(Array.isArray(data) ? data : []);
    setCargandoPaquetes(false);
  };

  const cargarAlumnosConPaquete = async (grupoId: number) => {
    // Cargar alumnos del grupo
    const resA = await fetch(`/api/alumnos?grupoId=${grupoId}&maestroId=${maestro.id}`);
    const dataA = await resA.json();
    const lista = (dataA.alumnos || []).filter((a: any) => a.activo !== false);
    setAlumnosParaPaquete(lista);

    // Cargar paquetes activos por alumno
    const resP = await fetch(`/api/alumno-paquetes?grupoId=${grupoId}`);
    const dataP = await resP.json();
    const mapa = new Map<number, any>();
    for (const ap of (Array.isArray(dataP) ? dataP : [])) {
      mapa.set(ap.alumno_id, ap);
    }
    setAlumnosPaqueteActivo(mapa);
  };

  const crearPaquete = async () => {
    if (creandoPaquete || !grupoPaquetes) return;
    if (!nuevoPaqNombre.trim() || !nuevoPaqClases.trim()) {
      setColorMsgPaquetes("#ef4444");
      setMensajePaquetes("Nombre y número de clases son obligatorios");
      return;
    }
    setCreandoPaquete(true);
    setMensajePaquetes("");
    const res = await fetch("/api/paquetes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grupoId: grupoPaquetes.id,
        maestroId: maestro.id,
        nombre: nuevoPaqNombre.trim(),
        num_clases: parseInt(nuevoPaqClases, 10),
        precio: nuevoPaqPrecio ? parseFloat(nuevoPaqPrecio) : null,
      }),
    });
    const data = await res.json();
    setCreandoPaquete(false);
    if (!res.ok) {
      setColorMsgPaquetes("#ef4444");
      setMensajePaquetes(data.error || "No se pudo crear el paquete");
      return;
    }
    setColorMsgPaquetes("#22c55e");
    setMensajePaquetes("Paquete creado");
    setNuevoPaqNombre("");
    setNuevoPaqClases("");
    setNuevoPaqPrecio("");
    cargarPaquetesGrupo(grupoPaquetes.id);
  };

  const eliminarPaquete = async (paqueteId: number) => {
    if (!grupoPaquetes) return;
    const res = await fetch(`/api/paquetes?paqueteId=${paqueteId}&maestroId=${maestro.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      cargarPaquetesGrupo(grupoPaquetes.id);
    }
  };

  const asignarPaquete = async (alumnoId: number, paqueteId: number) => {
    if (!grupoPaquetes) return;
    setAsignandoAlumnoId(alumnoId);
    const res = await fetch("/api/alumno-paquetes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ alumnoId, paqueteId }),
    });
    setAsignandoAlumnoId(null);
    if (res.ok) {
      await cargarAlumnosConPaquete(grupoPaquetes.id);
    }
  };

  // --- Horario ---
  const abrirHorario = (g: any) => {
    setGrupoHorario(g);
    setHorarioDias(g.horario_dias || []);
    setHorarioHora(g.horario_hora || "");
    setMensajeHorario("");
  };

  const toggleDia = (dia: string) => {
    setHorarioDias((prev) =>
      prev.includes(dia) ? prev.filter((d) => d !== dia) : [...prev, dia]
    );
  };

  const guardarHorario = async () => {
    if (!grupoHorario || guardandoHorario) return;
    setGuardandoHorario(true);
    setMensajeHorario("");
    const res = await fetch("/api/grupos/horario", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grupoId: grupoHorario.id,
        maestroId: maestro.id,
        horario_dias: horarioDias,
        horario_hora: horarioHora.trim(),
      }),
    });
    const data = await res.json();
    setGuardandoHorario(false);
    if (!res.ok) {
      setMensajeHorario(data.error || "No se pudo guardar el horario");
      return;
    }
    setMensajeHorario("✅ Horario guardado");
    // Actualizar el grupo en la lista local
    setGrupos((prev) =>
      prev.map((g) =>
        g.id === grupoHorario.id
          ? { ...g, horario_dias: horarioDias, horario_hora: horarioHora.trim() }
          : g
      )
    );
  };

  // --- Configuración de cobro ---
  const abrirConfigCobro = () => {
    setEditMpLink(maestro.mp_link || "");
    setEditClabe(maestro.clabe || "");
    setEditBanco(maestro.banco || "");
    setEditTitular(maestro.titular || "");
    setMensajeCobro("");
    setMostrarConfigCobro(true);
  };

  const guardarConfigCobro = async () => {
    if (guardandoCobro) return;
    setGuardandoCobro(true);
    setMensajeCobro("");

    const res = await fetch("/api/maestros/cobro", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        maestroId: maestro.id,
        mp_link: editMpLink.trim(),
        clabe: editClabe.trim(),
        banco: editBanco.trim(),
        titular: editTitular.trim(),
      }),
    });
    const data = await res.json();
    setGuardandoCobro(false);

    if (!res.ok) {
      setColorMsgCobro("#ef4444");
      setMensajeCobro(data.error || "No se pudo guardar");
      return;
    }

    // Actualizar localStorage y estado
    const m = {
      ...maestro,
      mp_link: editMpLink.trim(),
      clabe: editClabe.trim(),
      banco: editBanco.trim(),
      titular: editTitular.trim(),
    };
    setMaestro(m);
    localStorage.setItem("maestro", JSON.stringify(m));
    setColorMsgCobro("#22c55e");
    setMensajeCobro("✅ Guardado correctamente");
  };

  // --- Modal Cobrar ---
  const abrirModalCobro = (paquete: any, grupo: any) => {
    setModalCobro({ paquete, grupo });
    setCopiado(null);
  };

  const copiar = async (texto: string, clave: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(clave);
      setTimeout(() => setCopiado(null), 2000);
    } catch {
      // fallback
    }
  };

  const compartirWhatsApp = (paquete: any) => {
    const precio = paquete.precio ? `$${Number(paquete.precio).toLocaleString("es-MX")} MXN` : "";
    const partes: string[] = [];
    partes.push(`\u{1F4B3} *Pago de paquete: ${paquete.nombre}*`);
    if (precio) partes.push(`Monto: *${precio}*`);
    partes.push("");

    if (maestro.mp_link) {
      partes.push(`\u{1F7E1} *Mercado Pago*`);
      partes.push(maestro.mp_link);
      partes.push("");
    }

    if (maestro.clabe) {
      partes.push(`\u{1F3E6} *Transferencia bancaria*`);
      if (maestro.banco) partes.push(`Banco: ${maestro.banco}`);
      if (maestro.titular) partes.push(`Titular: ${maestro.titular}`);
      partes.push(`CLABE: ${maestro.clabe}`);
    }

    const texto = partes.join("\n");
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(texto)}`, "_blank");
  };

  // En academias se muestra la actividad en lugar del nombre interno (1A)
  const nombreGrupo = (g: any) => (g?.tipo === "academia" && g?.asignatura ? g.asignatura : g?.nombre);

  // Grupos que se ven iguales
  const claveGrupo = (g: any) =>
    [g.nombre, g.asignatura, g.etiqueta]
      .map((t) => String(t ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim().toLowerCase())
      .join("|");
  const conteoClaves = grupos.reduce((acc: Record<string, number>, g: any) => {
    const k = claveGrupo(g);
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});

  if (!maestro) return null;

  const sessionToken: string = maestro.session_token || "";

  const urlAsistencia = (grupoId: number) =>
    sessionToken
      ? `/asistencia/${grupoId}?t=${encodeURIComponent(sessionToken)}`
      : `/asistencia/${grupoId}`;

  // Helper: texto de horario para mostrar en la tarjeta del grupo
  const textoHorario = (g: any) => {
    if (!g.horario_dias?.length && !g.horario_hora) return null;
    const dias = (g.horario_dias || []).join(", ");
    const hora = g.horario_hora || "";
    if (dias && hora) return `${dias} · ${hora}`;
    return dias || hora;
  };

  // ¿Tiene al menos un método de cobro configurado?
  const tieneConfigCobro = !!(maestro.mp_link || maestro.clabe);

  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f1e 0%, #1e1b4b 100%)", fontFamily: "Arial, sans-serif", padding: "24px", color: "white" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontSize: "24px", fontWeight: "700", margin: 0 }}>Asistencia QR</h1>
            <p style={{ color: "#94a3b8", fontSize: "14px", margin: "4px 0 0 0" }}>Bienvenido, {maestro.nombre}</p>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>
                  {maestro.plan === "premium" ? "Premium" : "Gratis"}
                </span>
                {maestro.plan === "premium" && maestro.premium_hasta && (
                  <span style={{ color: "#94a3b8", fontSize: "12px" }}>
                    Vence el {new Date(maestro.premium_hasta).toLocaleDateString("es-MX")}
                  </span>
                )}
              </div>
              {maestro.plan === "premium" && maestro.preapproval_id && (
                <button
                  onClick={() => setMostrarConfirmCancelar(true)}
                  style={{ background: "none", border: "none", color: "#64748b", fontSize: "11px", cursor: "pointer", padding: "2px 0", textDecoration: "underline", marginTop: "2px" }}
                >
                  cancelar suscripción
                </button>
              )}
            </div>
            {maestro.plan !== "premium" && (
              <button onClick={() => setMostrarModalPago(true)} style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", color: "white", border: "none", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                Actualizar a Premium $49/mes
              </button>
            )}
            {maestro.plan === "premium" ? (
              <a href="/dashboard/diario" style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "700", textDecoration: "none" }}>
                📔 Bitácora y Diario del Maestro
              </a>
            ) : (
              <button onClick={() => setMostrarModalPago(true)} style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
                🔒 Bitácora y Diario del Maestro
              </button>
            )}
            <a href="/dashboard/evaluaciones" style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "700", textDecoration: "none" }}>
              📝 Evaluaciones
            </a>
            {grupos.some((g) => g.tipo === "academia") && (
              <a href="/dashboard/academia" style={{ background: "rgba(14,165,233,0.2)", color: "#38bdf8", border: "1px solid rgba(14,165,233,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "700", textDecoration: "none" }}>
                🎓 Mi Academia
              </a>
            )}
            <button onClick={cerrarSesion} style={{ background: "rgba(239,68,68,0.2)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", cursor: "pointer" }}>
              Cerrar sesion
            </button>
          </div>
        </div>

        {maestro.plan !== "premium" && (
          <div style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "12px", padding: "12px 16px", marginBottom: "20px", color: "#c7d2fe", fontSize: "13px" }}>
            📋 Tu plan gratis incluye <strong>1 grupo</strong> con alumnos ilimitados ({grupos.length}/1 usado). Para crear 2 o mas grupos, actualiza a Premium ($49/mes).
          </div>
        )}

        {avisoGafetes && (
          <div style={{ background: avisoGafetes.fondo, border: `1px solid ${avisoGafetes.borde}`, borderRadius: "12px", padding: "14px 16px", marginBottom: "20px", color: "white", fontSize: "14px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
            <span>{avisoGafetes.texto}</span>
            <button onClick={() => setAvisoGafetes(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "18px", cursor: "pointer", lineHeight: 1 }}>×</button>
          </div>
        )}
        <div style={{ background: "linear-gradient(135deg, rgba(34,197,94,0.12), rgba(99,102,241,0.12))", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "12px", padding: "14px 16px", marginBottom: "20px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
          <div style={{ fontSize: "26px", lineHeight: 1 }}>🎨</div>
          <div>
            <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#e2e8f0" }}>
              <span style={{ background: "#22c55e", color: "#052e16", fontSize: "10px", fontWeight: 800, padding: "2px 7px", borderRadius: "20px", marginRight: "8px", verticalAlign: "middle" }}>NUEVO</span>
              Personaliza tus gafetes
            </p>
            <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.5 }}>
              Al dar clic en <strong>🪪 Descargar gafetes</strong> puedes elegir el <strong>color</strong>, el <strong>diseño</strong> (Clásico, Moderno, Infantil o Minimalista) y el <strong>tamaño</strong> (credencial, mediano o grande para colgar). También puedes agregar el nombre de tu escuela y el ciclo escolar. El código QR no cambia: los gafetes que ya imprimiste siguen funcionando.
            </p>
          </div>
        </div>

        {/* Aviso de cobro para academias */}
        {grupos.some((g) => g.tipo === "academia") && (
          <div style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(245,158,11,0.1))", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "12px", padding: "14px 16px", marginBottom: "20px", display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ fontSize: "24px", lineHeight: 1 }}>💳</div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#e2e8f0" }}>
                {tieneConfigCobro ? "Cobro configurado" : "Configura cómo cobrar a tus alumnos"}
              </p>
              <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94a3b8" }}>
                {tieneConfigCobro
                  ? `${maestro.mp_link ? "Mercado Pago ✓" : ""}${maestro.mp_link && maestro.clabe ? " · " : ""}${maestro.clabe ? "Transferencia ✓" : ""} — Usa el botón 💳 Cobrar en cada paquete`
                  : "Agrega tu link de Mercado Pago o CLABE para generar mensajes de cobro fácilmente"}
              </p>
            </div>
            <button
              onClick={abrirConfigCobro}
              style={{ background: tieneConfigCobro ? "rgba(16,185,129,0.2)" : "linear-gradient(135deg, #10b981, #059669)", color: tieneConfigCobro ? "#34d399" : "white", border: tieneConfigCobro ? "1px solid rgba(16,185,129,0.4)" : "none", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap" }}
            >
              {tieneConfigCobro ? "✏️ Editar datos" : "⚙️ Configurar cobro"}
            </button>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: "600", margin: 0 }}>Mis grupos</h2>
          <button onClick={() => setMostrarFormGrupo(!mostrarFormGrupo)} style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", padding: "10px 20px", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
            + Nuevo grupo
          </button>
        </div>

        {mostrarFormGrupo && (
          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "24px", marginBottom: "24px" }}>
            <h3 style={{ margin: "0 0 16px 0", fontSize: "16px" }}>Crear nuevo grupo</h3>

            {/* Selector tipo de grupo */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              {([["escuela", "🏫 Grupo escolar", "Primaria, secundaria, etc."], ["academia", "🎓 Academia / estudio", "Yoga, danza, idiomas, etc."]] as const).map(([tipo, titulo, sub]) => (
                <button
                  key={tipo}
                  type="button"
                  onClick={() => setTipoNuevoGrupo(tipo)}
                  style={{
                    flex: 1, padding: "12px", borderRadius: "12px", cursor: "pointer", textAlign: "left",
                    background: tipoNuevoGrupo === tipo ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.05)",
                    border: tipoNuevoGrupo === tipo ? "2px solid rgba(99,102,241,0.6)" : "2px solid rgba(255,255,255,0.1)",
                    color: "white",
                  }}
                >
                  <div style={{ fontSize: "14px", fontWeight: "700" }}>{titulo}</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>{sub}</div>
                </button>
              ))}
            </div>

            {tipoNuevoGrupo === "escuela" ? (
              <>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nivel educativo</label>
                  <select value={nivelEducativo} onChange={(e) => setNivelEducativo(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px" }}>
                    {[["preescolar","Preescolar"],["primaria","Primaria"],["secundaria","Secundaria"],["media_superior","Media superior"],["superior","Superior"]].map(([v, t]) => (<option key={v} value={v} style={{ background: "#1e1b4b" }}>{t}</option>))}
                  </select>
                </div>
                <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Grado</label>
                    <select value={grado} onChange={(e) => setGrado(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px" }}>
                      {["1","2","3","4","5","6"].map((g) => (<option key={g} value={g} style={{ background: "#1e1b4b" }}>{g} Grado</option>))}
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Grupo</label>
                    <select value={grupo} onChange={(e) => setGrupo(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px" }}>
                      {["A","B","C","D","E","F","G","H","I","J","K","L"].map((g) => (<option key={g} value={g} style={{ background: "#1e1b4b" }}>Grupo {g}</option>))}
                    </select>
                  </div>
                </div>
                {["secundaria", "media_superior", "superior"].includes(nivelEducativo) && (
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nombre de la asignatura (opcional)</label>
                    <input value={asignatura} onChange={(e) => setAsignatura(e.target.value)} maxLength={80} placeholder="Ej. Matemáticas, Historia, Programación" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                    <p style={{ margin: "6px 0 0", fontSize: "11px", color: "#64748b" }}>Aparecerá en los códigos QR y en los gafetes.</p>
                  </div>
                )}
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Escuela o turno (opcional)</label>
                  <input value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)} maxLength={60} placeholder="Ej. Matutino, Vespertino, Esc. Benito Juárez" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                  <p style={{ margin: "6px 0 0", fontSize: "11px", color: "#64748b" }}>Útil si das clases en dos escuelas o turnos y tienes grupos con el mismo nombre.</p>
                </div>
              </>
            ) : (
              <>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nombre de la actividad</label>
                  <input value={asignatura} onChange={(e) => setAsignatura(e.target.value)} maxLength={80} placeholder="Ej. Yoga, Zumba, Danza, Inglés, Pintura" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nombre del grupo (ej. Nivel, turno, horario)</label>
                  <input value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)} maxLength={60} placeholder="Ej. Principiantes, Avanzado, Mañanas" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                  <p style={{ margin: "6px 0 0", fontSize: "11px", color: "#64748b" }}>Opcional. Útil si tienes varios grupos de la misma actividad.</p>
                </div>
              </>
            )}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Lista de alumnos (un nombre por linea)</label>
              <textarea value={alumnos} onChange={(e) => setAlumnos(e.target.value)} placeholder={"GARCIA LOPEZ JUAN\nMARTINEZ PEREZ ANA"} rows={8} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "14px", resize: "vertical", boxSizing: "border-box" }} />
            </div>
            <button onClick={() => crearGrupo(false)} disabled={cargando} style={{ width: "100%", padding: "14px", background: cargando ? "#475569" : "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "700", cursor: cargando ? "not-allowed" : "pointer" }}>
              {cargando ? "Creando..." : "Crear grupo"}
            </button>
            {mensaje && (<div style={{ marginTop: "12px", background: color, color: "white", padding: "12px", borderRadius: "10px", fontSize: "14px", fontWeight: "600" }}>{mensaje}</div>)}
          </div>
        )}

        {grupos.length === 0 ? (
          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "40px", textAlign: "center", color: "#64748b" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>📋</div>
            <p style={{ fontSize: "16px" }}>No tienes grupos todavia</p>
            <p style={{ fontSize: "14px" }}>Crea tu primer grupo para empezar</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "16px" }}>
            {grupos.map((g) => (
              <div key={g.id} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>{nombreGrupo(g)}</h3>
                  {g.asignatura && g.tipo !== "academia" && (<p style={{ margin: "4px 0 0 0", color: "#a5b4fc", fontSize: "13px", fontWeight: "600" }}>{g.asignatura}</p>)}
                  {g.etiqueta && (
                    <span style={{ display: "inline-block", marginTop: "6px", background: "rgba(56,189,248,0.15)", color: "#7dd3fc", border: "1px solid rgba(56,189,248,0.3)", padding: "2px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700 }}>
                      🏫 {g.etiqueta}
                    </span>
                  )}
                  {/* Horario badge para academias */}
                  {g.tipo === "academia" && textoHorario(g) && (
                    <span style={{ display: "inline-block", marginTop: "6px", marginLeft: "6px", background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)", padding: "2px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700 }}>
                      🕐 {textoHorario(g)}
                    </span>
                  )}
                  {conteoClaves[claveGrupo(g)] > 1 && (
                    <p style={{ margin: "6px 0 0 0", color: "#fbbf24", fontSize: "12px", maxWidth: "320px", lineHeight: 1.4 }}>
                      ⚠️ Tienes otro grupo que se ve igual. Usa <strong>✏️ Editar</strong> para agregarle la escuela o turno.
                    </p>
                  )}
                  <p style={{ margin: "4px 0 0 0", color: "#94a3b8", fontSize: "13px" }}>Creado el {new Date(g.created_at).toLocaleDateString("es-MX")}</p>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <a href={urlAsistencia(g.id)} style={{ background: "rgba(34,197,94,0.2)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", textDecoration: "none", display: "inline-block" }}>Ver asistencia</a>
                  <a href={"/qr/" + g.id} style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", textDecoration: "none", display: "inline-block" }}>Ver QR</a>
                  <button
                    onClick={() => abrirEdicion(g)}
                    style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                    ✏️ Editar
                  </button>
                  <button
                    onClick={() => abrirGestionAlumnos(g)}
                    style={{ background: "rgba(148,163,184,0.15)", color: "#cbd5e1", border: "1px solid rgba(148,163,184,0.25)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                    Gestionar alumnos
                  </button>
                  {/* Botones exclusivos para academias */}
                  {g.tipo === "academia" && (
                    <>
                      <button
                        onClick={() => abrirPaquetes(g)}
                        style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                        🎫 Paquetes
                      </button>
                      <button
                        onClick={() => abrirHorario(g)}
                        style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                        🕐 Horario
                      </button>
                      <a
                        href="/dashboard/academia"
                        style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", textDecoration: "none", display: "inline-block" }}>
                        💰 Pagos e inscripción
                      </a>
                    </>
                  )}
                  <button
                    onClick={() => handleGafetes(g)}
                    disabled={generandoGafetesId === g.id}
                    style={{
                      background: g.gafetes_pagado ? "rgba(26,107,60,0.3)" : "rgba(201,149,42,0.2)",
                      color: g.gafetes_pagado ? "#4ade80" : "#fbbf24",
                      border: g.gafetes_pagado ? "1px solid rgba(26,107,60,0.4)" : "1px solid rgba(201,149,42,0.3)",
                      padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600",
                      cursor: generandoGafetesId === g.id ? "wait" : "pointer",
                    }}>
                    {generandoGafetesId === g.id ? "Generando..." : g.gafetes_pagado ? "🪪 Descargar gafetes" : "🪪 Gafetes $99"}
                  </button>
                  <button onClick={() => abrirEliminarGrupo(g)} style={{ background: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.25)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: "40px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "20px", textAlign: "center" }}>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "15px", fontWeight: "700" }}>¿Necesitas ayuda?</h3>
          <p style={{ margin: "0 0 12px 0", color: "#94a3b8", fontSize: "13px" }}>Si tienes dudas o algún problema, contáctanos:</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:aidabereniceh@gmail.com" style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", textDecoration: "none" }}>
              ✉️ Email
            </a>
            <a href="/api/contacto" target="_blank" rel="noopener noreferrer" style={{ background: "rgba(34,197,94,0.2)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)", padding: "8px 16px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", textDecoration: "none" }}>
              💬 WhatsApp
            </a>
          </div>
          <div style={{ marginTop: "16px", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/terminos-y-condiciones" style={{ color: "#64748b", fontSize: "12px", textDecoration: "underline" }}>Términos y Condiciones</a>
            <a href="/aviso-de-privacidad" style={{ color: "#64748b", fontSize: "12px", textDecoration: "underline" }}>Aviso de Privacidad</a>
          </div>
        </div>
      </div>

      {mostrarModalPago && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "400px", width: "100%" }}>
            <h3 style={{ margin: "0 0 6px 0", fontSize: "18px", fontWeight: "700", textAlign: "center" }}>Elige como pagar</h3>
            <p style={{ margin: "0 0 20px 0", color: "#94a3b8", fontSize: "13px", textAlign: "center" }}>Plan Premium - $49 MXN/mes</p>
            <button onClick={irASuscripcion} disabled={cargandoPago} style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: cargandoPago ? "not-allowed" : "pointer", marginBottom: "10px" }}>
              💳 Suscripción automática (tarjeta)
            </button>
            <p style={{ margin: "0 0 16px 0", color: "#64748b", fontSize: "11px", textAlign: "center" }}>
              Se renueva sola cada mes. Cancela cuando quieras.<br />
              <strong style={{ color: "#fbbf24" }}>Importante:</strong> inicia sesión en Mercado Pago con el mismo correo que usas en PasaLista ({maestro?.email}).
            </p>
            <button onClick={irAPagarManual} disabled={cargandoPago} style={{ width: "100%", padding: "14px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: cargandoPago ? "not-allowed" : "pointer", marginBottom: "10px" }}>
              🏪 Pago único (tarjeta, OXXO, SPEI)
            </button>
            <p style={{ margin: "0 0 20px 0", color: "#64748b", fontSize: "11px", textAlign: "center" }}>
              Pagas cada mes manualmente, sin renovación automática. Recomendado si tu correo de Mercado Pago es distinto al de PasaLista.
            </p>
            <button onClick={() => setMostrarModalPago(false)} disabled={cargandoPago} style={{ width: "100%", padding: "10px", background: "none", color: "#94a3b8", border: "none", fontSize: "13px", cursor: "pointer" }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {mostrarConfirmCancelar && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "380px", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⚠️</div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "700" }}>¿Cancelar suscripción automática?</h3>
            <p style={{ margin: "0 0 24px 0", color: "#94a3b8", fontSize: "14px", lineHeight: 1.5 }}>
              No se te cobrará de nuevo. Tu Premium sigue activo hasta que termine el periodo ya pagado.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setMostrarConfirmCancelar(false)} disabled={cargandoCancelar} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: cargandoCancelar ? "not-allowed" : "pointer" }}>
                Volver
              </button>
              <button onClick={cancelarSuscripcion} disabled={cargandoCancelar} style={{ flex: 1, padding: "12px", background: cargandoCancelar ? "#7f1d1d" : "#ef4444", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: cargandoCancelar ? "not-allowed" : "pointer" }}>
                {cargandoCancelar ? "Cancelando..." : "Sí, cancelar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Editar grupo */}
      {grupoEditando && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "420px", width: "100%" }}>
            <h3 style={{ margin: "0 0 4px 0", fontSize: "18px", fontWeight: "700" }}>Editar grupo</h3>
            <p style={{ margin: "0 0 20px 0", color: "#94a3b8", fontSize: "13px" }}>Grupo {nombreGrupo(grupoEditando)}</p>

            {grupoEditando.tipo === "academia" ? (
              <>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nombre de la actividad</label>
                  <input value={editAsignatura} onChange={(e) => setEditAsignatura(e.target.value)} maxLength={80} placeholder="Ej. Yoga, Zumba, Danza, Pintura" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Horario o etiqueta (opcional)</label>
                  <input value={editEtiqueta} onChange={(e) => setEditEtiqueta(e.target.value)} maxLength={60} placeholder="Ej. Lunes y miércoles 6pm, Grupo mañanas" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                </div>
              </>
            ) : (
              <>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nivel educativo</label>
                  <select value={editNivel} onChange={(e) => setEditNivel(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px" }}>
                    {[["preescolar","Preescolar"],["primaria","Primaria"],["secundaria","Secundaria"],["media_superior","Media superior"],["superior","Superior"]].map(([v, t]) => (<option key={v} value={v} style={{ background: "#1e1b4b" }}>{t}</option>))}
                  </select>
                </div>
                {["secundaria", "media_superior", "superior"].includes(editNivel) && (
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Nombre de la asignatura (opcional)</label>
                    <input value={editAsignatura} onChange={(e) => setEditAsignatura(e.target.value)} maxLength={80} placeholder="Ej. Matemáticas, Historia, Programación" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                  </div>
                )}
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Escuela o turno (opcional)</label>
                  <input value={editEtiqueta} onChange={(e) => setEditEtiqueta(e.target.value)} maxLength={60} placeholder="Ej. Matutino, Vespertino, Esc. Benito Juárez" style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "15px", boxSizing: "border-box" }} />
                </div>
              </>
            )}

            {mensajeEdicion && (<div style={{ background: "#ef4444", color: "white", padding: "10px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", marginBottom: "12px" }}>{mensajeEdicion}</div>)}
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setGrupoEditando(null)} disabled={guardandoEdicion} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
                Cancelar
              </button>
              <button onClick={guardarEdicion} disabled={guardandoEdicion} style={{ flex: 1, padding: "12px", background: guardandoEdicion ? "#475569" : "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: guardandoEdicion ? "not-allowed" : "pointer" }}>
                {guardandoEdicion ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Gestionar alumnos */}
      {grupoGestionando && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "480px", width: "100%", maxHeight: "85vh", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Gestionar alumnos</h3>
              <button onClick={() => setGrupoGestionando(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "20px", cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <p style={{ margin: "0 0 4px 0", color: "#94a3b8", fontSize: "13px" }}>Grupo {nombreGrupo(grupoGestionando)}</p>
            <p style={{ margin: "0 0 12px 0", color: "#64748b", fontSize: "11px" }}>Toca el nombre de un alumno para ver o editar su ficha.</p>

            <div style={{ overflowY: "auto", marginBottom: "16px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px" }}>
              {cargandoAlumnosGestion ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#64748b", fontSize: "13px" }}>Cargando...</div>
              ) : alumnosGestion.length === 0 ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#64748b", fontSize: "13px" }}>No hay alumnos activos</div>
              ) : (
                alumnosGestion.map((a) => (
                  <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <button onClick={() => abrirFicha(a)} style={{ background: "none", border: "none", color: "#e2e8f0", fontSize: "13px", fontWeight: "600", cursor: "pointer", padding: 0, textAlign: "left", textDecoration: "underline", textDecorationColor: "rgba(255,255,255,0.2)" }}>
                        {a.nombre}
                      </button>
                      {a.tutor_whatsapp && (
                        <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#4ade80" }}>📱 {a.tutor_whatsapp}</p>
                      )}
                    </div>
                    <button onClick={() => setAlumnoABaja(a)} disabled={dandoDeBajaId === a.id} style={{ background: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.25)", padding: "5px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "600", cursor: dandoDeBajaId === a.id ? "not-allowed" : "pointer", flexShrink: 0, marginLeft: "8px" }}>
                      {dandoDeBajaId === a.id ? "..." : "Dar de baja"}
                    </button>
                  </div>
                ))
              )}
            </div>

            <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Agregar alumnos (un nombre por linea)</label>
            <textarea value={nuevosAlumnos} onChange={(e) => setNuevosAlumnos(e.target.value)} placeholder={"GARCIA LOPEZ JUAN\nMARTINEZ PEREZ ANA"} rows={4} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "14px", resize: "vertical", boxSizing: "border-box", marginBottom: "10px" }} />
            <button onClick={agregarAlumnosGestion} disabled={agregandoAlumnos} style={{ width: "100%", padding: "12px", background: agregandoAlumnos ? "#475569" : "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: agregandoAlumnos ? "not-allowed" : "pointer" }}>
              {agregandoAlumnos ? "Agregando..." : "Agregar alumnos"}
            </button>
            {mensajeGestion && (
              <div style={{ marginTop: "10px", background: colorGestion, color: "white", padding: "10px", borderRadius: "10px", fontSize: "13px", fontWeight: "600" }}>
                {mensajeGestion}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal Ficha del alumno */}
      {fichaAlumno && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1100 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "420px", width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Ficha del alumno</h3>
              <button onClick={() => setFichaAlumno(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "20px", cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <p style={{ margin: "0 0 20px 0", color: "#a5b4fc", fontSize: "13px", fontWeight: "600" }}>{fichaAlumno.nombre}</p>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ fontSize: "12px", color: "#94a3b8", display: "block", marginBottom: "5px" }}>Nombre del tutor / familiar</label>
              <input value={editFicha.tutor_nombre} onChange={(e) => setEditFicha((p) => ({ ...p, tutor_nombre: e.target.value }))} maxLength={100} placeholder="Ej. María López" style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "14px", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ fontSize: "12px", color: "#94a3b8", display: "block", marginBottom: "5px" }}>WhatsApp del tutor (10 dígitos)</label>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input value={editFicha.tutor_whatsapp} onChange={(e) => setEditFicha((p) => ({ ...p, tutor_whatsapp: e.target.value.replace(/\D/g, "").slice(0, 10) }))} placeholder="5512345678" inputMode="numeric" style={{ flex: 1, padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "14px", boxSizing: "border-box" }} />
                {editFicha.tutor_whatsapp.length === 10 && (
                  <a href={`https://wa.me/52${editFicha.tutor_whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ background: "rgba(34,197,94,0.2)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "700", textDecoration: "none", whiteSpace: "nowrap" }}>
                    💬 Escribir
                  </a>
                )}
              </div>
            </div>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ fontSize: "12px", color: "#94a3b8", display: "block", marginBottom: "5px" }}>Fecha de inscripción</label>
              <input type="date" value={editFicha.fecha_inscripcion} onChange={(e) => setEditFicha((p) => ({ ...p, fecha_inscripcion: e.target.value }))} style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "14px", boxSizing: "border-box", colorScheme: "dark" }} />
            </div>
            <div style={{ marginBottom: "18px" }}>
              <label style={{ fontSize: "12px", color: "#94a3b8", display: "block", marginBottom: "5px" }}>Notas</label>
              <textarea value={editFicha.notas} onChange={(e) => setEditFicha((p) => ({ ...p, notas: e.target.value }))} placeholder="Alergias, observaciones, contacto adicional…" rows={3} style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "14px", resize: "vertical", boxSizing: "border-box" }} />
            </div>
            {mensajeFicha && (
              <div style={{ marginBottom: "12px", background: colorFicha, color: "white", padding: "10px", borderRadius: "8px", fontSize: "13px", fontWeight: "600" }}>
                {mensajeFicha}
              </div>
            )}
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setFichaAlumno(null)} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>Cerrar</button>
              <button onClick={guardarFicha} disabled={guardandoFicha} style={{ flex: 1, padding: "12px", background: guardandoFicha ? "#475569" : "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: guardandoFicha ? "not-allowed" : "pointer" }}>
                {guardandoFicha ? "Guardando..." : "Guardar ficha"}
              </button>
            </div>
          </div>
        </div>
      )}

      {alumnoABaja && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1100 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "380px", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⚠️</div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "700" }}>¿Dar de baja a {alumnoABaja.nombre}?</h3>
            <p style={{ margin: "0 0 24px 0", color: "#94a3b8", fontSize: "14px", lineHeight: 1.5 }}>
              Ya no aparecerá en la lista ni en nuevos códigos QR. Su historial de asistencia se conserva.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setAlumnoABaja(null)} disabled={!!dandoDeBajaId} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: dandoDeBajaId ? "not-allowed" : "pointer" }}>
                Cancelar
              </button>
              <button onClick={confirmarBajaAlumno} disabled={!!dandoDeBajaId} style={{ flex: 1, padding: "12px", background: dandoDeBajaId ? "#7f1d1d" : "#ef4444", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: dandoDeBajaId ? "not-allowed" : "pointer" }}>
                {dandoDeBajaId ? "..." : "Sí, dar de baja"}
              </button>
            </div>
          </div>
        </div>
      )}

      {gafetesAPersonalizar && (
        <PersonalizarGafetes
          grupo={{ nombre: gafetesAPersonalizar.grupo.nombre, grado: gafetesAPersonalizar.grupo.grado, asignatura: gafetesAPersonalizar.grupo.asignatura || "" }}
          maestro={{ nombre: maestro.nombre, email: maestro.email }}
          alumnos={gafetesAPersonalizar.alumnos}
          onClose={() => setGafetesAPersonalizar(null)}
        />
      )}

      {grupoDuplicado && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1100 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "420px", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>📋</div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "700" }}>Ya tienes un grupo igual</h3>
            <p style={{ margin: "0 0 8px 0", color: "#cbd5e1", fontSize: "14px", lineHeight: 1.5 }}>{grupoDuplicado}</p>
            <p style={{ margin: "0 0 20px 0", color: "#94a3b8", fontSize: "13px", lineHeight: 1.5 }}>
              Si es otro grupo (por ejemplo, de otra escuela o turno), escribe la <strong style={{ color: "#e2e8f0" }}>escuela o turno</strong> para distinguirlos.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button onClick={() => setGrupoDuplicado("")} style={{ padding: "12px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
                ✏️ Agregar escuela o turno
              </button>
              <button onClick={() => { setGrupoDuplicado(""); crearGrupo(true); }} disabled={cargando} style={{ padding: "12px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>
                Crear de todos modos
              </button>
              <button onClick={() => { setGrupoDuplicado(""); setMostrarFormGrupo(false); }} style={{ padding: "10px", background: "none", color: "#94a3b8", border: "none", fontSize: "13px", cursor: "pointer" }}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {grupoAEliminar && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "420px", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⚠️</div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "700" }}>¿Eliminar grupo {nombreGrupo(grupoAEliminar)}?</h3>
            <p style={{ margin: "0 0 12px 0", color: "#94a3b8", fontSize: "14px", lineHeight: 1.5 }}>
              Se borrará el grupo junto con <strong style={{ color: "#e2e8f0" }}>toda su información</strong>:
            </p>
            <ul style={{ textAlign: "left", margin: "0 auto 14px", padding: "12px 16px 12px 34px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "10px", color: "#cbd5e1", fontSize: "13px", lineHeight: 1.7, maxWidth: "320px" }}>
              <li>Alumnos y sus códigos QR</li>
              <li>Registros de asistencia y salidas al baño</li>
              <li>Entradas del Diario del Maestro</li>
              <li>Incidencias de la Bitácora</li>
              <li>Evaluaciones, materias y tareas</li>
            </ul>
            <p style={{ margin: "0 0 20px 0", color: "#fca5a5", fontSize: "13px", fontWeight: 700 }}>
              Esta acción no se puede deshacer.
            </p>
            {errorEliminar && (
              <div style={{ background: "#ef4444", color: "white", padding: "10px 12px", borderRadius: "10px", fontSize: "13px", fontWeight: 600, marginBottom: "14px", textAlign: "left" }}>
                ❌ {errorEliminar}
              </div>
            )}
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={cerrarEliminarGrupo} disabled={eliminando} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: eliminando ? "not-allowed" : "pointer" }}>
                Cancelar
              </button>
              <button onClick={eliminarGrupo} disabled={eliminando} style={{ flex: 1, padding: "12px", background: eliminando ? "#7f1d1d" : "#ef4444", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: eliminando ? "not-allowed" : "pointer" }}>
                {eliminando ? "Eliminando..." : errorEliminar ? "Intentar de nuevo" : "Sí, eliminar todo"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal Paquetes (academia) ===== */}
      {grupoPaquetes && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "560px", width: "100%", maxHeight: "88vh", display: "flex", flexDirection: "column", gap: "0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>🎫 Paquetes de clases</h3>
              <button onClick={() => setGrupoPaquetes(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <p style={{ margin: "0 0 16px 0", color: "#94a3b8", fontSize: "13px" }}>{nombreGrupo(grupoPaquetes)}</p>

            {/* --- Crear paquete --- */}
            <div style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
              <p style={{ margin: "0 0 10px 0", fontSize: "13px", fontWeight: "700", color: "#34d399" }}>Nuevo paquete</p>
              <div style={{ display: "flex", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
                <input
                  value={nuevoPaqNombre}
                  onChange={(e) => setNuevoPaqNombre(e.target.value)}
                  placeholder="Nombre (ej. 10 clases)"
                  maxLength={60}
                  style={{ flex: 2, minWidth: "120px", padding: "9px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "13px", boxSizing: "border-box" }}
                />
                <input
                  value={nuevoPaqClases}
                  onChange={(e) => setNuevoPaqClases(e.target.value.replace(/\D/g, ""))}
                  placeholder="# clases"
                  inputMode="numeric"
                  style={{ flex: 1, minWidth: "80px", padding: "9px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "13px", boxSizing: "border-box" }}
                />
                <input
                  value={nuevoPaqPrecio}
                  onChange={(e) => setNuevoPaqPrecio(e.target.value.replace(/[^\d.]/g, ""))}
                  placeholder="$ precio (opcional)"
                  inputMode="decimal"
                  style={{ flex: 1, minWidth: "100px", padding: "9px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "13px", boxSizing: "border-box" }}
                />
              </div>
              <button
                onClick={crearPaquete}
                disabled={creandoPaquete}
                style={{ width: "100%", padding: "10px", background: creandoPaquete ? "#475569" : "linear-gradient(135deg, #10b981, #059669)", color: "white", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: "700", cursor: creandoPaquete ? "not-allowed" : "pointer" }}
              >
                {creandoPaquete ? "Creando..." : "+ Crear paquete"}
              </button>
              {mensajePaquetes && (
                <div style={{ marginTop: "8px", background: colorMsgPaquetes, color: "white", padding: "8px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: "600" }}>
                  {mensajePaquetes}
                </div>
              )}
            </div>

            {/* --- Lista de paquetes --- */}
            <p style={{ margin: "0 0 8px 0", fontSize: "12px", fontWeight: "700", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Paquetes activos</p>
            <div style={{ border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", marginBottom: "16px", overflowY: "auto", maxHeight: "140px" }}>
              {cargandoPaquetes ? (
                <div style={{ padding: "16px", textAlign: "center", color: "#64748b", fontSize: "13px" }}>Cargando...</div>
              ) : paquetesGrupo.length === 0 ? (
                <div style={{ padding: "16px", textAlign: "center", color: "#64748b", fontSize: "13px" }}>Aún no hay paquetes</div>
              ) : (
                paquetesGrupo.map((p) => (
                  <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#e2e8f0" }}>{p.nombre}</span>
                      <span style={{ marginLeft: "8px", fontSize: "12px", color: "#94a3b8" }}>{p.num_clases} clases</span>
                      {p.precio && (
                        <span style={{ marginLeft: "8px", fontSize: "12px", color: "#34d399" }}>${Number(p.precio).toLocaleString("es-MX")}</span>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      {/* Botón Cobrar */}
                      <button
                        onClick={() => abrirModalCobro(p, grupoPaquetes)}
                        style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.3)", padding: "4px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer" }}
                      >
                        💳 Cobrar
                      </button>
                      <button
                        onClick={() => eliminarPaquete(p.id)}
                        style={{ background: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.25)", padding: "4px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: "600", cursor: "pointer" }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* --- Asignar paquete a alumno --- */}
            <p style={{ margin: "0 0 8px 0", fontSize: "12px", fontWeight: "700", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Asignar paquete por alumno</p>
            <div style={{ border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", overflowY: "auto", flex: 1 }}>
              {alumnosParaPaquete.length === 0 ? (
                <div style={{ padding: "16px", textAlign: "center", color: "#64748b", fontSize: "13px" }}>No hay alumnos activos</div>
              ) : (
                alumnosParaPaquete.map((a) => {
                  const ap = alumnosPaqueteActivo.get(a.id);
                  return (
                    <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap", gap: "6px" }}>
                      <div style={{ minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: "13px", fontWeight: "600", color: "#e2e8f0" }}>{a.nombre}</p>
                        {ap ? (
                          <p style={{ margin: "2px 0 0", fontSize: "11px", color: ap.clases_restantes <= 2 ? "#f87171" : "#34d399" }}>
                            {ap.clases_restantes <= 2 ? "⚠️" : "🎫"} {ap.clases_restantes} clases restantes · {ap.paquetes?.nombre}
                          </p>
                        ) : (
                          <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Sin paquete activo</p>
                        )}
                      </div>
                      <select
                        disabled={asignandoAlumnoId === a.id || paquetesGrupo.length === 0}
                        onChange={async (e) => {
                          if (!e.target.value) return;
                          await asignarPaquete(a.id, parseInt(e.target.value, 10));
                          e.target.value = "";
                        }}
                        style={{ padding: "6px 10px", borderRadius: "8px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "white", fontSize: "12px", cursor: paquetesGrupo.length === 0 ? "not-allowed" : "pointer" }}
                      >
                        <option value="">{asignandoAlumnoId === a.id ? "Asignando..." : ap ? "Cambiar paquete" : "Asignar paquete"}</option>
                        {paquetesGrupo.map((p) => (
                          <option key={p.id} value={p.id} style={{ background: "#1e1b4b" }}>
                            {p.nombre} ({p.num_clases} clases{p.precio ? ` · $${Number(p.precio).toLocaleString("es-MX")}` : ""})
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal Horario (academia) ===== */}
      {grupoHorario && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "420px", width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>🕐 Horario del grupo</h3>
              <button onClick={() => setGrupoHorario(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <p style={{ margin: "0 0 20px 0", color: "#94a3b8", fontSize: "13px" }}>{nombreGrupo(grupoHorario)}</p>

            <div style={{ marginBottom: "18px" }}>
              <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "10px" }}>Días de clase</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {DIAS.map((dia) => {
                  const activo = horarioDias.includes(dia);
                  return (
                    <button
                      key={dia}
                      onClick={() => toggleDia(dia)}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "20px",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                        border: activo ? "1px solid rgba(168,85,247,0.6)" : "1px solid rgba(255,255,255,0.15)",
                        background: activo ? "rgba(168,85,247,0.25)" : "rgba(255,255,255,0.06)",
                        color: activo ? "#c084fc" : "#94a3b8",
                        transition: "all 0.15s",
                      }}
                    >
                      {dia}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "13px", color: "#94a3b8", display: "block", marginBottom: "6px" }}>Hora de inicio</label>
              <input
                type="time"
                value={horarioHora}
                onChange={(e) => setHorarioHora(e.target.value)}
                style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: "16px", boxSizing: "border-box", colorScheme: "dark" }}
              />
            </div>

            {mensajeHorario && (
              <div style={{ marginBottom: "12px", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", background: mensajeHorario.startsWith("✅") ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)", color: mensajeHorario.startsWith("✅") ? "#4ade80" : "#f87171", border: `1px solid ${mensajeHorario.startsWith("✅") ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}` }}>
                {mensajeHorario}
              </div>
            )}

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setGrupoHorario(null)} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
                Cerrar
              </button>
              <button
                onClick={guardarHorario}
                disabled={guardandoHorario}
                style={{ flex: 1, padding: "12px", background: guardandoHorario ? "#475569" : "linear-gradient(135deg, #a855f7, #7c3aed)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: guardandoHorario ? "not-allowed" : "pointer" }}
              >
                {guardandoHorario ? "Guardando..." : "Guardar horario"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal Configuración de Cobro ===== */}
      {mostrarConfigCobro && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1000 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "460px", width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>💳 Configurar cobro</h3>
              <button onClick={() => setMostrarConfigCobro(false)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <p style={{ margin: "0 0 20px 0", color: "#94a3b8", fontSize: "13px" }}>
              Agrega tus datos de cobro para generar mensajes listos para enviar a tus alumnos.
            </p>

            {/* Mercado Pago */}
            <div style={{ marginBottom: "6px" }}>
              <label style={{ fontSize: "12px", color: "#fbbf24", display: "block", marginBottom: "5px", fontWeight: "700" }}>🟡 Link personalizado de Mercado Pago</label>
              <input
                value={editMpLink}
                onChange={(e) => setEditMpLink(e.target.value)}
                placeholder="https://mpago.la/abc123  o  https://link.mercadopago.com.mx/tunombre"
                style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(245,158,11,0.3)", color: "white", fontSize: "13px", boxSizing: "border-box" }}
              />
              <p style={{ margin: "4px 0 14px", fontSize: "11px", color: "#64748b" }}>
                En la app de Mercado Pago: Cobrar → Mi link de cobro. Es el link que compartes tú, sin monto fijo.
              </p>
            </div>

            {/* Separador */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
              <span style={{ fontSize: "11px", color: "#64748b" }}>y/o</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
            </div>

            {/* Transferencia */}
            <label style={{ fontSize: "12px", color: "#7dd3fc", display: "block", marginBottom: "10px", fontWeight: "700" }}>🏦 Datos para transferencia bancaria</label>
            <div style={{ marginBottom: "10px" }}>
              <label style={{ fontSize: "11px", color: "#94a3b8", display: "block", marginBottom: "4px" }}>CLABE (18 dígitos)</label>
              <input
                value={editClabe}
                onChange={(e) => setEditClabe(e.target.value.replace(/\D/g, "").slice(0, 18))}
                placeholder="000000000000000000"
                inputMode="numeric"
                style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(56,189,248,0.3)", color: "white", fontSize: "14px", boxSizing: "border-box", letterSpacing: "0.08em" }}
              />
            </div>
            <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: "11px", color: "#94a3b8", display: "block", marginBottom: "4px" }}>Banco</label>
                <input
                  value={editBanco}
                  onChange={(e) => setEditBanco(e.target.value)}
                  placeholder="Ej. BBVA, Banamex, HSBC"
                  maxLength={40}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(56,189,248,0.3)", color: "white", fontSize: "13px", boxSizing: "border-box" }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: "11px", color: "#94a3b8", display: "block", marginBottom: "4px" }}>Titular de la cuenta</label>
                <input
                  value={editTitular}
                  onChange={(e) => setEditTitular(e.target.value)}
                  placeholder="Tu nombre completo"
                  maxLength={80}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(56,189,248,0.3)", color: "white", fontSize: "13px", boxSizing: "border-box" }}
                />
              </div>
            </div>

            {mensajeCobro && (
              <div style={{ marginBottom: "12px", background: colorMsgCobro, color: "white", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "600" }}>
                {mensajeCobro}
              </div>
            )}

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setMostrarConfigCobro(false)} style={{ flex: 1, padding: "12px", background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
                Cancelar
              </button>
              <button onClick={guardarConfigCobro} disabled={guardandoCobro} style={{ flex: 1, padding: "12px", background: guardandoCobro ? "#475569" : "linear-gradient(135deg, #10b981, #059669)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: guardandoCobro ? "not-allowed" : "pointer" }}>
                {guardandoCobro ? "Guardando..." : "Guardar datos"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal Cobrar (por paquete) ===== */}
      {modalCobro && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 1200 }}>
          <div style={{ background: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px", maxWidth: "440px", width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>💳 Cobrar paquete</h3>
              <button onClick={() => setModalCobro(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <div style={{ marginBottom: "20px" }}>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: "700", color: "#e2e8f0" }}>{modalCobro.paquete.nombre}</p>
              <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#94a3b8" }}>
                {modalCobro.paquete.num_clases} clases
                {modalCobro.paquete.precio && (
                  <span style={{ color: "#34d399", fontWeight: "700", marginLeft: "8px" }}>
                    ${Number(modalCobro.paquete.precio).toLocaleString("es-MX")} MXN
                  </span>
                )}
              </p>
            </div>

            {!tieneConfigCobro ? (
              <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "12px", padding: "16px", textAlign: "center", marginBottom: "16px" }}>
                <p style={{ margin: "0 0 10px", fontSize: "14px", color: "#fbbf24" }}>⚙️ Configura primero tus datos de cobro</p>
                <button
                  onClick={() => { setModalCobro(null); abrirConfigCobro(); }}
                  style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}
                >
                  ⚙️ Configurar cobro
                </button>
              </div>
            ) : (
              <>
                {/* Mercado Pago */}
                {maestro.mp_link && (
                  <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: "12px", padding: "14px", marginBottom: "12px" }}>
                    <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: "700", color: "#fbbf24" }}>🟡 Mercado Pago</p>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <code style={{ flex: 1, fontSize: "12px", color: "#e2e8f0", background: "rgba(0,0,0,0.3)", padding: "8px 10px", borderRadius: "6px", wordBreak: "break-all" }}>
                        {maestro.mp_link}
                      </code>
                      <button
                        onClick={() => copiar(maestro.mp_link, "mp")}
                        style={{ background: copiado === "mp" ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)", color: copiado === "mp" ? "#4ade80" : "white", border: "none", padding: "8px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}
                      >
                        {copiado === "mp" ? "✓ Copiado" : "Copiar"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Transferencia */}
                {maestro.clabe && (
                  <div style={{ background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.25)", borderRadius: "12px", padding: "14px", marginBottom: "12px" }}>
                    <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: "700", color: "#7dd3fc" }}>🏦 Transferencia bancaria</p>
                    {maestro.banco && (
                      <p style={{ margin: "0 0 4px", fontSize: "12px", color: "#94a3b8" }}>Banco: <span style={{ color: "#e2e8f0", fontWeight: "600" }}>{maestro.banco}</span></p>
                    )}
                    {maestro.titular && (
                      <p style={{ margin: "0 0 4px", fontSize: "12px", color: "#94a3b8" }}>Titular: <span style={{ color: "#e2e8f0", fontWeight: "600" }}>{maestro.titular}</span></p>
                    )}
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "6px" }}>
                      <code style={{ flex: 1, fontSize: "13px", color: "#e2e8f0", background: "rgba(0,0,0,0.3)", padding: "8px 10px", borderRadius: "6px", letterSpacing: "0.1em" }}>
                        {maestro.clabe}
                      </code>
                      <button
                        onClick={() => copiar(maestro.clabe, "clabe")}
                        style={{ background: copiado === "clabe" ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)", color: copiado === "clabe" ? "#4ade80" : "white", border: "none", padding: "8px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}
                      >
                        {copiado === "clabe" ? "✓ Copiado" : "Copiar"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Botón WhatsApp */}
                <button
                  onClick={() => compartirWhatsApp(modalCobro.paquete)}
                  style={{ width: "100%", padding: "13px", background: "linear-gradient(135deg, #22c55e, #16a34a)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "700", cursor: "pointer", marginBottom: "10px" }}
                >
                  💬 Compartir por WhatsApp
                </button>
              </>
            )}

            <button onClick={() => setModalCobro(null)} style={{ width: "100%", padding: "10px", background: "none", color: "#94a3b8", border: "none", fontSize: "13px", cursor: "pointer" }}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
