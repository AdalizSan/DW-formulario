import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import * as Dialog from "@radix-ui/react-dialog";
import "./App.css";

const clienteSchema = z.object({
  primer_nombre: z.string().min(1, "Campo requerido"),
  segundo_nombre: z.string().optional(),
  primer_apellido: z.string().min(1, "Campo requerido"),
  segundo_apellido: z.string().optional(),
  email: z.string().email("Correo invalido"),
  telefono: z.string().min(8, "Debe tener al menos 8 dígitos"),
  direccion: z.string().min(5, "Campo requerido"),
});

type Cliente = z.infer<typeof clienteSchema>;

function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Cliente>({
    resolver: zodResolver(clienteSchema),
  });

  const onSubmit = (data: Cliente) => {
    setClientes([...clientes, data]);
    reset();
    setOpen(false);
  };

  return (
    <div className="app-container">
      <h1>Lista de Clientes</h1>

      {clientes.length === 0 ? (
        <p>No hay clientes registrados.</p>
      ) : (
        <ul className="lista-clientes">
          {clientes.map((c, i) => (
            <li key={i}>
              <strong>
                {c.primer_nombre} {c.primer_apellido}
              </strong>
              - {c.email}
            </li>
          ))}
        </ul>
      )}

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <button className="btn-agregar">Agregar Cliente</button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content">
            <Dialog.Title>Nuevo Cliente</Dialog.Title>

            <form onSubmit={handleSubmit(onSubmit)} className="formulario">
              <input placeholder="Primer Nombre" {...register("primer_nombre")} />
              {errors.primer_nombre && <span>{errors.primer_nombre.message}</span>}

              <input placeholder="Segundo Nombre" {...register("segundo_nombre")} />

              <input placeholder="Primer Apellido" {...register("primer_apellido")} />
              {errors.primer_apellido && <span>{errors.primer_apellido.message}</span>}

              <input placeholder="Segundo Apellido" {...register("segundo_apellido")} />

              <input placeholder="Email" {...register("email")} />
              {errors.email && <span>{errors.email.message}</span>}

              <input placeholder="Teléfono" {...register("telefono")} />
              {errors.telefono && <span>{errors.telefono.message}</span>}

              <input placeholder="Dirección" {...register("direccion")} />
              {errors.direccion && <span>{errors.direccion.message}</span>}

              <div className="acciones">
                <button type="submit">Guardar</button>
                <Dialog.Close asChild>
                  <button type="button" className="btn-cancelar">Cancelar</button>
                </Dialog.Close>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

export default App;