import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import BtnVolver from "./components/BtnVolver";
import BtnCargar from "./components/BtnCargar";

const App = () => {
    const [porcentaje, setPorcentaje] = useState(0);
    const [carga, setCarga] = useState(true);
    const [fondo, setFondo] = useState(`blur(3rem)`);

    let percent = 1;
    let blur = 30;
    const load = {
        filter: fondo,
    };

    const handleClick = () => {
        let time = window.setInterval(() => {
            percent++;
            blur -= 30 / 100;

            if (percent > 100) {
                clearInterval(time);
                setCarga(false);
                console.log(porcentaje);
            } else {
                setPorcentaje(percent);
                setFondo(`blur(${blur}px)`);
            }
        }, 20);
    };

    const handleVolver = () => {
        setPorcentaje(0);
        setCarga(true);
        setFondo(`blur(3rem)`);
    };
    return (
        <>
            <div className="carga_container">
                <section style={load} className="capa_fondo"></section>
                <div className="carga">
                    <div className="ms-auto me-auto">
                        <BtnCargar
                            handleClick={handleClick}
                            porcentaje={porcentaje}
                        />
                        <BtnVolver handleVolver={handleVolver} carga={carga} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default App;
