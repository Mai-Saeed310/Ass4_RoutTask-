
function longestCommon(arrayOfString) {
    let result = "";
    // loop over the letters of the first word in the array
    for (let j = 0; j < arrayOfString[0].length; j++) {

        let currentChar = arrayOfString[0][j];
        // compare this letter with the letters at the same position in the other words
        for (let i = 1; i < arrayOfString.length; i++) {
            if (arrayOfString[i][j] !== currentChar) {
                return result;
            }
        }
        // if all letters are equal, add the character to the result
        result += currentChar;
    }

    return result;
}

let strs = ["flower", "flow", "flight"];
console.log(longestCommon(strs)); 