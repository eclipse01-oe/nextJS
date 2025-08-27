
const Card = (props) => {
    return (
        <div
            className={props.className}
            id={props.id}
            style={props.style}
        >
            {props.content}
        </div>
    );
}

export default Card;
