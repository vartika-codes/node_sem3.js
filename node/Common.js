// funtion 
/* function calculateArea(radius=1){
    const area = 3.14*radius*radius;
    console.log(area);
}
    calculateArea(3)
    */

    //return 
    /* function calculateArea(radius=1){
    return 3.14*radius*radius;
}
    console.log(calculateArea(3)) */
     
    function calculateArea(radius=1){
    return 3.14*radius*radius;
    }

    function calculatePerimeter(radius){
        return 2*3.14*radius
    }
    module.exports = {calculateArea, calculatePerimeter}