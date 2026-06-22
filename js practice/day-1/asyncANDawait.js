//async:Asynchronous,await
let promise = new Promise(
    (resolve, reject) => {
        if (true) {
            resolve("maile tara jhareyko chhu")
        } else {
            reject("maile tara jhareyko chaina")
        }
    })

let asyncExample = async () => {
    try {
        console.log("before await");
        let data = await promise
        console.log("success:", data)
    } catch (error) {
        console.log("error:", error);
    }
    finally {
        console.log("promise is done")
    }

}
asyncExample()
let fetchTodos = () => {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/todos/')
        let json = await res.json()
        console.log(json)

    }
    catch (error) {
        console.log("error:", error);
    }
}
fetchTodos();