let name = "  Majd shami  ";

let name2 =" shami majd ";

console.log(name.trim());//remove white space from both ends .

console.log(name.trimEnd());// remove white space from end .

console.log(name.trimStart());//remove white space from start .

console.log(name.padStart(20,'z'));// makes the string length 20 and the completes the missing parts from the start with z's.

console.log(name.padEnd(20,'z'));// makes the string length 20 and the completes the missing parts from the end with z's.

console.log(name.charAt(3));//retrieves the char at the index in the function.

console.log(name.charCodeAt(9));//returns the unicode for the char at that index.

console.log(name.split("" ,4));// devides the string into an array depending on the seperator which is the first value and the times you want it to occour.

console.log(name.length);//shows the length of the string.

console.log(name.slice(0,6));//slices the string from the first index to the second depending on the values.

console.log(name.substring(0,6));//this is the same as the slice one but it creates a new one without modifying the original.

console.log(name.substr(0,6));//Same as the substirng it will create a new string.

console.log(name.replace("Majd" ,"shami"));//used to replace a pattern with a value one time.

console.log(name.replaceAll("Majd" ,"shami"));//used to replace a pattern with a value all the times. 

console.log(name.toUpperCase());//upper.

console.log(name.toLowerCase());//lower.

console.log(name.concat(name2));//joins two strings together .

console.log(name.indexOf("a"));//shows you where this char showed for the first time as an index.

console.log(name.lastIndexOf("a"));//shows you where this char showed for the last time as an index.

console.log(name.search("Majd"));//searchs inside a string for a value.

console.log(name.match("Majd"));//it will match the parameter with the string and show you the index and one time where it occurd.

console.log(name.matchAll("Majd"));//it will match the parameter with the string and show you the index and more than one time where it occurd.

console.log(name.includes("Majd"));//returns a boolean value of the substring existing in the original one.

console.log(name.startsWith("Majd"));//boolean value of the substring starting with that value.

console.log(name.endsWith("Majd"));//boolean value of the substring ending with that value.