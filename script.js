//your JS code here. If required.
let year=prompt("enter year")
function checkLeaYear(n) {
	if(typeof n=== string){n=parseInt(n)}
	if(n%4==0 && n%100!=0|| n%4==0 && n%100==0 && n%400==0)
	return 366
}else{
	return 365
}
function(year)