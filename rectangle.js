var rect = {
    area : (l,b) => (l*b),
    perimeter : (l,b) => 2*(l+b)

}
exports.rect = rect;

var cir = {
    area : (pie,r) => (pie * r ^ 2) ,
    circumference :  (pie,r) => (2 * pie * r)
}

exports.cir = cir;