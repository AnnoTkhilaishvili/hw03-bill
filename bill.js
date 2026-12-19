// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
 
const bill = Number(billText); // bill is number now
const leftover = bill % friends; // ra gvrcheba nashti roca mteli tanxa raodenobaze iyofa
const share = (bill - leftover)/friends //gavanawilot tanxa megobrebze unashtod
const exactShare = bill/friends
const hasCents = exactShare% 1 !== 0 // 1ze vyoft rom vnaxot darcheba tuara kidev nashti, tu darcha eseiti centebis damatebac uwevt da mteli ricxvi araa


const friendsQuantity = friends % 2 // megobrebis raodenoba luwia tu kenti
const evenOrOdd = friendsQuantity === 0 // tu true iqneba eseigi luwia



const walletIsEnough = wallet >= bill && bill > 0 //tanxa tu gvyofnis 
const isCleanSplit = friends % 2 !== 0 || leftover > 0 

console.log(typeof billText,
    typeof bill,
)
console.log (leftover, 
    share,
    exactShare,
    hasCents,
    friendsQuantity,
    evenOrOdd,
    walletIsEnough,
    isCleanSplit,
)

console.log(Number("ten")) //NaN - Not a Number რიცხვად ვერ გადაიქცევა "ten"