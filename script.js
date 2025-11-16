
let container = document.querySelector(".array");
//console.log(sizevalue);

const generateArray = () => {
    container.innerHTML = "";
    let sizevalue = Number(document.querySelector("#size-menu").value);
    console.log(sizevalue);

    if (sizevalue === 0) {
        alert("select the aize of Array");
        return;
    }

    for (let i = 0; i < sizevalue; i++) {
        // Return a value from 1 to 100 (both inclusive)
        let value = Math.floor(Math.random() * 100) + 1;
        console.log(value);
        const div = document.createElement("div");
        div.classList.add("block");
        div.setAttribute("value", String(value));
        div.style.height = `${3 * value}px`;

        container.appendChild(div);

    }



}

//bubble Sort
const bubbleSort = async (speed) => {
    let blocks = document.querySelectorAll(".block")
    console.log(blocks[0].getA);

    for (let i = 0; i < blocks.length; i++) {

        for (let j = 0; j < blocks.length - 1 - i; j++) {

            //changing background-color of the blocks to be compared
            blocks[j].style.backgroundColor = "#FF4949";
            blocks[j + 1].style.backgroundColor = "#FF4949";

            await new Promise((resolve) => {

                setTimeout(() => {
                    resolve();
                }, speed);
            })

            let value1 = Number(blocks[j].getAttribute("value"));
            let value2 = Number(blocks[j + 1].getAttribute("value"));

            if (value1 > value2) {

                let temp = blocks[j].style.height;
                let temp2 = blocks[j].getAttribute("value");

                blocks[j].style.height = blocks[j + 1].style.height;
                blocks[j].setAttribute("value", blocks[j + 1].getAttribute("value"));

                blocks[j + 1].style.height = temp;
                blocks[j + 1].setAttribute("value", temp2);

                await new Promise((resolve) => {

                    setTimeout(() => {
                        resolve();
                    }, speed);
                })
            }

            blocks[j].style.backgroundColor = "#2ec9cbf7";
            blocks[j + 1].style.backgroundColor = "#2ec9cbf7";


        }

        blocks[blocks.length - i - 1].style.backgroundColor = "#1cff1c";

    }


}


//Selection Sort
const selectionSort = async (speed) => {
    let blocks = document.querySelectorAll(".block");

    for (let i = 0; i < blocks.length; i++) {
        let min_index = i;
        let min_value = blocks[min_index];

        blocks[i].style.backgroundColor = "blue";

        for (let j = i + 1; j < blocks.length; j++) {

            blocks[j].style.backgroundColor = "#FF4949";

            await new Promise((resolve) => {

                setTimeout(() => {
                    resolve();
                }, speed);
            })

            let value1 = Number(blocks[j].getAttribute("value"));
            let value2 = Number(blocks[min_index].getAttribute("value"));

            if (value1 < value2) {
                if (min_index !== i) {
                    blocks[min_index].style.backgroundColor = "#2ec9cbf7";
                }
                blocks[j].style.backgroundColor = "#edd819f0";
                min_index = j;
            }
            else {
                blocks[j].style.backgroundColor = "#2ec9cbf7";
            }


        }

        let temp = blocks[min_index].style.height;
        let temp2 = blocks[min_index].getAttribute("value");

        blocks[min_index].style.height = blocks[i].style.height;
        blocks[min_index].setAttribute("value", blocks[i].getAttribute("value"));

        blocks[i].style.height = temp;
        blocks[i].setAttribute("value", temp2);

        // to pause the execution

        await new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, speed);
        })

        blocks[min_index].style.backgroundColor = "#2ec9cbf7";
        blocks[i].style.backgroundColor = "#1cff1c";

    }

}

//Insertion Sort

const insertionSort = async (speed) => {

    let blocks = document.querySelectorAll(".block");
    console.log(blocks);

    //we aasume first element is sorted
    blocks[0].style.backgroundColor = "#1cff1c";

    for (let i = 1; i < blocks.length; i++) {
        let currentValue = Number(blocks[i].getAttribute("value"));
        blocks[i].style.backgroundColor = "blue";
        console.log("consloe in ith = " + i);
        

        let j =  i - 1;
        while(j >= 0 && (Number(blocks[j].getAttribute("value")) > currentValue)) {
            blocks[j].style.backgroundColor = "#1cff1c";
            blocks[j + 1].style.backgroundColor = "blue";

            console.log("j value = " + j);
            
            await new Promise((resolve) => {
                setTimeout(() => {
                    resolve();
                }, speed);
            })

            let temp = blocks[j + 1].style.height;
            let temp2 = blocks[j + 1].getAttribute("value")
            blocks[j + 1].style.height = blocks[j].style.height;
            blocks[j + 1].setAttribute("value", blocks[j].getAttribute("value"));
            blocks[j].style.height = temp;
            blocks[j].setAttribute("value", temp2);

            blocks[j].style.backgroundColor = "blue";
            blocks[j + 1].style.backgroundColor = "#1cff1c";


            await new Promise((resolve) => {
                setTimeout(() => {
                    resolve();
                }, speed);
            })

            j--;
        }

        blocks[j + 1].style.backgroundColor = "#1cff1c";




    }
}

const sorting = () => {
    let speedvalue = Number(document.querySelector("#speed-menu").value);
    let algovalue = document.querySelector("#algo-menu").value;
    console.log(algovalue);

    if (speedvalue === 0) {
        alert("please select speed value");
        return
    }

    if (algovalue === "Bubble Sort") {
        bubbleSort(speedvalue);
    }
    else if (algovalue === "Selection Sort") {
        selectionSort(speedvalue);
    }
    else if (algovalue === "Insertion Sort") {
        insertionSort(speedvalue);
    }
    else {
        alert("please choose algorithm");
        return;
    }
}



