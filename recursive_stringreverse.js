function reverseString(string1) {

  // Base Case: If string is of length 1
   if (string1.length <= 1) {
       return string1;
   }
   // Recursive Case: Start with string's last character then continually add the next character to reversval
   return string1[string1.length - 1] + reverseString(string1.slice(0, -1));
}
// Sample Input Provided 
console.log(reverseString("hello")); // Outputs: "olleh"
console.log(reverseString("recursion")); // Outputs: "noisrucer"
console.log(reverseString("a")); // Outputs: "a"
console.log(reverseString("")); // Outputs: ""