function Address(props) {
    return(
        <div className="mybox">
            <h4>Address:</h4>
            <input type="text" ref={props.ref} onKeyUp={(ev)=>{props.fun(ev,props.ref4)}}/>
        </div>
    )
}
export default Address;