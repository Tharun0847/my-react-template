import React from 'react'
import Address from './Address'

function UseRef(){
    const i1ref = React.useRef();
    const i2ref = React.useRef();
    const i3ref = React.useRef();
    const i4ref = React.useRef();

    function handleEnter(e, nextRef){
        if(e.key==='Enter') {
            nextRef.current.focus();
        }
    }

    return(
        <div className="mybox">
            <input type="text" ref={i1ref} onKeyUp={(ev)=>{handleEnter(ev,i2ref)}}/><br/><br/>
            <input type="text" ref={i2ref} onKeyUp={(ev)=>{handleEnter(ev,i3ref)}}/><br/><br/>
            <Address ref={i3ref} fun={handleEnter} ref4={i4ref}></Address><br/><br/>
            <input type="text" ref={i4ref} /><br/><br/>
        </div>
    )
}
export default UseRef;