function MAX(obj) {
    var max = obj[0]
    for (var i = 0; i < obj.length; i++) {
        if (obj[i] > max) {
            max = obj[i]
        }
    }
    return max
}



obj1 = [1, 3 , 5, 8]
obj2 = [15, 14, 15, 13]
obj3 = [24, 52, 67, 67]

console.log(MAX(obj1));
console.log(MAX(obj2));
console.log(MAX(obj3));
