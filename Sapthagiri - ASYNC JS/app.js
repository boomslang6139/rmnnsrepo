//ASYNC HELL
// function task1(callback) {
//    console.log("Task 1 started");
//     setTimeout(() => {
//         console.log("Task 1 completed");
//         callback();
//     }, 4000);
// }

// function task2(callback) {
//     console.log("Task 2 started");
//     setTimeout(() => {
//         console.log("Task 2 completed");
//         callback();
//     }, 3000);
// }

// function task3(callback) {
//     console.log("Task 3 started");
//     setTimeout(() => {
//         console.log("Task 3 completed");
//         callback();
//     }, 2000);
// }

// function task4(callback) {
//     console.log("Task 4 started");
//     setTimeout(() => {
//         console.log("Task 4 completed");
//         callback();
//     }, 1000);
// }

// function task5(callback) {
//     console.log("Task 5 started");
//     setTimeout(() => {
//         console.log("Task 5 completed");
//         callback();
//     }, 500);
// }

// task1(() => {
//     task2(() => {
//         task3(() => {
//             task4(() => {
//                 task5(() => {
//                     console.log("All tasks completed");
//                 });
//             });
//         });
//     });
// });







// const promise = new Promise((resolve,reject)=>{
//     const allWentWell = true;

//     if(allWentWell){
//         resolve("Everything went well");
//     }else{
//         reject("Something went wrong");
//     }
// })

// console.log(promise); // Returns the Promise object to the console







// const promise2 = new Promise((resolve,reject)=>{
//     const randomNumber = Math.floor(Math.random()*10);
    
//     setTimeout(()=>{
//         if(randomNumber<5){
//             resolve("Congratulations! You won the game");
//         }
//         else{
//             reject("Sorry, you lost the game");
//         }

//     },4000)
// })

// promise2.then((value)=>{
//     console.log(value)
// }).catch((error)=>{
//     console.log(error)
// })








//Using return statement for chaining promises
// const promise3 = new Promise((resolve,reject)=>{
//     resolve("Well Done, Promise One is resolved.")
// })

// const promise4 = new Promise((resolve, reject)=>{
//     resolve("Well Done, Promise Two is resolved.")
// })

// const promise5 = new Promise((resolve, reject)=>{
//     reject("Well Done, promise Three has failed!")
// })


// promise3.then((value)=>{
//     console.log(value)
//     return promise4
// }).then((value)=>{
//     console.log(value)
//     return promise5
// }).catch((error)=>{
//     console.log(error)
// })









//USING Promise.all() for creating an array of promises and accessing them.

// const promise6 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise6 fullfilled.")
//     },3000)
// })

// const promise7 = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//        reject("promise7 unfulfilled.")
//     },3000)
// })


// Promise.all([promise6,promise7]).then((data)=>console.log(data[0],data[1]))
// .catch((error)=>console.log(error))






//ASYNC Function - The simplest Way:

// function boilPotatoes(){
//     return new Promise((resolve)=>{
//         console.log("Potatoes are boiling..." )
//         setTimeout(()=>resolve("Potatoes Boiled"),5000)
//     })
// }

// function chopOnions(){
//     return new Promise((resolve)=>{
//         console.log("Chopping Onions...")
//         setTimeout(()=>resolve("Onions Chopped"),3000)
//     })
// }

// function heatTawa(){
//     return new Promise((resolve)=>{
//         console.log("Heating Tawa...")
//         setTimeout(()=>resolve("Tawa Heated"),1000)
//     })
// }

// function makeMasala(){
//     return new Promise((resolve)=>{
//         console.log("Cooking the base masala...")
//         setTimeout(()=>resolve("The masala has been cooked"),5000)
//     })
// }

// function cookDosa(){
//     return new Promise((resolve)=>{
//         console.log("Cooking Dosa...")
//         setTimeout(()=>resolve("Dosas have been cooked"),5000)
//     })
// }

// async function dosaCooking(){
//     console.log("Procedure to cook dosa\n")
//     const potatoPromise = boilPotatoes()
//     const onionPromise = chopOnions()
//     const tawaPromise = heatTawa()
    
//     console.log("\nSimultaneously doing multiple tasks\n")
    
//     console.log(await potatoPromise)
//     console.log(await onionPromise)
//     console.log(await tawaPromise)
    
//     console.log(await makeMasala())
//     console.log(await cookDosa())
    
//     console.log("\nCooking over.")
// }

// dosaCooking()





const jokeContainer = document.getElementById("jokeContainer");
const jokeButton = document.getElementById("jokeBtn");

const loadJoke = async () => {

    jokeButton.disabled = true;

    jokeButton.innerText = "Loading...";

    jokeContainer.innerHTML = "😂 Fetching a Chuck Norris joke...";

    try {

        const response = await fetch(
            "https://api.chucknorris.io/jokes/random"
        );

        if (!response.ok) {

            throw new Error("Unable to fetch joke.");

        }

        const jokeData = await response.json();

        jokeContainer.innerHTML = jokeData.value;

    }

    catch (error) {

        console.error(error);

        jokeContainer.innerHTML =
        "❌ Unable to load joke. Please try again.";

    }

    finally{

        jokeButton.disabled = false;

        jokeButton.innerText = "GET RANDOM JOKE";

    }

}

jokeButton.addEventListener("click", loadJoke);