function countSheeps(list) {
    let totalSheep = 0;
    for (let sheep = 0; sheep < list.length; sheep++) {
        if (list[sheep] === true) {
            totalSheep++;
        }
    }

    if (totalSheep > 0) {
        console.log("There are " + totalSheep + " sheep in total");
    } else {
        console.log("UPS!!! Wolfs eaten Sheeps");
    }
}

let listA = [true, true, true, false, true, true, true, true,
    true, false, true, false, true, false, false, true,
    true, true, true, true, false, false, true, true];

let listB = [false, false, false];

let listC = [true,
    true, false, true, false, true, false, false, true,
    true, true, true, true, false, false,];

console.log("Test 1:");
countSheeps(listA);

console.log("Test 2:");
countSheeps(listB);

console.log("Test 3:");
countSheeps(listC);