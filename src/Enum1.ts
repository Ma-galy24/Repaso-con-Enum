interface DatosUsuario {
    nombre: string;
    email: string;
    edad: number;
    activo: boolean;
    rol: RolUsuario;
}

interface Usuario {
    id: number;
    nombre: string;
    email: string;
    edad: number;
    activo: boolean;
    fechaCreacion: Date;
    rol: RolUsuario;
}

type RolUsuario = "ADMINISTRADOR" | "EDITOR" | "VISUALIZADOR"

function crearUsuario(datos: DatosUsuario): Usuario {
    return {
      id: Date.now(),
      nombre: datos.nombre,
      email: datos.email,
      edad: datos.edad,
      activo: datos.activo,
      rol: datos.rol, 
      fechaCreacion: new Date(),
    };
  
  }
  const datosDeEntrada = {
    nombre: "Melani Sanizo Cruz",
    email: "sanizomelani@gmail.com",
    edad: 17,
    activo: true,
    rol: "EDITOR" as RolUsuario,
  
  };

const nuevoUsuario = crearUsuario(datosDeEntrada)
console.log("Usuario creado: ");
console.log(nuevoUsuario);
console.log(`ID: ${nuevoUsuario.id}`);
console.log(`Nombre: ${nuevoUsuario.nombre}`);
console.log(`Email: ${nuevoUsuario.email}`);
console.log(`Fecha de creación: ${nuevoUsuario.fechaCreacion}`);