// En academias se muestra la actividad en lugar del nombre interno (1A)
export const nombreGrupo = (g: any) => (g?.tipo === "academia" && g?.asignatura ? g.asignatura : g?.nombre);
