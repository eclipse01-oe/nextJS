const Btn = (p) => {
    return (
        <button
            className={p.btnClassName}
            id={p.BtnId}
            style={p.btnStyle}
        >
            {p.btnText}
        </button>
    )
}

export default Btn