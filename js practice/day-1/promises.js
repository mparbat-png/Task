let promises = new Promise(
    (resolve, reject) => {
        let meroKassasm = true
        if (meroKassasm) {
            resolve("maile tara jhareyko chhu")
        } else {
            reject("maile tara jhareyko chaina")
        }
    }
)
let handlePromises = () => {
    promises.then(
        (data) => {
            console.log("success:",data)

        }
        ).catch(
            (e)=> {
                console.log("error:",e)
            }
        ).finally(
            () => {
                console.log("promise is done")
            }
        )   


}

// Call the function like this:
handlePromises();
