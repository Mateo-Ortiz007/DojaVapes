import { useState } from "react";
import "./VapePage.css";
import vape from "../assets/vapeMuestra.png";
import { FaShoppingCart } from "react-icons/fa";

const VapePage = ({ label = "DEATH ROW MO 5000 PUFS" }) => {
  const [open, setOpen] = useState(false);
  const [openBuy, setOpenBuy] = useState(false);

  return (
    <div className="main-conten-modal">
      {/* BOTÓN PRINCIPAL */}
      <button className="btn-modal" onClick={() => setOpenBuy(true)}>
        <img src={vape} alt="producto" className="btn-img" />
        <span>{label}</span>
      </button>

      {openBuy && (
        <div className="modal-overlay">
          <div className="modal-producto">
            <div className="modal-producto-img">
              <img src={vape} alt="producto" />
            </div>

            <div className="modal-producto-info">
              <h1 className="modal-titulo">DEATH ROW MO 5000 PUFS</h1>
              <p className="modal-precio">$26.00</p>
              <p className="modal-envio">Envíos a todo el Ecuador</p>

              <label>Sabor</label>
              <select className="modal-selector">
                <option>Elegir</option>
              </select>

              <label>Cantidad</label>
              <div className="modal-cantidad-box">
                <button>-</button>
                <span>1</span>
                <button>+</button>
              </div>

              <button className="modal-btn-carrito">Agregar al carrito</button>
              <button
                className="modal-cancelar"
                onClick={() => setOpenBuy(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTÓN FIJO ABAJO IZQUIERDA */}
      <button className="btn-comprar-fixed" onClick={() => setOpen(true)}>
        <FaShoppingCart size={22} style={{ marginRight: "8px" }} />
      </button>

      {/* MODAL */}
      {open && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content">
            <h3 className="total">Total</h3>

            {/* Botón agregar */}

            {/* TABLA */}
            <table className="factura-tabla">
              <thead>
                <tr>
                  <th>Descripción</th>
                  <th>Cantidad</th>
                  <th>Precio unidad</th>
                  <th>Marca</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>DEATH ROW MO 5000 PUFS</td>
                  <td>1</td>
                  <td>26.00</td>
                  <td>Lost Mary</td>
                </tr>
              </tbody>
            </table>
            <button className="add-btn">Comprar</button>

            {/* Botón cerrar */}
            <button className="close-btn" onClick={() => setOpen(false)}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VapePage;
