export function createParty(){

const code =
Math.random()
.toString(36)
.substring(2,8)
.toUpperCase();

return code;

}

export function joinParty(
code
){

console.log(
"Joining " + code
);

}
