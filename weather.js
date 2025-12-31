const API_KEY="da1eb47340dd94e44c0419850956197a";
const city="Hyderabad";
const encodedCity=encodedURIComponent(City);
const url=`https://api.openweathermap.org/data/2.5/weather?q= ${encodedCity}&appid= ${API_KEY}&unit=matrix`;
console.log("Request URL:",url);
fetch(url)
.then(res=>{
    if (!res.ok){
        throw new Error(`HTTP Error:${res.status}`);
    }
    return res.json();
})
.then(data=> {
    console.log(data);
})
.catch(err => {
    console.error("Fetch failed:",err.message);
});