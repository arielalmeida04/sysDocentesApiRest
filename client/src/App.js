import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [adress, setAdress] = useState("");
  const [phone, setPhone] = useState("");
  const [titule, setTitule] = useState("");
  const [areaAcademy, setAreaAcademy] = useState("");
  const [dedication, setDedication] = useState("");
  const [yearDedication, setYearDedication] = useState(0);

  const [registros, setRegistros] = useState([]);

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    cargarDocentes();
  }, []);

  const cargarDocentes = async () => {
    try {
      const response = await fetch("http://localhost:3001/docentes");
      const data = await response.json();
      setRegistros(data);
    } catch (error) {
      alert("Error fetching docentes: " + (error.message || "Error desconocido"));
    }
  };

  const clearForm = () => {
    setAdress("");
    setName("");
    setPhone("");
    setTitule("");
    setAreaAcademy("");
    setDedication("");
    setYearDedication(0);
  };

const registrarDocente = async (e) => {
  e.preventDefault();

  try {
    const payload = {
      name,
      adress,
      phone,
      titule,
      area_academy: areaAcademy,
      dedicacion: dedication,
      year_experience: yearDedication,
    };

    if (editIndex !== null) {
      const docenteToUpdate = registros[editIndex];

      const response = await fetch(`http://localhost:3001/docentes/${docenteToUpdate.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const nuevosRegistros = [...registros];

        nuevosRegistros[editIndex] = {
          ...docenteToUpdate,
          ...payload,
        };

        setRegistros(nuevosRegistros);
        setEditIndex(null);
        clearForm();
        alert("Docente updated successfully");
      } else {
        const error = await response.json().catch(() => ({}));
        alert(
          "Error updating docente: " + (error.error || "Error desconocido")
        );
      }
    } else {
      const response = await fetch("http://localhost:3001/docentes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      

      if (response.ok) {
        const data = await response.json().catch(() => ({}));
        setRegistros([...registros, data]);
        clearForm();
        alert("Docente created successfully");
      } else {
        alert(
          "Error creating docente: " + (data.error || "Error desconocido")
        );
      }
    }
  } catch (error) {
    alert("Error creating docente: " + (error.message || "Error desconocido"));
  }
};

const deleteDocente = async (index) => {
  try {
    const docenteToDelete = registros[index];

    if (!docenteToDelete) {
      alert("No se encontro el docente para eliminar");
      return;
    }

    const response = await fetch(
      `http://localhost:3001/docentes/${docenteToDelete.id}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      setRegistros(prev => prev.filter((_, i) => i !== index));

      if (editIndex === index) {
        setEditIndex(null);
        clearForm();
      }

      alert("Docente deleted successfully");
    } else {
      alert("Docente inválido");
    }

  } catch (error) {
    alert("Error deleting docente: " + (error.message || "Error desconocido"));
  }
};

const editDocente = (id) => {
  const docenteToEdit = registros[id];
  setName(docenteToEdit.name);
  setAdress(docenteToEdit.adress);
  setPhone(docenteToEdit.phone);
  setTitule(docenteToEdit.titule);
  setAreaAcademy(docenteToEdit.area_academy);
  setDedication(docenteToEdit.dedicacion);
  setYearDedication(docenteToEdit.year_experience);
  setEditIndex(id);
};
  return ( <div className="app-container">

      {/* ── FORMULARIO ── */}
      <section className="form-section">
        <h1 className="form-title">
          {editIndex !== null ? "Editar Docente" : "Registrar Docente"}
        </h1>

        <form className="docente-form" onSubmit={registrarDocente}>

          {/* Nombre */}
          <div className="form-group">
            <label htmlFor="name">Nombre y Apellido</label>
            <input
              id="name"
              type="text"
              placeholder="Ej: Juan Pérez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Dirección */}
          <div className="form-group">
            <label htmlFor="adress">Dirección</label>
            <input
              id="adress"
              type="text"
              placeholder="Ej: Av. Siempre Viva 742"
              value={adress}
              onChange={(e) => setAdress(e.target.value)}
              required
            />
          </div>

          {/* Teléfono */}
          <div className="form-group">
            <label htmlFor="phone">Teléfono</label>
            <input
              id="phone"
              type="tel"
              placeholder="Ej: +54 343 4000000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Título */}
          <div className="form-group">
            <label htmlFor="titule">Título</label>
            <input
              id="titule"
              type="text"
              placeholder="Ej: Licenciado en Sistemas"
              value={titule}
              onChange={(e) => setTitule(e.target.value)}
              required
            />
          </div>

          {/* Área Académica */}
          <div className="form-group">
            <label htmlFor="areaAcademy">Área Académica</label>
            <input
              id="areaAcademy"
              type="text"
              placeholder="Ej: Ingeniería, Humanidades..."
              value={areaAcademy}
              onChange={(e) => setAreaAcademy(e.target.value)}
              required
            />
          </div>

          {/* Dedicación */}
          <div className="form-group">
            <label htmlFor="dedication">Dedicación</label>
            <select
              id="dedication"
              value={dedication}
              onChange={(e) => setDedication(e.target.value)}
              required
            >
              <option value="">-- Seleccionar --</option>
              <option value="simple">Simple</option>
              <option value="parcial">Parcial</option>
              <option value="exclusiva">Exclusiva</option>
            </select>
          </div>

          {/* Años de experiencia */}
          <div className="form-group">
            <label htmlFor="yearDedication">Años de Experiencia</label>
            <input
              id="yearDedication"
              type="number"
              min="0"
              placeholder="Ej: 5"
              value={yearDedication}
              onChange={(e) => setYearDedication(Number(e.target.value))}
              required
            />
          </div>

          {/* Botones */}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editIndex !== null ? "Actualizar" : "Registrar"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={clearForm}
            >
              Limpiar
            </button>
          </div>

        </form>
      </section>

      {/* ── TABLA DE DOCENTES ── */}
      <section className="table-section">
        <h2 className="table-title">Docentes Registrados</h2>

        {registros.length === 0 ? (
          <p className="empty-message">No hay docentes registrados aún.</p>
        ) : (
          <table className="docentes-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Título</th>
                <th>Área</th>
                <th>Dedicación</th>
                <th>Años Exp.</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {registros.map((docente, index) => (
                <tr key={docente.id ?? index}>
                  <td>{docente.name}</td>
                  <td>{docente.adress}</td>
                  <td>{docente.phone}</td>
                  <td>{docente.titule}</td>
                  <td>{docente.area_academy}</td>
                  <td>{docente.dedicacion}</td>
                  <td>{docente.year_experience}</td>
                  <td className="action-buttons">
                    <button
                      className="btn btn-edit"
                      onClick={() => editDocente(index)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => deleteDocente(index)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

    </div>
  );
}

export default App;
