import React from "react";

function Square({colorValue , hexValue , isDark}){

    return(
        <div>
            <h1>Choose your Color</h1>
            <div style={{
                    height:'200px', width:'200px',
                            backgroundColor : colorValue , 
                            color : isDark ? 'black' : 'white' , 
                    boxShadow: '2px 2px 5px black', 
                    border:'2px solid black'  ,
                     borderRadius: '10px' , 
                     marginLeft: '660px'
                }} >

                <p style={{ padding:'30px'}}>{colorValue ? colorValue : "Empty value"} </p>
                <p>{hexValue ? hexValue : null} </p>
            </div>
        </div>
    )


}

export default Square;