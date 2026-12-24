type Props = {
    carga: boolean;
    handleVolver: () => void;
};

const BtnVolver = ({ carga, handleVolver }: Props) => {
    return (
        <div
            className={`ms-auto me-auto carga_completa ${carga ? "d-none" : "d-block"}`}
        >
            <p>¡Carga completa!</p>
            <button
                onClick={handleVolver}
                className="d-block carga_bottom ms-auto me-auto"
            >
                Volver
            </button>
        </div>
    );
};

export default BtnVolver;
