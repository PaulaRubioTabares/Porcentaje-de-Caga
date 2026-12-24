type Props = {
    porcentaje: number;
    handleClick: () => void;
};

const BtnCargar = ({ handleClick, porcentaje }: Props) => {
    return (
        <>
            <p className="carga_porcentaje"> {porcentaje} %</p>
            <button
                className={` carga_bottom ${porcentaje < 1 ? "d-block" : "d-none"}`}
                type="button"
                onClick={handleClick}
            >
                Cargar
            </button>
        </>
    );
};

export default BtnCargar;
